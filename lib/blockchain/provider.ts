import { BrowserProvider } from "ethers"

/** True when a browser wallet extension exposing window.ethereum is present. */
export function isWalletInstalled(): boolean {
  return typeof window !== "undefined" && typeof window.ethereum !== "undefined"
}

export function getInjectedProvider(): Eip1193Provider | null {
  if (!isWalletInstalled()) return null
  return window.ethereum!
}

/** Wraps the injected EIP-1193 provider in an ethers.js BrowserProvider for reads and signing. */
export function createBrowserProvider(): BrowserProvider {
  const injected = getInjectedProvider()
  if (!injected) {
    throw new Error("No injected wallet provider found")
  }
  return new BrowserProvider(injected)
}
