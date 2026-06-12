# Meridia-Fox — Learn-to-Earn Blockchain Education Platform

Meridia-Fox is a gamified education platform built on the **Stellar** blockchain. Users learn about Web3, DeFi, and blockchain concepts and earn real **XLM** rewards and on-chain **NFT certificates** for completing lessons and quizzes.

---

## What's Implemented

### Learn-to-Earn
- Users complete chapter modules (reading, video, quiz) and earn XP and XLM rewards
- Rewards are distributed via a Soroban smart contract with anti-double-claim protection
- NFT certificates are minted on-chain when users complete chapters

### Gamification
- XP progression system with levels
- Daily streak tracking
- Weekly leaderboard with podium NFT rewards for top 3
- City-based leaderboard rankings

### Wallet System
- Custodial Stellar wallet auto-created on registration
- Connect external wallet via Freighter browser extension
- Hybrid wallet mode (custodial + external)
- Withdraw XLM from custodial to external wallet
- Build + sign unsigned transactions for external wallet flows

### Certificates
- NFT certificates minted via `nft-certificate` Soroban contract
- Official ACTA verifiable credentials (VC) issued on-chain via the ACTA SDK
- Certificate verification by transaction hash
- PDF export of certificates

### Admin Dashboard
- Create, edit, publish/unpublish chapters and modules
- Set weekly release dates for chapters
- Manage quiz questions per module
- Toggle chapter visibility

### Auth
- JWT authentication with refresh token rotation (15m access / 7d refresh)
- Refresh tokens hashed with bcrypt, stored in DB, and cleaned up via scheduled job
- User onboarding flow (companion + avatar selection on first login)
- Plan upgrade: free → pro → max

---

## Architecture

```
meridia-fox/
├── Web-app-meridia-fox/     # React + Vite web app
├── Movil-meridia-fox/       # React Native + Expo mobile app
├── Services-Meridia-fox/    # NestJS backend
│   └── contracts/           # Soroban smart contracts (Rust)
├── docker-compose.yml       # Full stack local setup
└── .env.example             # Environment variable reference
```

### Tech Stack

| Layer | Technology |
|---|---|
| Web frontend | React 19, TypeScript, Vite, Zustand, React Query, Tailwind CSS |
| Mobile | React Native 0.81, Expo 54, Expo Router, Zustand |
| Backend | NestJS 11, TypeORM, SQLite (dev) / MySQL (prod), Redis |
| Blockchain | Stellar, Soroban (Rust smart contracts), Stellar SDK, ACTA SDK |
| Auth | JWT (passport-jwt), bcrypt, refresh token rotation |
| Infra | Docker Compose, GitHub Actions CI/CD |

---

## Smart Contracts (Soroban / Stellar)

Four contracts written in **Rust** using the Soroban SDK:

| Contract | Purpose |
|---|---|
| `nft-certificate` | Mints on-chain NFT when a user completes a lesson |
| `learn-to-earn` | Distributes XLM rewards with anti-double-claim |
| `podio-nft` | Mints podium NFTs for weekly leaderboard winners |
| `meridia-fox-token` | TNL token contract |

**Example certificate transaction on Stellar testnet:**
[`ec9c077d...ed552`](https://stellar.expert/explorer/testnet/tx/ec9c077dcf655ee67f191a979e019e3095142a37d4785d65921c494a189ed552)

---

## Getting Started

### Prerequisites
- Node.js 20+
- Docker and Docker Compose
- Rust + `wasm32-unknown-unknown` target (for contract development)

### 1. Clone and configure

```bash
git clone https://github.com/your-org/meridia-fox.git
cd meridia-fox
cp .env.example .env
# Edit .env with your secrets
```

### 2. Run with Docker

```bash
docker-compose up --build
```

Services:
- Web app → http://localhost:5173
- Backend API → http://localhost:3001/api
- MySQL → localhost:3306
- Redis → localhost:6379

### 3. Run locally (without Docker)

**Backend:**
```bash
cd Services-Meridia-fox
npm install
npm run start:dev
```

**Web app:**
```bash
cd Web-app-meridia-fox
npm install
npm run dev
```

**Mobile:**
```bash
cd Movil-meridia-fox
npm install
npx expo start
```

### 4. Seed the database

```bash
cd Services-Meridia-fox
npm run seed
```

---

## Smart Contract Setup

### Build contracts

```bash
# Install Rust + Stellar CLI
rustup target add wasm32-unknown-unknown
cargo install --locked stellar-cli@21 --features opt

# Build
cd Services-Meridia-fox/contracts
stellar contract build
```

### Deploy to Testnet

```bash
chmod +x contracts/deploy.sh
./contracts/deploy.sh
```

The deploy script creates the admin keypair, funds it via Friendbot, deploys and initializes both contracts, deposits XLM into the reward pool, and saves the contract IDs to `.env.contracts`.

### Backend environment variables for Soroban

```env
STELLAR_SOROBAN_URL=https://soroban-testnet.stellar.org
STELLAR_ADMIN_SECRET=S...
NFT_CONTRACT_ID=C...
REWARDS_CONTRACT_ID=C...
```

> Contracts fall back to mock mode if these are not set, which is fine for local development.

---

## Environment Variables

See `.env.example` for the full reference. Key variables:

```env
# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=root
DB_NAME=meridia-fox

# Backend
JWT_SECRET=change-this-in-production
PORT=3001

# Frontend
VITE_API_URL=http://localhost:3001/api

# ACTA (verifiable credentials)
ACTA_API_KEY=          # Get at https://dapp.acta.build
ACTA_NETWORK=testnet

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
```

---

## CI/CD

GitHub Actions workflows in `.github/workflows/`:

| Workflow | Trigger |
|---|---|
| `ci.yml` | All PRs — lint + type-check |
| `backend.yml` | Changes to `Services-Meridia-fox/` |
| `frontend.yml` | Changes to `Web-app-meridia-fox/` |
| `contracts.yml` | Changes to `contracts/` — build + test |
| `deploy-staging.yml` | Merge to `main` — deploy backend + frontend |

See `docs/deployment.md` for required secrets and staging setup.

---

## Project Structure Details

### Backend modules (`Services-Meridia-fox/src/`)

```
auth/          JWT auth, refresh tokens, guards, JWT strategy
users/         User management, XP, wallet address
chapters/      Chapters, modules, quiz submission, video progress
lessons/       Legacy lesson entities
progress/      User progress, NFT certificate records
podium/        Weekly leaderboard, podium rewards
certificates/  ACTA verifiable credentials
stellar/       Stellar SDK wrapper, Soroban calls
acta/          ACTA SDK integration
seeds/         Database seeder
config/        Redis config
```

### Web app (`Web-app-meridia-fox/src/`)

```
pages/         Route-level components
components/    Reusable UI components
services/      API client layer (domain-separated: auth, chapters, wallet, podium, certificates)
stores/        Zustand state (auth, language, progress)
types/         Shared TypeScript types
hooks/         Custom hooks (useFreighter, useIssueCertificate, useT)
i18n/          Translations (es, en)
utils/         Helpers (formatting, calculations, PDF generation)
constants/     App constants and theme
```

### Mobile app (`Movil-meridia-fox/src/`)

```
services/      API client layer (client, auth.service, lessons.service, quiz.service, profile.service)
stores/        Zustand state with SecureStore persistence (auth, language, progress)
components/    React Native UI components
i18n/          Translations (es, en, nah — includes Nahuatl)
data/          Mock data and lesson/quiz translations
constants/     Colors and theme
```
