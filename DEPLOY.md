# Deploy — BAAB Real Estate

## 1. Push the code to GitHub (repo does not exist yet)

1. On github.com, create a new **empty** repository named `baab-real-estate-nextjs`
   (account Shoaibzaak). Do not add a README, .gitignore or licence — leave it empty.
2. Push this folder's code to it (from a machine with git, or via the Muse
   GitHub connector snapshot push once the repo exists).
3. Upload `public/logo.jpg` via the GitHub web UI — the connector cannot push
   binary files.

## 2. Deploy free on Vercel

```bash
cd baab-real-estate-nextjs
npx vercel deploy --prod
```

The first deploy creates a new Vercel project. Accept the defaults. The live URL
will be `https://baab-real-estate-nextjs.vercel.app/` (or similar).

## 3. After deploy

- Check home, /projects, one listing page, /gt-road, /videos and /contact.
- Check the WhatsApp button opens wa.me/923344614710.
- No environment variables are needed. No analytics, no database, no email.
