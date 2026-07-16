# Youthin Production — Website

A premium, cinematic Next.js website for **Youthin Production**, a photography & videography
agency. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Design concept

The visual identity is extracted from the agency logo: a cobalt-to-cyan arrow and a
coral-to-amber arrow forming a looping motion mark. That palette drives every gradient on the
site (`cobalt`, `coral`, `amber` in `tailwind.config.ts`), paired with a near-black cinematic
background (`ink-950`) and a warm off-white light mode (`paper`).

The site's signature motif is a **film-editing timeline**: section dividers are drawn as a
timecode ruler (`TimelineDivider`), the hero uses a scrubber/playhead instead of a generic
scroll cue, and portfolio/service items are labelled with timecodes (`00:00:04:00`) instead of
plain numbers — a nod to the studio's post-production craft.

Typography: **Bricolage Grotesque** (display/headlines), **Inter** (body), **JetBrains Mono**
(labels, timecodes, uppercase eyebrows) — loaded via `next/font/google`.

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom design tokens)
- Framer Motion (page/scroll animations)
- Lucide React (icons)
- No external UI kit — every component is hand-built and reusable

## Project structure

```
src/
  app/
    layout.tsx              Root layout: fonts, theme, navbar, footer, floating widgets
    page.tsx                 Home
    about/page.tsx
    services/page.tsx
    portfolio/page.tsx
    videos/page.tsx
    gallery/page.tsx
    testimonials/page.tsx
    contact/page.tsx
    privacy-policy/page.tsx
    not-found.tsx             Custom 404
    sitemap.ts / robots.ts    SEO
    globals.css
  components/
    layout/                  Navbar, Footer, LoadingScreen, ScrollProgress, BackToTop, FloatingContact
    home/                    Hero, Stats, ServicesPreview, PortfolioPreview, TestimonialsSlider, CTA...
    sections/                Portfolio gallery, photo grid, video grid, contact form (page-specific, client components)
    ui/                      Reveal, SectionHeading, PageHero, TimelineDivider, Counter, StarRating, Lightbox
    providers/                theme-provider.tsx (light/dark mode, no external dependency)
  lib/
    data.ts                  All content: services, portfolio items, videos, testimonials, team, stats
    utils.ts                 cn() classnames helper, formatTimecode()
public/
  logo.png                   The provided agency logo (used across navbar, footer, hero, favicon)
  videos/                    Drop real .mp4 files here (see public/videos/README.md)
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm run start
```

## Before going live — replace placeholders

1. **WhatsApp number** — `src/components/layout/floating-contact.tsx`, update `WHATSAPP_NUMBER`.
2. **Social links** — same file, plus `src/components/layout/footer.tsx` and
   `src/app/contact/page.tsx` (`socials` array). All currently point to
   `youthinproduction` placeholder handles.
3. **Email / phone / address** — `src/app/contact/page.tsx` and `src/components/layout/footer.tsx`.
4. **Google Maps embed** — `src/app/contact/page.tsx`, the `iframe src` currently points to a
   generic "Casablanca, Morocco" query; replace with your exact studio address.
5. **Images** — all photography currently uses royalty-free Unsplash URLs as placeholders
   (`src/lib/data.ts`). Swap `image`/`thumbnail` fields for your own shoot exports, ideally
   served from `/public` or an image CDN already listed in `next.config.js` `remotePatterns`.
6. **Videos** — add real `.mp4` files (or swap to a hosted embed) per
   `public/videos/README.md`.
7. **Domain** — update `metadataBase` in `src/app/layout.tsx` and the `base` URL in
   `src/app/sitemap.ts` / `src/app/robots.ts` to your real domain.
8. **Contact form / newsletter** — the contact form and footer newsletter form are wired to
   local component state only (no backend). Connect them to your form handler of choice
   (e.g. Formspree, Resend, a serverless API route) before launch.

## Features included

- Sticky animated navbar with active-route indicator and full-screen mobile menu
- Loading screen, scroll progress bar, back-to-top button
- Light/dark mode (persisted to `localStorage`, no flash-safe hydration)
- Floating multi-action contact button (WhatsApp, Instagram, Facebook, TikTok, Email) with
  glassmorphism styling, hover expansion, and tooltips — fixed bottom-right on every page
- Animated hero with looping background video, floating gradient orbs, and a scrubber/timeline
  signature element
- Services grid (10 services) with detail cards
- Masonry portfolio gallery with category filters + keyboard-navigable lightbox
- Standalone photo gallery grid
- Video grid with modal player popup
- Testimonial slider + full review grid, 5-star ratings
- Animated statistics counters
- Team section
- Contact page with form, studio info, socials, and embedded map
- Custom 404 page and Privacy Policy page
- SEO: per-page metadata, Open Graph tags, `sitemap.xml`, `robots.txt`
- Fully responsive, keyboard-accessible interactive elements, reduced-motion-friendly animations

## Deployment

The project is a standard Next.js app and deploys without modification to:

- **Vercel** — import the repo, framework preset auto-detects Next.js, no config needed.
- **Netlify** — use the official Next.js Runtime (`@netlify/plugin-nextjs`); add it in
  `netlify.toml` or via the Netlify UI when importing the repo.
- **Hostinger** (Node hosting) — run `npm run build` then `npm run start` behind your Node app
  process, or use their Next.js app preset if available.

No environment variables are required for the current feature set.
