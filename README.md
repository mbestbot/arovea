# Arovea Media Works — Website

A Next.js site for Arovea Media Works, built from the client discovery
questionnaire in `_docs/`. Premium, cinematic, minimal aesthetic with a
full-screen hero, services, portfolio, clients, contact, and blog pages.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before launch — things that need real content

Nothing below blocks the site from running; it's all placeholder content
that should be swapped before it goes live.

1. **Business details** — `src/lib/site-config.ts` at the top of the file:
   phone number, WhatsApp number, email. These are currently placeholders
   (`+91 00000 00000` / `910000000000`) because the questionnaire didn't
   capture them.
2. **Brand colours / fonts** — the questionnaire says the agency has brand
   colours and a logo, but no values or files were attached. The site
   currently uses a warm charcoal + gold palette (`src/app/globals.css`,
   `:root` variables) with Fraunces (display) + Inter (body). Update the
   CSS variables and swap the `next/font` imports in `src/app/layout.tsx`
   to match the real brand.
3. **Logo** — replace the text wordmark in `src/components/Logo.tsx` with
   the real logo file once supplied.
4. **Hero video** — the questionnaire asked for a full-screen video hero.
   The hero section (`src/app/page.tsx`) currently uses a gradient
   placeholder. Drop a video file in `public/` and swap the background
   `div` for a `<video autoPlay muted loop playsInline>`.
5. **Portfolio & photography** — all portfolio tiles
   (`src/lib/site-config.ts` → `portfolioItems`) use generated colour
   gradients as stand-ins. Replace `PortfolioTile` in
   `src/components/PortfolioTile.tsx` with real images/video once
   supplied, and update `portfolioItems` with real project titles/clients.
6. **Testimonials & client logos** — `testimonials` and `clientLogos` in
   `site-config.ts` are placeholders. Swap in real quotes and logo images.
7. **Contact form delivery** — the form currently sends enquiries via a
   pre-filled WhatsApp link (`wa.me`) and a `mailto:` fallback, since no
   email/CRM integration was specified. If email delivery should happen
   automatically without the visitor's mail client opening, wire the form
   up to an email API (e.g. Resend) via a Next.js Route Handler.

## Structure

- `src/lib/site-config.ts` — single source of truth for business info,
  services, portfolio items, testimonials, and client logos.
- `src/components/` — shared UI (Navbar, Footer, WhatsApp button, cards).
- `src/app/*/page.tsx` — one folder per route: Home, About, Services,
  Portfolio, Clients, Contact, Blog.

## Deploy

Any Next.js host works (Vercel is the simplest): `npm run build` then
`npm start`, or connect the repo to Vercel for automatic deploys.
