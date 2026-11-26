# private/

This folder is for the **final ebook files** (PDF / EPUB) and any other private material.

Everything in this folder except this README is ignored by git (see `.gitignore`), and nothing here is
served by the website. Only files inside `public/` are publicly reachable, so never put the ebook there.

At launch, delivery is manual: after you verify a customer's payment screenshot on WhatsApp,
send them the file from this folder (or from your phone / cloud drive) directly on WhatsApp.

The draft English manuscript is in `private/manuscript/` (see its README).

Suggested layout for final files:

```
private/
  the-life-left-behind-en.pdf
  the-life-left-behind-en.epub
  the-life-left-behind-hi.pdf
  the-life-left-behind-ur.pdf
```

If you later automate delivery, store the files in private object storage (e.g. Vercel Blob with private
access, S3 or Cloudflare R2) and serve them through short-lived signed URLs from a server route that first
checks a verified order. Do not move them into `public/`.
