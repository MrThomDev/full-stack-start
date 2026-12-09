# full-stack-start

A starting point for real-time full-stack apps in TypeScript.

The server owns all logic and state. The client renders what the server sends and emits user intents over Socket.IO. Everything is typed end to end, from the shared event map to the Zustand stores.

The template is deliberately lean. It has no database, no auth and no multi-instance scaling. Each project adds those when it needs them, and the code leaves clear places to do so.

**Stack:** pnpm workspaces · Node + Express 5 + Socket.IO · React + Vite + Zustand + CSS Modules · design tokens (W3C DTCG → Style Dictionary) · Vitest · ESLint · Prettier · Docker

## Requirements

- Node 26 (see `.nvmrc`)
- pnpm 12 (see `packageManager` in `package.json`). Node no longer ships Corepack, so install it with `npm install --global pnpm@12`.
- Docker, only if you want to build the container image

## Starting a new project

1. Create a repo from this one: on GitHub, click **Use this template**, or clone it and start fresh history:
   ```sh
   git clone https://github.com/MrThomDev/full-stack-start.git my-app
   cd my-app
   rm -rf .git && git init
   ```
2. Rename the app. Replace `full-stack-start` in `package.json`, `apps/web/index.html` and `apps/web/src/components/Header/Header.tsx`.
3. Install and run:
   ```sh
   pnpm install
   pnpm dev
   ```
   Open http://localhost:5173. Open a second tab and click **Increment** in either one: the counter stays in sync because the value lives on the server.
4. Build your first feature by copying the counter (see below), then delete the counter once you no longer need the example.

## Commands

| Command           | What it does                                                                       |
| ----------------- | ---------------------------------------------------------------------------------- |
| `pnpm dev`        | Builds tokens, then runs the server (watch mode, port 3000) and Vite (port 5173)   |
| `pnpm dev:server` | Runs only the server in watch mode                                                 |
| `pnpm dev:web`    | Runs only Vite, plus the tokens watcher                                            |
| `pnpm build`      | Builds tokens and the client into `apps/web/dist`                                  |
| `pnpm start`      | Runs the production server on port 3000, serving the API, sockets and built client |
| `pnpm prod`       | `pnpm build`, then `pnpm start`                                                    |
| `pnpm test`       | Runs all tests with Vitest                                                         |
| `pnpm lint`       | Lints with ESLint                                                                  |
| `pnpm typecheck`  | Type-checks every package                                                          |
| `pnpm format`     | Formats with Prettier (`pnpm format:check` checks without writing)                 |

In watch mode the server restarts whenever a file under `apps/server/src` changes. It uses Node's built-in `node --watch`, so Nodemon isn't needed.

Docker:

```sh
docker build -t full-stack-start .
docker run -p 3000:3000 full-stack-start
```

The server reads `PORT` from the environment (default `3000`).

## Dev vs production

- **Dev:** Vite serves the client with hot reload and proxies `/api` and `/socket.io` to Express on port 3000.
- **Production:** one process on one port. Express serves `apps/web/dist`, with an SPA fallback, next to the API and the socket server. The server runs its TypeScript source directly through Node's type stripping, so it has no build step.

## Layout

```
apps/server/       Express + Socket.IO
  src/socket/      socket handlers, one file per feature
  src/state/       state stores behind interfaces (in-memory for now)
apps/web/          React + Vite client
  src/socket/      the one socket instance and the wiring of events into stores
  src/stores/      Zustand stores
  src/components/  Name/Name.tsx + Name/Name.module.css
packages/shared/   typed socket event maps, shared by server and client
packages/tokens/   design tokens and their build
```

## The reference pattern: the counter

The counter is intentionally trivial. It shows the full loop that every feature follows:

1. **Type the events** in `packages/shared/src/events.ts`: `counter:increment` (client → server) and `counter:state` (server → all clients).
2. **Store the state** behind an interface in `apps/server/src/state/counterStore.ts`. The template uses an in-memory implementation, so you can swap in a database without touching the handlers.
3. **Handle the event** in `apps/server/src/socket/counter.ts`: validate the input, call the store, broadcast the result. Business logic stays out of handlers.
4. **Wire it into a store** on the client: `apps/web/src/socket/wire.ts` writes incoming events into `apps/web/src/stores/counterStore.ts`, and `apps/web/src/socket/actions.ts` emits intents.
5. **Render it** in a component that reads the store through a selector (`CounterCard`). Components never call `socket.on` directly.

The tests follow the same layers: unit tests for the store, an integration test that connects a real socket client, and a component test that renders from store state.

## Design tokens

Tokens are W3C DTCG JSON files in `packages/tokens/tokens/`:

- `primitive/`: raw color palettes, such as `color.primary.500`
- `semantic/light.json` and `semantic/dark.json`: themed colors that components use, such as `color.text.primary`
- `semantic/base.json`: font, space, size, radius, shadow, border and duration scales, the same in both themes

The build writes `dist/tokens.css` (CSS custom properties) and `dist/tokens.ts` (typed lists). Never edit `dist/` by hand. Component CSS uses semantic tokens only, such as `var(--color-text-primary)`, and never raw hex or px values. If you need a value that doesn't exist, add a token. The starter page reads `tokens.ts`, so new tokens appear on it automatically.

Themes switch with `data-theme="light"` or `data-theme="dark"` on `<html>`.

## Where to add what this template leaves out

- **Auth:** Socket.IO middleware in `apps/server/src/socket/index.ts` (`io.use()`; a commented placeholder marks the spot). Put per-socket user data in `SocketData` in `packages/shared`.
- **Database:** implement the store interfaces in `apps/server/src/state/` and pass your stores to `createServer()`.
- **Multiple server instances:** add a Socket.IO adapter (such as Redis) and type any server-to-server events in `InterServerEvents`.
