# AniCare upgrade: how to apply

1. Back up your project (git commit).
2. Copy the `src` folder and `next.config.mjs` and `.env.example` from this zip into your project (merge, overwrite when asked).
   - Do NOT overwrite your real `Banner.jpg` or `logo.jpg` (they are not in this zip).
   - If your old next.config.mjs had extra settings, merge them into the new one.
3. Delete the old empty folder `src/app/product` (/product now redirects to /animals).
4. Run `npm run dev` and open http://localhost:3000
5. Before deploying: set NEXT_PUBLIC_SITE_URL in Vercel, run `npm run build`.
