import { ETHERSCAN_V2_BASE_URL } from "@/constants/api"
import type { NetworkConfig } from "@/types/network"
import type { Transaction, TransactionType } from "@/types/transaction"

export type TransactionsErrorCode = "no-api-key" | "network-error" | "rate-limited"

export class TransactionsError extends Error {
  constructor(
    message: string,
    public readonly code: TransactionsErrorCode
  ) {
    super(message)
    this.name = "TransactionsError"
  }
}

interface EtherscanNormalTx {
  hash: string
  blockNumber: string
  timeStamp: string
  from: string
  to: string
  value: string
  isError: "0" | "1"
  functionName: string
  input: string
  gasUsed: string
  gasPrice: string
}

interface EtherscanTokenTx {
  hash: string
  blockNumber: string
  timeStamp: string
  from: string
  to: string
  value: string
  tokenSymbol: string
  tokenDecimal: string
  gasUsed: string
  gasPrice: string
}

interface EtherscanResponse<T> {
  status: "0" | "1"
  message: string
  result: T[] | string
}

function classifyNormalTx(tx: EtherscanNormalTx, address: string): TransactionType {
  const isSelf = tx.to?.toLowerCase() === address.toLowerCase()
  const isSender = tx.from?.toLowerCase() === address.toLowerCase()
  const fn = tx.functionName?.toLowerCase() ?? ""

  if (fn.startsWith("approve")) return "approval"
  if (fn.includes("swap")) return "swap"
  if (tx.value === "0" && tx.input !== "0x") return "contract-interaction"
  if (isSelf) return "incoming"
  if (isSender) return "outgoing"
  return "contract-interaction"
}

function computeFeeEth(gasUsed: string, gasPrice: string): number {
  const wei = BigInt(gasUsed || "0") * BigInt(gasPrice || "0")
  return Number(wei) / 1e18
}

async function callEtherscan<T>(
  chainId: number,
  action: "txlist" | "tokentx",
  address: string,
  apiKey: string
): Promise<T[]> {
  const url = new URL(ETHERSCAN_V2_BASE_URL)
  url.searchParams.set("chainid", String(chainId))
  url.searchParams.set("module", "account")
  url.searchParams.set("action", action)
  url.searchParams.set("address", address)
  url.searchParams.set("sort", "desc")
  url.searchParams.set("page", "1")
  url.searchParams.set("offset", "50")
  url.searchParams.set("apikey", apiKey)

  let response: Response
  try {
    response = await fetch(url.toString())
  } catch {
    throw new TransactionsError("Unable to reach the block explorer API.", "network-error")
  }

  if (response.status === 429) {
    throw new TransactionsError("Block explorer rate limit reached.", "rate-limited")
  }
  if (!response.ok) {
    throw new TransactionsError(`Block explorer request failed (${response.status}).`, "network-error")
  }

  const payload = (await response.json()) as EtherscanResponse<T>
  // Etherscan returns status "0" with an empty array for "no transactions found",
  // which is a valid empty state, not an error — only treat a string result as a failure.
  if (payload.status === "0" && typeof payload.result === "string") {
    if (/rate limit/i.test(payload.message)) {
      throw new TransactionsError("Block explorer rate limit reached.", "rate-limited")
    }
    return []
  }

  return Array.isArray(payload.result) ? payload.result : []
}

/**
 * Fetches real transaction history (native transfers + contract calls, plus
 * ERC-20 transfers) from Etherscan's multichain v2 API. Requires
 * NEXT_PUBLIC_ETHERSCAN_API_KEY — without it we can't attribute a request
 * to a project quota, so we fail fast with a clear "not configured" error
 * instead of silently returning nothing.
 */
export async function fetchTransactionHistory(
  address: string,
  network: NetworkConfig
): Promise<Transaction[]> {
  const apiKey = process.env.NEXT_PUBLIC_ETHERSCAN_API_KEY
  if (!apiKey) {
    throw new TransactionsError(
      "Set NEXT_PUBLIC_ETHERSCAN_API_KEY to enable live transaction history.",
      "no-api-key"
    )
  }

  const [normalTxs, tokenTxs] = await Promise.all([
    callEtherscan<EtherscanNormalTx>(network.chainId, "txlist", address, apiKey),
    callEtherscan<EtherscanTokenTx>(network.chainId, "tokentx", address, apiKey),
  ])

  const fromNormal: Transaction[] = normalTxs.map((tx) => ({
    hash: tx.hash,
    networkId: network.id,
    blockNumber: Number(tx.blockNumber),
    timestamp: Number(tx.timeStamp) * 1000,
    type: classifyNormalTx(tx, address),
    status: tx.isError === "0" ? "success" : "failed",
    from: tx.from,
    to: tx.to,
    amount: Number(tx.value) / 1e18,
    tokenSymbol: network.nativeCurrency.symbol,
    feeNative: computeFeeEth(tx.gasUsed, tx.gasPrice),
    feeSymbol: network.nativeCurrency.symbol,
  }))

  const fromTokens: Transaction[] = tokenTxs.map((tx) => ({
    hash: tx.hash,
    networkId: network.id,
    blockNumber: Number(tx.blockNumber),
    timestamp: Number(tx.timeStamp) * 1000,
    type: tx.to?.toLowerCase() === address.toLowerCase() ? "incoming" : "outgoing",
    status: "success",
    from: tx.from,
    to: tx.to,
    amount: Number(tx.value) / 10 ** Number(tx.tokenDecimal || "18"),
    tokenSymbol: tx.tokenSymbol,
    feeNative: computeFeeEth(tx.gasUsed, tx.gasPrice),
    feeSymbol: network.nativeCurrency.symbol,
  }))

  return [...fromNormal, ...fromTokens].sort((a, b) => b.timestamp - a.timestamp)
}
