# Deploying this Chat App to Render

This repository is configured to deploy to Render.com with minimal setup. The Express server serves the frontend from `/client`, and the server reads the port from `process.env.PORT`, which Render provides automatically.

Quick steps:

1. Push your repository to GitHub (branch `main` or update `render.yaml`).
2. On Render (https://render.com) create a new **Web Service** and connect your GitHub repo.
3. Render will detect `render.yaml` in the repo. If it does not, create a new Web Service and set:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Set the branch to deploy (e.g., `main`) and enable Auto-Deploy if you want automatic deployments.
5. Deploy and open the service URL.

Notes:
- `server/server.js` already uses `const PORT = process.env.PORT || 3000;` so no changes are required for Render.
- The server serves the static client from `/client`, so you don't need a separate static site/service.
- If you want a different service name or settings, edit `render.yaml` or configure them via the Render dashboard.

Troubleshooting:
- Check Render service build and runtime logs for `npm install` or `npm start` errors.
- Ensure `package.json` contains a `start` script (`node server/server.js`).
- To add environment variables, open the Render service dashboard → Environment.

Local test before push:

```bash
npm install
npm start
# open http://localhost:3000
```

If you want, I can also add CI or a Dockerfile for container-based deployments. 
