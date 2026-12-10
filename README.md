# ATRICK School Program — Next.js migration

## Routes
- `/` — Home
- `/about` — About
- `/classes` — Classes
- `/contact` — Contact and registration interest
- `/program` — Program and curriculum
- `/projects` — Student showcase

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

The original HTML page content is preserved in `lib/page-content.ts`. The existing navigation, EmailJS and Google Forms registration behaviour is retained in `public/js/main.js` and the original contact page markup. Test the registration flow before production deployment.

All migration work is on `feature/nextjs-migration`; `main` has not been changed.
