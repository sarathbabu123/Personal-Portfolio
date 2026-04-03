# Portfolio — Run & Deploy Guide

## Local Development

### Prerequisites
- **Node.js 18+** installed ([Download](https://nodejs.org/))
- Verify: `node -v` and `npm -v`

### Quick Start (Both Frontend + Backend)

This runs the Vite dev server (port 5173) and Express API server (port 3001) together.

```bash
cd portfolio

# 1. Install root dependencies (only "concurrently")
npm install

# 2. Install client & server dependencies
cd client && npm install && cd ..
cd server && npm install && cd ..

# 3. Set up environment variables
cp .env.example .env

# 4. Start both servers
npm run dev
```

Visit **http://localhost:5173** in your browser. Frontend API calls to `/api` are proxied to `http://localhost:3001` automatically.

### Test Locally

**Frontend only** (UI testing, no contact form backend needed):

```bash
cd portfolio/client
npm install
npm run dev
```

Then open http://localhost:5173

**Backend only** (test API endpoints):

```bash
cd portfolio/server
npm install
cp ../.env.example .env  # or create your own
npm run dev
```

Then test:
```bash
curl http://localhost:3001/api          # API root
curl http://localhost:3001/api/health   # Health check
```

**Verify the built production output** locally:

```bash
# 1. Build the frontend
cd portfolio/client
npm run build
# Output → client/dist/

# 2. Serve the full app (backend serves the static build)
cd ..
# Make sure .env has: ALLOWED_ORIGINS=http://localhost:3001
npm start
```

Then open **http://localhost:3001** — this is exactly how it will run in production.

---

## Deploying for Free

This project has a **frontend** (static React app) and a **backend** (Express API for the contact form). You have two options:

---

### Option A: GitHub Pages (Frontend Only, Free)

**Best if:** You don't need the contact form to work (or can make it use a 3rd-party service like Formspree/Web3Forms).

#### Steps

**1. Build the frontend**

```bash
cd portfolio/client
npm install
npm run build
```

**2. Push your code to GitHub**

```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

**3. Deploy with GitHub Pages**

You have two approaches:

**Approach A — Using `gh-pages` package:**

```bash
cd portfolio/client
npm install --save-dev gh-pages

# Add these scripts to client/package.json:
# "predeploy": "npm run build"
# "deploy": "gh-pages -d dist"

# Then deploy:
npm run deploy
```

**Approach B — GitHub Actions (recommended, automatic):**

Create `.github/workflows/deploy.yml` in your repo:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: cd client && npm ci
      - run: cd client && npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: client/dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Then go to your GitHub repo → **Settings → Pages** and set source to **GitHub Actions**.

**4. Configure Vite base path** (if using a repo-named URL)

If your URL is `yourusername.github.io/portfolio`, update `client/vite.config.ts`:

```ts
export default defineConfig({
  base: '/portfolio/',
  // ...rest
})
```

Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

> **Contact form note:** Since GitHub Pages has no backend, replace the contact form API call in your frontend with a service like [Web3Forms](https://web3forms.com/) (free, no signup) or [Formspree](https://formspree.io/) (free tier available).

---

### Option B: Render.com (Full Stack, Free)

**Best if:** You want the contact form and full app working. Renders both frontend + backend.

#### Steps

**1. Push your code to GitHub** (same as Option A step 2)

**2. Create a `render.yaml` at the repo root** (`portfolio/render.yaml`):

```yaml
services:
  - type: web
    name: portfolio
    env: node
    buildCommand: |
      cd client && npm ci && npm run build
      cd ../server && npm ci
      cd ..
    startCommand: cd server && npx tsx src/index.ts
    envVars:
      - key: NODE_ENV
        value: production
      - key: PORT
        value: 10000
      - key: ALLOWED_ORIGINS
        value: https://your-app-name.onrender.com
```

**3. Deploy on Render**

1. Go to [render.com](https://render.com), sign up (free)
2. Click **New → Blueprint**
3. Connect your GitHub repo
4. Render reads `render.yaml` and deploys automatically

**OR manually:**

1. **New → Web Service**
2. Connect your repo
3. Build command: `cd client && npm ci && npm run build && cd ../server && npm ci`
4. Start command: `cd server && npx tsx src/index.ts`
5. Set environment variables (from `.env`)
6. Deploy

Your site will be live at: `https://your-app-name.onrender.com`

The free tier spins down after 15 min of inactivity (wakes up in ~30s on next visit).

---

### Option C: Vercel + Serverless (Frontend + API Routes)

**Best if:** You want the best free tier with custom serverless functions for the contact form.

This requires moving the Express contact route into Vercel's API functions. Quick outline:

1. Push code to GitHub
2. Connect repo at [vercel.com](https://vercel.com)
3. Set build output to `client/dist`
4. Move `server/src/routes/contact.ts` → `api/contact.ts` (Vercel serverless format)
5. Add `vercel.json` config

---

## Summary

| Platform | Cost | Backend? | Contact Form? | Best For |
|---|---|---|---|---|
| GitHub Pages | Free | No | Need 3rd-party service | Static showcase |
| Render.com | Free | Yes | Works | Full app, easiest setup |
| Vercel | Free | Yes (serverless) | Works (needs refactor) | Best DX |

**Recommendation:** If you just want a link to share your portfolio quickly → **GitHub Pages**. If you want the contact form working with zero code changes → **Render.com**.
