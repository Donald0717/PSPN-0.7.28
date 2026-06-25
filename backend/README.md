# AI-CHAT Backend

Simple Node.js + Express API backend for the AI-CHAT project.

Dependencies live in the **root** `package.json` (single `node_modules/` for both frontend and backend).

## Run locally

From the **project root** (`PSPN-Platform/`):

1. Install dependencies (installs frontend + backend together):
   - `npm install`
2. Copy environment file:
   - `cp backend/.env.example backend/.env`
3. Start everything (frontend + backend):
   - `npm start` (or `npm run dev` for backend auto-reload via `nodemon`)

To run only the backend:

- `npm run start:backend` — `node backend/src/server.js`
- `npm run dev:backend` — `nodemon backend/src/server.js`

The backend runs on `http://localhost:4000` by default.

## API endpoints

- `GET /api/health`
- `GET /api/config` — chain, app, contracts, swap tokens (aligned with frontend `config.ts`)
- `GET /api/config/swap-tokens`
- `GET /api/ufc/matches`
- `GET /api/ufc/matches/:matchEventId`
- `GET /api/ufc/matches/:matchEventId/cards/:cardId`
- `GET /api/layout/menu` — navigation items (aligned with `src/constants/layout.tsx`)
- `GET /api/dashboard/summary` — dashboard copy and API map
- `GET /api/rounds`
- `GET /api/rounds/:id`
- `POST /api/rounds`
- `POST /api/rounds/:id/bets`

## Sample requests

Create round:

```bash
curl -X POST http://localhost:4000/api/rounds \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"UFC Main Event\",\"closesAt\":\"2026-05-20T20:00:00.000Z\"}"
```

Place bet:

```bash
curl -X POST http://localhost:4000/api/rounds/1/bets \
  -H "Content-Type: application/json" \
  -d "{\"player\":\"0x123\",\"amount\":150,\"side\":\"player1\"}"
```
