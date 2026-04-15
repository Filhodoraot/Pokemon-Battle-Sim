# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

Pokemon Battle Simulator lives in `artifacts/pokemon-battle` with a Socket.IO multiplayer API in `artifacts/api-server`. The simulator currently targets Ubers, OverUsed, and UU formats. The Team Builder item database is populated from the user's provided competitive item list, and the Pokémon/move roster is generated from the user's pasted roster plus Pokémon Showdown move/learnset data so each imported Pokémon uses a real movepool. Battles support full teams of up to 6 Pokémon, switching as a turn action, visible team panels, Tera Type selection/use, CPU battles, and same-PC local 1v1 battles.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
