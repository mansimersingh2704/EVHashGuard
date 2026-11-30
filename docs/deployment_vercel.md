# Vercel Deployment Guide for EVHashGuard

This guide outlines two supported deployment architectures for deploying EVHashGuard to [Vercel](https://vercel.com):

1. **Option A: Fullstack Monorepo Deployment on Vercel** (Frontend + Serverless FastAPI Backend).
2. **Option B: Decoupled Deployment** (Frontend on Vercel + Backend on Render/Railway/Fly.io/Docker).

---

## Option A: Fullstack Deployment on Vercel (Recommended)

EVHashGuard includes built-in Vercel configuration files:
- `vercel.json` (root configuration for static build + Python Serverless Runtime)
- `api/index.py` (Vercel ASGI serverless handler)
- `requirements.txt` (Python dependencies)

### Deployment Steps:
1. Push your repository to GitHub: `https://github.com/mansimersingh2704/EVHashGuard`.
2. Go to your [Vercel Dashboard](https://vercel.com/dashboard) and click **"Add New Project"**.
3. Import the `EVHashGuard` repository.
4. Leave **Root Directory** as `./` (the repository root).
5. (Optional) In **Environment Variables**, configure:
   - `DOWNGRADE_ALLOWED`: `false` (enforces strict anti-downgrade policy)
   - `REPLAY_WINDOW_SECONDS`: `300`
   - `ALLOWED_ORIGINS`: `https://your-project.vercel.app`
6. Click **Deploy**.
7. Vercel will build the React frontend and deploy the FastAPI backend serverless functions.
   - Frontend Dashboard: `https://your-project.vercel.app`
   - Interactive Swagger API: `https://your-project.vercel.app/docs`
   - Health Endpoint: `https://your-project.vercel.app/api/health`

---

## Option B: Decoupled Deployment (Frontend on Vercel + Dedicated Backend)

Because SQLite in Vercel serverless functions uses ephemeral `/tmp` storage, long-term persistence across days requires an external database or dedicated container backend.

### 1. Deploy Backend (Docker / Render / Railway)
- Use the included `docker-compose.yml` or `backend/Dockerfile`.
- Example Render deployment:
  - Build Command: `pip install -r backend/requirements.txt`
  - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
  - Note your live API URL (e.g., `https://evhashguard-api.onrender.com`).

### 2. Deploy Frontend on Vercel
1. In Vercel, import `EVHashGuard`.
2. Set **Root Directory** to `frontend`.
3. Set **Framework Preset** to `Vite`.
4. In **Environment Variables**, add:
   - `VITE_API_URL` = `https://evhashguard-api.onrender.com`
5. Click **Deploy**.
6. The frontend's `frontend/vercel.json` ensures all client-side React routes work without 404 errors on refresh.

---

## Verification Checklist After Deployment

- [ ] Open `https://your-deployment.vercel.app` — verify SOC dashboard loads.
- [ ] Check `/api/health` — verify JSON response shows `{"status":"healthy"}`.
- [ ] Test the **Hash Lab** tab with sample strings (MD5, SHA-1, SHA-256, SHA3-256).
- [ ] Test the **MD5 Collision** tab — verify Marc Stevens differential collision pair loads.
- [ ] Test **Attack Simulator** — verify all 8 attack scenarios execute properly.
