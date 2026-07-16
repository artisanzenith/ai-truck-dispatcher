# DispatchAI — AI Truck Dispatcher SaaS

A modern, production-ready trucking dispatch platform for US carriers, owner
operators, and dispatchers. Built with Next.js 14 (App Router), TypeScript, and
Tailwind CSS, with an AI assistant that recommends dispatch decisions you can
override.

> This README is maintained as the project evolves. Setup, architecture,
> feature, and deployment details are kept current (see the end of the file).

## Quick start

```bash
npm install
cp .env.example .env      # optional; sensible defaults are used
npm run dev               # http://localhost:3000
```

Seed credentials (development):

| Email                          | Password      | Role          |
| ------------------------------ | ------------- | ------------- |
| alex@roadrunnerlogistics.com   | password123   | Company Admin |
| jordan@roadrunnerlogistics.com | password123   | Dispatcher    |
| sam@roadrunnerlogistics.com    | password123   | Fleet Manager |

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — run the production server
- `npm run lint` — lint with ESLint
- `npm run typecheck` — TypeScript type checking

## Architecture

See [`AGENTS.md`](./AGENTS.md) for full engineering conventions. In brief:

- **App Router** with Server Components by default; interactive pieces are
  marked `"use client"`.
- **Data layer**: a persistent JSON file store behind a small repository
  interface (`src/lib/db`). No external database is required to run locally,
  and the store is swappable for Prisma/Postgres without touching the UI.
- **Auth**: cookie-based sessions; passwords hashed with Node `crypto` (scrypt).
- **AI**: a local, deterministic rules engine over the data store
  (`src/lib/ai`). It is designed to swap in an LLM when an API key is present.
- Strongly-typed domain model in `src/lib/types.ts` with index signatures so
  new fields can be added without a refactor.

## Status

The application is implemented end-to-end across 20 phases (see commit history):
dashboard, fleet, brokers/customers, loads, interactive dispatch board, trips,
documents, invoices, settlements, reports, notifications, settings, users, and
the AI assistant.
