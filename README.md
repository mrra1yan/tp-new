# TRADEPACT — static frontend prototype

Static Astro frontend for TRADEPACT authentication, onboarding and the first-quote demonstration.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) for the preview index.

## Notes

- Frontend only: no backend, database, real authentication, Stripe, email or SMS.
- Apple sign-in is controlled by `APPLE_SIGN_IN_ENABLED` in `src/data/config.ts`.
- Mobile previews live under `/mobile/...` so Astro can serve the supplied `/(auth)/...` identifiers.
- Prototype verification code: `123456`.
