# VeloNode

VeloNode is a premium Web3 + fiat-enabled fintech platform built with Next.js, TailwindCSS, Framer Motion, Wagmi, Prisma, and Foundry.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
3. Generate Prisma client:
   ```bash
   npm run prisma:generate
   ```
4. Run development server:
   ```bash
   npm run dev
   ```

## Architecture

- `contracts/` - Foundry smart contracts and deployment scripts
- `src/app/` - Next.js App Router pages and route handlers
- `src/components/` - Reusable premium glassmorphism UI components
- `src/lib/` - Web3, email, and database utilities
- `src/prisma/` - Prisma schema
- `public/` - Assets and motion illustrations

## Deployment

Designed for Vercel deployment with server-side route handlers and optimized static assets.
