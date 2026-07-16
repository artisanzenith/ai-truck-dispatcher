# AGENTS.md — DispatchAI Engineering Guide

Project: AI Truck Dispatcher SaaS (USA). This file documents decisions and
conventions so future work (human or agent) stays consistent.

## Stack
- Next.js 14 (App Router), React 18, TypeScript (strict).
- Tailwind CSS for styling; `lucide-react` for icons.
- `clsx` + `tailwind-merge` via `cn()` helper.
- Data layer: persistent JSON file store behind a repository interface
  (`src/lib/db/*`). No external DB required; swappable to Prisma/Postgres.
- Auth: cookie-based sessions, passwords hashed with Node `crypto` (scrypt).
- AI Assistant: local deterministic rules engine over the data store
  (`src/lib/ai/*`). Designed to swap in an LLM later.

## Architecture rules
- All server data access goes through `src/lib/db` repositories. Never read
  the raw JSON files from route handlers.
- Use Server Components by default. Mark interactive pieces `"use client"`.
- Domain types live in `src/lib/types.ts` and use index signatures
  (`[key: string]: unknown`) so new fields can be added without a refactor.
- UI primitives live in `src/components/ui`. Composite modules reuse
  `AppShell`, `ModuleShell`, `Card`, `Badge`, `Button`, `StatCard`.
- Keep role checks centralized in `src/lib/auth.ts` (`requireUser`).
- Validate all mutations with `src/lib/validation.ts`.

## Conventions
- Path alias `@/*` -> `src/*`.
- Commit messages: imperative, lower-case first word, scoped when helpful
  (e.g. `feat(drivers): add CDL expiry alerts`).
- Do not rewrite existing modules unnecessarily; extend them.

## Environment
- `DATA_DIR` (optional) overrides where the JSON store is written.
- `SESSION_SECRET` (optional) used to sign session cookies.
- `OPENAI_API_KEY` (optional, future) enables the LLM-backed assistant.
