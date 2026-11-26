# Booklo Store — THE LIFE LEFT BEHIND

Live URL: **https://booklo-store.vercel.app**

Booklo Store's premium one-page website for the ebook **THE LIFE LEFT BEHIND**, with a manual WhatsApp ordering flow
(EasyPaisa / JazzCash / SadaPay), English / Hindi / Urdu (RTL) interface, and a dedicated `/thank-you`
order-instructions page.

> *Some dreams are not abandoned. They are sacrificed for the people we love.*

Built with **Next.js 16 (App Router), React 19 · TypeScript · Tailwind CSS 4 · Framer Motion**. Fully static,
ready for **Vercel**.

---

## How ordering works (no payment gateway)

```
Visitor → reads the story → chooses an edition → taps "ORDER THE EBOOK — PKR 999"
   → WhatsApp opens with a pre-filled message, and the site moves to /thank-you
   → seller replies with / confirms payment details
   → customer pays PKR 999 via EasyPaisa, JazzCash or SadaPay
   → customer sends the payment screenshot on WhatsApp
   → seller verifies the payment manually
   → seller sends the ebook file on WhatsApp
```

Nothing is automated, and the site never claims otherwise. There is no checkout API, no payment API and no
download URL. `/thank-you` is an instruction page; it does not confirm payments (and is `noindex`).

Pre-filled messages (URL-encoded automatically by `src/lib/whatsapp.ts`):

| Where | Message |
| --- | --- |
| Order (per edition) | `Hello Muhammad Waqas, I would like to order The Life Left Behind ebook in English for PKR 999.` (Hindi / Urdu likewise) |
| /thank-you primary CTA | `Hello, I have completed the payment for The Life Left Behind ebook (English edition). I am sending my payment screenshot for verification.` |
| Need help? | `Hello, I need help with my order for The Life Left Behind ebook.` |

The order button follows the language the visitor has selected, so an Urdu visitor gets the Urdu-edition
message by default.

---

## Quick start

Requirements: **Node.js 20.9+** (22 LTS recommended).

```bash
npm install
cp .env.example .env.local      # then edit values
npm run dev                     # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript only |
| `npm run assets` | Re-render cover / social images / logo PNGs from `brand/*.svg` (needs Playwright — see below) |

---

## Where to change things

Everything editable lives in one place — nothing is hard-coded inside components.

| What | File |
| --- | --- |
| Store name (Booklo Store), site URL, SEO title/description/keywords, nav, legal links | `src/config/site.ts` |
| Book title, **price**, editions, cover image | `src/config/book.ts` |
| **WhatsApp number**, seller name, **wallets** (EasyPaisa / JazzCash / SadaPay), **Instagram URL** | `src/config/contact.ts` |
| WhatsApp message wording | `src/lib/whatsapp.ts` |
| All page copy — English / Hindi / Urdu | `src/content/i18n/en.ts`, `hi.ts`, `ur.ts` |
| Chapter titles & previews | `chapters.items` in each language file |
| Reader reflections (testimonials) | `src/content/reflections.ts` — **real, permitted quotes only** |
| Privacy / Terms / Refund text | `src/content/legal.ts` |
| Colours & fonts | `src/app/globals.css` (`@theme`) and `src/app/layout.tsx` |
| Hero image (3D book mockup) | `public/images/hero-book.webp` (path in `src/config/book.ts` → `heroImage`) |
| Cover / logo artwork | `brand/cover.svg`, `brand/booklo-icon.svg`, `src/components/brand/Logo.tsx`, `src/app/icon.svg` (original: `brand/booklo-logo-original.png`) |

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | recommended | Canonical URL, Open Graph, sitemap, robots. No trailing slash. Defaults to `https://booklo-store.vercel.app`. |
| `NEXT_PUBLIC_INSTAGRAM_URL` | optional | Overrides the Instagram URL in `contact.ts`. Until set, the site shows "Instagram link coming soon" instead of a broken link. |

No secrets are needed — there is no payment gateway.

---

## Languages (EN | HI | UR)

- Architecture: `src/content/i18n/` holds one dictionary per language, all typed against the English shape,
  so a missing key is a build error. `src/i18n/LanguageProvider.tsx` stores the choice in `localStorage`,
  supports `?lang=hi` / `?lang=ur` links (handy for Instagram bio links), and sets `<html lang>` and `dir`.
- **Urdu** switches the whole layout to **right-to-left** and uses *Noto Nastaliq Urdu*.
- **Hindi** uses *Noto Serif / Sans Devanagari*.
- Script fonts are loaded with `preload: false`, so English visitors never download them.
- The brand title **THE LIFE LEFT BEHIND** stays in English in every language.
- Hindi and Urdu copy was written as natural prose, not machine-translated, but **must be reviewed by a
  native editor before launch** — see `docs/TRANSLATION.md`.

To add a language: copy `en.ts`, translate, register it in `src/content/i18n/index.ts`, and (for an edition)
add it to `book.editions` in `src/config/book.ts`.

---

## Ebook files & delivery

- **Never put the ebook in `public/`** — anything there is downloadable by anyone.
- Keep final PDF/EPUB files in `private/` (git-ignored except its README). `*.pdf`, `*.epub`, `*.mobi`,
  `*.azw3` are also ignored globally.
- The draft English manuscript (18 chapters, ~22,900 words) is in `private/manuscript/`. It is deliberately
  **not committed**, so it never ends up in a public repository. Back it up somewhere private.
- At launch the owner sends the file manually on WhatsApp after verifying the payment screenshot.

**Future automated delivery** (not built): store files in private object storage (Vercel Blob private,
S3, R2), add an `orders` table, and serve short-lived signed URLs from a route handler only for verified
orders. The config/content split means a payment gateway, order DB, discount codes, email delivery,
multiple books or an author page can be added without touching the existing sections.

---

## Project structure

```
src/
  app/                    routes: / , /thank-you, /privacy-policy, /terms, /refund-policy
                          + robots.ts, sitemap.ts, manifest.ts, icon.svg, apple-icon.png
  components/
    brand/                Logo (SVG), BookCover
    layout/               Navbar, LanguageSwitcher, Footer, FloatingWhatsApp, SkipLink
    sections/             Hero, Prologue, Story, ForYou, Chapters, Editions, TrustBar,
                          HowItWorks, Reflections, Faq, Instagram, Closing, ThankYou
    ui/                   OrderButton, PaymentDetails, Reveal, SectionHeading, icons, Motion
    seo/                  StructuredData (JSON-LD Book + editions + offers)
    legal/                LegalPage
  config/                 site.ts, book.ts, contact.ts
  content/                i18n/{en,hi,ur}.ts, legal.ts, reflections.ts
  i18n/                   LanguageProvider
  lib/                    whatsapp.ts
brand/                    cover.svg, logo.svg (sources) + exports/ (PNG for Instagram, OG, profile)
docs/                     DEPLOYMENT, BRAND, CONTENT-STRATEGY, TRANSLATION, SETUP-CHECKLIST
private/                  git-ignored: final ebook files + manuscript
scripts/export-assets.mjs renders brand assets
```

---

## Deploy

Full steps in **`docs/DEPLOYMENT.md`**. Short version:

1. Push this folder to a GitHub repository (private recommended).
2. In Vercel: **Add New → Project → Import** the repo. Framework preset: Next.js (auto). No build settings to change.
3. Add `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_INSTAGRAM_URL`) under **Settings → Environment Variables**.
4. Deploy, then add your domain under **Settings → Domains** and redeploy.

---

## Quality notes

- Static pages, one hero image with `priority`, AVIF/WebP via `next/image`, self-hosted fonts via `next/font`.
- Framer Motion is loaded through `LazyMotion` (DOM features only). All motion respects `prefers-reduced-motion`.
- Semantic landmarks, skip link, visible focus rings, keyboard-operable menu (Escape closes), `aria-expanded`
  on disclosures, `aria-pressed` on the language switcher, alt text on the cover, AA colour contrast.
- Honest by design: no fake reviews, ratings, stats, order IDs, payment success or automated delivery.

## Regenerating brand assets

```bash
npm i -D playwright && npx playwright install chromium
npm run assets
```
Writes `brand/exports/*.png`, `public/images/cover.webp|jpg`, `public/images/og-image.jpg` and `src/app/apple-icon.png`.
