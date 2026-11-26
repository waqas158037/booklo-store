# Deployment — GitHub + Vercel

## 1. GitHub

```bash
cd the-life-left-behind
git init -b main            # skip if the folder already has .git
git add .
git commit -m "Initial website"
# Create an empty repo on github.com (Private recommended), then:
git remote add origin https://github.com/<you>/the-life-left-behind.git
git push -u origin main
```

Before pushing, confirm nothing private is staged:

```bash
git status --ignored        # private/ files and *.pdf/*.epub must appear under "Ignored"
```

## 2. Vercel

1. Sign in at vercel.com with GitHub.
2. **Add New → Project**, pick the repository, **Import**. Set the **Project Name** to `booklo-store` so the free URL is `booklo-store.vercel.app`.
3. Framework is detected as **Next.js**. Leave Build Command (`next build`) and Output as default.
4. **Environment Variables** (Production, and Preview if you like):
   - `NEXT_PUBLIC_SITE_URL` = `https://booklo-store.vercel.app` (no trailing slash; change it if you add a custom domain)
   - `NEXT_PUBLIC_INSTAGRAM_URL` = `https://www.instagram.com/yourhandle` (optional)
5. **Deploy.** Every push to `main` redeploys automatically; pull requests get preview URLs.

> `NEXT_PUBLIC_*` values are baked in at build time. After changing one, **Redeploy**.

## 3. Custom domain

1. Vercel → Project → **Settings → Domains → Add** `yourdomain.com` (and `www.yourdomain.com`).
2. At your registrar, add the DNS records Vercel shows (typically an `A` record for the apex and a `CNAME`
   for `www` pointing to Vercel). HTTPS is issued automatically.
3. Set `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy, so canonical URLs, sitemap and social
   previews use it.

## 4. After going live

- Open `https://yourdomain.com/robots.txt` and `/sitemap.xml` — both should show your domain.
- Paste the URL into the Facebook Sharing Debugger and a WhatsApp chat to check the preview image.
- Submit the sitemap in Google Search Console.
- Tap every Order button on a real phone and confirm WhatsApp opens with the right message.

## Local production check

```bash
npm run build && npm start
```
