# Restaurant Admin Dashboard

This repo contains a minimal full-stack starter for the Eatoes intern assessment.

## Quick start

1. Install server deps
   - cd server
   - npm install
2. Configure .env
   - copy `.env.example` to `.env` and set `MONGODB_URI`
3. Seed DB (optional but recommended)
   - npm run seed
4. Start server
   - npm run dev

5. Install client deps and start
   - cd client
   - npm install
   - npm run dev

You can also start both at once from the workspace root:

1. Install root dev deps:
   - npm install
2. Start both servers:
   - npm run dev:all

(Uses `concurrently` to run both client and server in parallel.)

Notes:
- Server runs on port 5000 by default
- Client runs on port 3000 by default
- When deploying, set `REACT_APP_API_URL` on the client to your API base URL

Enjoy! 🎯
