# Final setup checklist

Tick each item before (or right after) launch.

| # | Item | Where | Status |
| --- | --- | --- | --- |
| 1 | **Production domain** — `https://booklo-store.vercel.app` (name the Vercel project `booklo-store`); if you add a custom domain later, set `NEXT_PUBLIC_SITE_URL` and redeploy | Vercel | ☐ |
| 2 | **Instagram URL** — set `NEXT_PUBLIC_INSTAGRAM_URL` (or edit `src/config/contact.ts`, currently `INSTAGRAM_URL_HERE`) | Vercel / code | ☐ |
| 3 | **Final ebook PDF** — English (+ Hindi, Urdu when ready); store in `private/`, never `public/` | `private/` | ☐ |
| 4 | **Final ebook EPUB** — same rules; test on Android and iPhone readers | `private/` | ☐ |
| 5 | **Book cover final asset** — approve `brand/cover.svg` or replace `public/images/cover.webp` (1200×1800) and run `npm run assets` | `brand/`, `public/images/` | ☐ |
| 6 | **Logo final asset** — approve the Booklo SVG redraw (`brand/booklo-icon.svg`); use `brand/exports/instagram-profile-1080.png` or your original logo as the Instagram profile picture | `brand/` | ☐ |
| 7 | **WhatsApp number verification** — open `https://wa.me/923120690037` on a phone; confirm it reaches the right WhatsApp (Business) account; set a greeting/away message | Phone | ☐ |
| 8 | **Payment account verification** — send a small test payment to `+923120690037` from EasyPaisa, JazzCash **and** SadaPay; confirm each shows title **Muhammad Waqas** | Wallet apps | ☐ |
| 9 | **Privacy Policy** — review `src/content/legal.ts` → `privacy` | Code | ☐ |
| 10 | **Terms** — fill in the rights-holder name; review | Code | ☐ |
| 11 | **Refund Policy** — decide your policy and replace the bracketed note | Code | ☐ |
| 12 | **Vercel deployment** — import repo, add env vars, deploy, check `/robots.txt`, `/sitemap.xml`, link previews | Vercel | ☐ |
| 13 | **GitHub repository** — create a private repo, push, confirm `private/` and `*.pdf/*.epub` are ignored | GitHub | ☐ |
| 14 | Native-speaker review of Hindi and Urdu website copy (`docs/TRANSLATION.md`) | Editors | ☐ |
| 15 | Copy-edit the English manuscript and add the author / rights-holder name on the copyright page | `private/manuscript/` | ☐ |
| 16 | Test every Order button on a real phone (English, Hindi, Urdu) | Phone | ☐ |
| 17 | Prepare quick-reply templates in WhatsApp Business: payment details, "screenshot received", "verified — here is your ebook" | Phone | ☐ |
