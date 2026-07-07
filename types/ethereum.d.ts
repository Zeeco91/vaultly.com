/**
 * Minimal EIP-1193 provider surface injected by MetaMask (and compatible
 * wallets) at `window.ethereum`. Kept separate from `types/wallet.ts` since
 * this describes the raw browser API, not our application's wallet model.
 */
interface Eip1193EventMap {
  accountsChanged: string[]
  chainChanged: string
  connect: { chainId: string }
  disconnect: { code: number; message: string }
}

interface Eip1193Provider {
  isMetaMask?: boolean
  request<T = unknown>(args: { method: string; params?: unknown[] | object }): Promise<T>
  on<K extends keyof Eip1193EventMap>(
    event: K,
    listener: (payload: Eip1193EventMap[K]) => void
  ): void
  removeListener<K extends keyof Eip1193EventMap>(
    event: K,
    listener: (payload: Eip1193EventMap[K]) => void
  ): void
}

interface Window {
  ethereum?: Eip1193Provider
}
