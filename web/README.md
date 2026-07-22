# Roof Guys

Luxury multi-page commercial roofing website for [Roof Guys](https://roofguys.com/).

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- Custom design system in `src/app/globals.css`

## Develop

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

- `/` — Home
- `/services` — Services index
- `/services/[slug]` — Dedicated service pages
- `/about` — About
- `/contact` — Contact (form UI only; no email backend yet)

## Notes

- Brand assets currently load from the existing GoDaddy image CDN used by the live site.
- Contact form is front-end only until a backend (Formspree, Resend, etc.) is connected.
