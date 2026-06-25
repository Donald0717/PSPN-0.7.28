# PSPN Platform

A full-stack dApp with a React (Vite + TypeScript) frontend and an Express backend, served as a single project with one root `package.json`.

## Runtime requirements

- **Node.js** `>=20` (tested on Node 20, 22 and 24).
- **npm** `>=10`.

> The previous version of this project used Create React App (`react-scripts`),
> which is deprecated and broken on modern Node versions. The frontend now uses
> **Vite**, which works out-of-the-box on the latest Node releases.

## Install

```bash
npm install
```

Installs both **frontend** and **backend** dependencies into a single root
`node_modules/`. The backend (`backend/src/`) resolves its modules from that
same root `node_modules/`.

## Scripts

### `npm start`

Runs **frontend** (Vite dev server on port **3000**) and **backend** (Express
on port **4000**) together via `concurrently`.

Open <http://localhost:3000> for the UI. Calls to `/api/*` from the browser are
proxied to the backend at `http://127.0.0.1:4000` (configured in
`vite.config.ts` under `server.proxy`).

### `npm run dev`

Same as `npm start`, but the backend runs under `nodemon` so it restarts on
file changes.

### Running frontend or backend only

- Frontend only: `npm run start:frontend` (Vite dev server)
- Backend only: `npm run start:backend`
- Backend only with auto-reload: `npm run dev:backend`

### `npm run build`

Builds the React app for production into the `build/` directory.

### `npm run preview`

Serves the production build locally for smoke-testing.

## Project layout

```
.
├── backend/            # Express backend (Node)
│   └── src/server.js
├── public/             # Static assets served at /
├── src/                # React (TypeScript) source
├── index.html          # Vite entry HTML (project root)
├── vite.config.ts      # Vite config (port, proxy, polyfills)
├── tsconfig.json
└── package.json
```

## Notes on the migration from CRA

- `index.html` lives at the project **root** (Vite convention), not in `public/`.
- `%PUBLIC_URL%` placeholders are no longer needed — assets in `public/` are
  served from `/` directly (e.g. `/favicon.ico`).
- Web3 libraries (`web3`, `@web3-onboard/*`, etc.) rely on Node globals
  (`Buffer`, `process`, `global`). These are polyfilled in the browser via
  `vite-plugin-node-polyfills` in `vite.config.ts`.
- Environment variables exposed to the frontend must be prefixed with
  `VITE_` and read via `import.meta.env.VITE_*` (not `process.env.REACT_APP_*`).
