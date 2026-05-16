# NeonWorm Arena

Production-oriented full-stack multiplayer browser IO game starter inspired by worm arena mechanics, built to be original and copyright-safe.

## Stack
- Frontend: React + Vite + Phaser 3 + Tailwind + Zustand
- Backend: Node.js + Express + Socket.io + Colyseus-ready structure + JWT
- Data: MongoDB Atlas
- Auth: Firebase Auth (Google + guest)
- Deploy: Vercel (client), Render/Railway (server), Cloudflare CDN

## Folder structure
- `client/` React + Phaser game client
- `server/` API + WebSocket authoritative game loop scaffolding
- `.env.example` all required environment variables

## Features implemented
- Google and guest auth hooks
- Persistent user model with progression fields
- Real-time multiplayer state broadcast skeleton
- Arena bounds, camera follow, mobile-ready frontend layout
- Admin endpoints (broadcast/ban) protected by role middleware
- Security baseline: helmet, CORS, rate limiting, JWT guard, zod validation

## Local setup
```bash
npm install
npm run dev
```
Client runs on Vite default, server on `:8080`.

## Deployment
### 1) MongoDB Atlas
1. Create cluster and database user.
2. Add IP allowlist (or VPC peering in prod).
3. Set `MONGO_URI` in backend host.

### 2) Firebase
1. Create Firebase project.
2. Enable Authentication providers: Google + Anonymous.
3. Add web app and copy config values into `VITE_FIREBASE_*` env vars.

### 3) Backend (Render/Railway)
- Root directory: `server`
- Build command: `npm install && npm run build`
- Start command: `npm run start`
- Set env vars from `.env.example` (server section)
- Enable HTTPS custom domain via Cloudflare proxy if needed.

### 4) Frontend (Vercel)
- Root directory: `client`
- Build command: `npm run build`
- Output directory: `dist`
- Add `VITE_API_URL`, `VITE_SOCKET_URL`, and Firebase vars.

### 5) Cloudflare
- Put both domains behind Cloudflare.
- Enable cache rules for static assets.
- Use Full (strict) SSL with origin certificates.

## CrazyGames compatibility hooks
- Keep initial bundle small and lazy-load large assets.
- Add SDK wrapper service for pause/resume/fullscreen callbacks.
- Ensure first interactive frame under 20s.

## Production roadmap
- Replace simple broadcast with region-based rooms and Colyseus room authority.
- Add lag compensation snapshots and reconciliation.
- Implement anti-cheat heuristics (speed, impossible turns, packet tampering).
- Add skins catalog, daily reward cron, battle pass season tables.
- Add admin dashboard UI and server telemetry.

