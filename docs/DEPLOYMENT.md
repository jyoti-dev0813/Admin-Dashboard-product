# Deployment

Nexora Admin is a static Vite application.

```bash
npm install
npm run build
```

Upload the `dist` folder to a static host such as Netlify, Vercel, Cloudflare Pages, or any object storage + CDN.

## SPA fallback

Configure the host to serve `index.html` for unknown paths so React Router can handle `/dashboard`, `/users`, and other client routes.

## Environment

No API keys are required. The template uses local mock data only.
