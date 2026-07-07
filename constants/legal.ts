import type { LegalSection } from "@/components/shared/legal-document"

export const LEGAL_LAST_UPDATED = "July 3, 2026"

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: "Overview",
    body: [
      "Vaultly is a client-side DeFi portfolio dashboard. It reads public, on-chain data for the wallet address you connect and displays it locally in your browser — it does not operate a backend server or database that stores your personal data.",
    ],
  },
  {
    heading: "What we access",
    body: [
      "When you connect a wallet, Vaultly requests your public wallet address, connected network, and native token balance directly from your browser's wallet extension (e.g. MetaMask) via standard, read-only JSON-RPC calls.",
      "Vaultly never requests, receives, or stores your private keys, seed phrase, or mnemonic. We cannot access funds, sign transactions on your behalf, or move assets out of your wallet.",
    ],
  },
  {
    heading: "What we store locally",
    body: [
      "Your theme preference, currency, favorited assets, dashboard settings, and a flag indicating you've previously connected a wallet are stored in your browser's local storage so the app remembers your preferences between visits.",
      "This data never leaves your device and is not transmitted to us. Clearing your browser storage or using the \"Clear Local Cache\" option in Settings removes it entirely.",
    ],
  },
  {
    heading: "Third-party data",
    body: [
      "Token prices and market data are fetched from the CoinGecko public API. On-chain balances and transaction history are read from public blockchain nodes and block explorers. These requests include your public wallet address but no other personal information.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "You can disconnect your wallet at any time from the sidebar or account menu, which immediately clears your session from the app. You can also switch to Mock Mode in Settings to explore the dashboard with demo data without connecting a real wallet.",
    ],
  },
  {
    heading: "Contact",
    body: [
      "Questions about this policy can be sent through the Contact page.",
    ],
  },
]

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: "Acceptance of terms",
    body: [
      "By using Vaultly, you agree to these Terms and Conditions. If you do not agree, please do not use the application.",
    ],
  },
  {
    heading: "Not financial advice",
    body: [
      "Vaultly is a portfolio visualization tool built for educational and demonstration purposes. Nothing displayed in the app — including prices, performance figures, or analytics — constitutes financial, investment, or legal advice.",
    ],
  },
  {
    heading: "Data accuracy",
    body: [
      "Prices and balances are sourced from third-party APIs and public blockchain data and may be delayed, cached, or temporarily unavailable. We do not guarantee the accuracy, completeness, or timeliness of any figures shown.",
    ],
  },
  {
    heading: "Wallet security",
    body: [
      "You are solely responsible for the security of your wallet and private keys. Vaultly will never ask for your seed phrase or private key, and you should never enter them anywhere in this application.",
    ],
  },
  {
    heading: "No warranty",
    body: [
      "Vaultly is provided \"as is\" without warranties of any kind, express or implied. Use of the application is at your own risk.",
    ],
  },
  {
    heading: "Changes to these terms",
    body: [
      "These terms may be updated from time to time. Continued use of the application after changes are published constitutes acceptance of the revised terms.",
    ],
  },
]
