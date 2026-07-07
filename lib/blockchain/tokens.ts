import { Contract, formatUnits } from "ethers"

import { createBrowserProvider } from "@/lib/blockchain/provider"
import { getTrackedTokens, type TrackedToken } from "@/constants/tokens"

const ERC20_BALANCE_ABI = ["function balanceOf(address owner) view returns (uint256)"]

export interface OnChainTokenBalance {
  token: TrackedToken
  balance: number
}

/**
 * Reads `balanceOf` for every tracked ERC-20 on `networkId` in parallel.
 * Tokens with a zero balance are dropped so the portfolio only ever shows
 * assets the wallet actually holds. A single token's RPC failure doesn't
 * fail the whole batch — it's just excluded.
 */
export async function getWalletTokenBalances(
  address: string,
  networkId: string
): Promise<OnChainTokenBalance[]> {
  const tokens = getTrackedTokens(networkId)
  if (tokens.length === 0) return []

  const provider = createBrowserProvider()

  const results = await Promise.allSettled(
    tokens.map(async (token) => {
      const contract = new Contract(token.address, ERC20_BALANCE_ABI, provider)
      const rawBalance = (await contract.balanceOf(address)) as bigint
      const balance = Number.parseFloat(formatUnits(rawBalance, token.decimals))
      return { token, balance }
    })
  )

  return results
    .filter(
      (result): result is PromiseFulfilledResult<OnChainTokenBalance> =>
        result.status === "fulfilled"
    )
    .map((result) => result.value)
    .filter((entry) => entry.balance > 0)
}
