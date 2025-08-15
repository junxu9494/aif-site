# Antalya Investment Fund — Website

This is a Next.js + Tailwind one‑page site for a private investment partnership. It avoids public performance/offer materials for 506(b) posture.

## Local dev
```bash
npm i
npm run dev
# open http://localhost:3000
```

## Build
```bash
npm run build
npm start
```

## Deploy (Vercel)
1. Push this folder to GitHub as a new repo (e.g., `aif-site`).
2. In Vercel, click **New Project**, import the repo, accept defaults, **Deploy**.
3. In Project → **Settings → Domains**, add both:
   - `antalyainvestmentfund.com` (apex)
   - `www.antalyainvestmentfund.com`
4. Vercel will show **DNS** instructions. In your Wix DNS:
   - `@` **A** → (use Vercel’s A record shown to you)
   - `www` **CNAME** → `cname.vercel-dns.com`
5. Wait for DNS to propagate. HTTPS cert is automatic once DNS resolves.
