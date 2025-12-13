# Buy Me a Coffee - Solana

A simple tipping platform built on Solana. Creators register a profile, share their link, and receive SOL tips directly to their wallet.

## Features

- Wallet connection (Phantom, Solflare)
- Creator registration with custom usernames
- Public tip pages (`/username`)
- Direct SOL transfers (no smart contract needed)
- Preset amounts (0.1, 0.5, 1 SOL) + custom amount

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Solana Wallet Adapter

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Testing on Devnet

1. Get devnet SOL from [Solana Faucet](https://faucet.solana.com/)
2. Connect your wallet (make sure it's set to Devnet)
3. Register as a creator at `/register`
4. Share your tip page link

## Project Structure

```
app/
├── api/creators/       # Creator CRUD API
├── [username]/         # Dynamic tip pages
├── register/           # Creator registration
└── page.tsx            # Landing page

components/
├── WalletProvider.tsx  # Wallet context
├── AmountSelector.tsx  # Tip amount selection
└── TipButton.tsx       # Transfer execution

lib/solana/
└── transfer.ts         # SOL transfer logic

data/
└── creators.json       # Creator profiles storage
```

## License

MIT
