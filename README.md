# DepositLink

Shareable deposit links that accept crypto from any chain. Powered by MoonPay.

## What it does

DepositLink lets you create multi-chain deposit addresses with a single click. Anyone can send crypto from Solana, Ethereum, Base, Polygon, Bitcoin, or Tron — it automatically converts to your preferred token (USDC/USDT) and settles to your destination wallet.

## Features

- **Create Deposit Links** — Pick your name, destination wallet, token, and chain. Get deposit addresses for every supported chain instantly.
- **QR Codes** — Each deposit address has a toggleable QR code for easy mobile scanning.
- **Copy to Clipboard** — One-click copy for every address.
- **Transaction Monitoring** — View incoming transactions per deposit with status, amount, and source chain.
- **Persistent Storage** — Created deposits are saved locally and listed in "My Deposits".

## Prerequisites

- Node.js 18+
- [MoonPay CLI](https://www.npmjs.com/package/@moonpay/cli) installed and authenticated (`moonpay` command available)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/deposits` | Create a new deposit link |
| GET | `/api/deposits` | List all created deposits |
| GET | `/api/deposits/[id]` | Retrieve deposit details |
| GET | `/api/deposits/[id]/transactions` | List transactions for a deposit |

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- qrcode.react
- MoonPay CLI
