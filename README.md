# RankScan site (TanStack Start, deployed on Vercel)

Ported off Base44: no Base44 runtime, badge scripts, auth or Cloudflare worker.

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push this folder to a GitHub repo and import it in Vercel (Framework preset: Other / auto-detected, no overrides needed), or run `npx vercel` in this folder.
2. Add the environment variables from `.env.example` (see below).
3. Deploy. The build uses Nitro, which emits the Vercel output automatically.

## Forms
The contact and newsletter forms (`src/lib/server-fns.js`) email you through [Resend](https://resend.com).
Set `RESEND_API_KEY` and `FORM_TO_EMAIL` in Vercel. Without them submissions are only written to the function logs.
For production, verify your domain in Resend and set `FORM_FROM_EMAIL`.

## Images
Photos are still hosted on Base44's media CDN (`media.base44.com`, see `src/content/images.js`).
Download them into `public/images/` and update that file before you delete your Base44 app.
