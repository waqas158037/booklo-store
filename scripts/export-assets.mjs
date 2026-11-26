/**
 * Renders brand assets (cover, social images, logo PNGs) from the SVG sources in /brand.
 *
 *   npm run assets
 *
 * Requires Playwright (with a Chromium browser) and sharp:
 *   npm i -D playwright && npx playwright install chromium
 * sharp ships with Next.js.
 */
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "brand", "exports");
const pub = path.join(root, "public", "images");
await mkdir(out, { recursive: true });
await mkdir(pub, { recursive: true });

const coverSvg = await readFile(path.join(root, "brand", "cover.svg"), "utf8");
const mark = await readFile(path.join(root, "brand", "booklo-icon.svg"), "utf8");
const lockup = (scale = 1) => `<div style="display:flex;align-items:center;gap:${28*scale}px">
  <div style="width:${190*scale}px">${mark.replace("<svg ", '<svg style="width:100%;height:auto" ')}</div>
  <div class="sans" style="display:flex;flex-direction:column;align-items:center;line-height:1">
    <div style="font-size:${120*scale}px;font-weight:800;letter-spacing:-0.03em"><span style="color:#f3eadb">Book</span><span style="color:#ff7a1a">lo</span></div>
    <div style="font-size:${30*scale}px;font-weight:600;letter-spacing:.55em;padding-left:.55em;color:rgba(243,234,219,.7);margin-top:${8*scale}px">STORE</div>
  </div></div>`;

const fonts = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,400&family=Inter:wght@400;500;600;800&display=block" rel="stylesheet">`;

const page = (body, w, h) => `<!doctype html><html><head><meta charset="utf-8">${fonts}
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;overflow:hidden;background:#1c1a17}
.serif{font-family:'Playfair Display',Georgia,serif}.sans{font-family:Inter,system-ui,sans-serif}
svg{display:block}</style></head><body>${body}</body></html>`;

const coverImg = (w) => `<div style="width:${w}px;aspect-ratio:2/3;box-shadow:0 40px 80px rgba(0,0,0,.55),0 8px 20px rgba(0,0,0,.4);border-radius:4px;overflow:hidden">${coverSvg.replace("<svg ", `<svg style="width:100%;height:100%" `)}</div>`;

const jobs = [
  { name: "cover-1600x2400", w: 1600, h: 2400, body: coverSvg },
  {
    name: "og-image",
    w: 1200,
    h: 630,
    body: `<div style="width:1200px;height:630px;display:flex;align-items:center;gap:72px;padding:0 90px;background:radial-gradient(ellipse at 75% 60%,#3a2b20 0%,#1c1a17 60%)">
      <div style="flex:1;color:#f3eadb">
        <div class="sans" style="font-size:16px;letter-spacing:.28em;color:#c9a66b;text-transform:uppercase;margin-bottom:26px">A story of youth, sacrifice &amp; responsibility</div>
        <div class="serif" style="font-size:72px;font-weight:600;letter-spacing:.06em;line-height:1.02">THE LIFE<br>LEFT BEHIND</div>
        <div class="serif" style="font-style:italic;font-size:26px;line-height:1.45;margin-top:28px;color:#e6d9c4">Some dreams are not abandoned.<br>They are sacrificed for the people we love.</div>
        <div class="sans" style="margin-top:34px;font-size:20px;font-weight:600;color:#f3eadb">Ebook · PKR 999 · <span style="color:#ff7a1a">Booklo Store</span></div>
      </div>
      ${coverImg(330)}
    </div>`,
  },
  {
    name: "instagram-post-1080x1350",
    w: 1080,
    h: 1350,
    body: `<div style="width:1080px;height:1350px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:56px;background:radial-gradient(ellipse at 50% 45%,#3a2b20 0%,#1c1a17 65%)">
      ${coverImg(620)}
      <div class="sans" style="color:#c9a66b;font-size:24px;letter-spacing:.3em;text-transform:uppercase">Ebook · English · Hindi · Urdu</div>
    </div>`,
  },
  {
    name: "instagram-square-1080",
    w: 1080,
    h: 1080,
    body: `<div style="width:1080px;height:1080px;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 50%,#3a2b20 0%,#1c1a17 65%)">${coverImg(600)}</div>`,
  },
  {
    name: "story-reel-1080x1920",
    w: 1080,
    h: 1920,
    body: `<div style="width:1080px;height:1920px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:80px;background:radial-gradient(ellipse at 50% 45%,#3a2b20 0%,#1c1a17 65%)">
      ${coverImg(700)}
      <div class="serif" style="color:#efe3cf;font-style:italic;font-size:44px;text-align:center;line-height:1.4">Every chapter begins<br>with a memory.</div>
    </div>`,
  },
  {
    name: "instagram-profile-1080",
    w: 1080,
    h: 1080,
    body: `<div style="width:1080px;height:1080px;display:flex;align-items:center;justify-content:center;background:#1c1a17"><div style="width:640px">${mark.replace("<svg ", '<svg style="width:100%;height:auto" ')}</div></div>`,
  },
  {
    name: "booklo-logo-dark-1600x600",
    w: 1600,
    h: 600,
    body: `<div style="width:1600px;height:600px;display:flex;align-items:center;justify-content:center;background:#141210">${lockup(1.3)}</div>`,
  },
  {
    name: "logo-512",
    w: 512,
    h: 512,
    body: `<div style="width:512px;height:512px;display:flex;align-items:center;justify-content:center;background:#1c1a17;border-radius:112px"><div style="width:380px">${mark.replace("<svg ", '<svg style="width:100%;height:auto" ')}</div></div>`,
  },
];

const browser = await chromium.launch();
for (const job of jobs) {
  const p = await browser.newPage({ viewport: { width: job.w, height: job.h }, deviceScaleFactor: 1 });
  await p.setContent(page(job.body, job.w, job.h), { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const png = await p.screenshot({ type: "png" });
  await sharp(png).png({ compressionLevel: 9 }).toFile(path.join(out, `${job.name}.png`));
  await p.close();
  console.log("✓", job.name);
}
await browser.close();

// Website copies
const cover = path.join(out, "cover-1600x2400.png");
await sharp(cover).resize(1200, 1800).webp({ quality: 86 }).toFile(path.join(pub, "cover.webp"));
await sharp(cover).resize(1200, 1800).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(pub, "cover.jpg"));
await sharp(path.join(out, "og-image.png")).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(pub, "og-image.jpg"));
await sharp(path.join(out, "logo-512.png")).resize(180, 180).png().toFile(path.join(root, "src", "app", "apple-icon.png"));
await sharp(path.join(out, "logo-512.png")).toFile(path.join(pub, "booklo-logo.png"));
console.log("✓ public/images/cover.webp, cover.jpg, og-image.jpg, src/app/apple-icon.png");
