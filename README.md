# OZO Bags website

The code behind [ozobags.com](https://ozobags.com): the OZO Bags manufacturer site, with a home page and a B2B catalogue page.

Built with Vite, React, TypeScript, Tailwind CSS and shadcn/ui. The project started in Lovable.

## Pages

- `/`: home page (hero, corporate gifting, manufacturing, products, clients, contact)
- `/catalogue/`: B2B catalogue, built from the photo folders in `catalogue/` (see `catalogue/README.md`)

Both pages are prerendered at build time, so the built HTML carries real text, titles and canonical tags.

## Work on it locally

```sh
npm ci
npm run dev
```

## How it gets to the live site

1. Push to `main`.
2. The **Build site** GitHub Action (`.github/workflows/build-site.yml`) builds the site and commits the result into `site/`. The hosting server can't build it itself, because it runs out of memory running Vite.
3. cPanel's deploy (`.cpanel.yml`) copies `site/` into `public_html`, leaving `.well-known`, `.htaccess` and `cgi-bin` on the server untouched.

Don't edit `site/` by hand: the next build replaces it.

## Other files

- `public/sitemap.xml` and `public/robots.txt`: update the sitemap when a new page is added.
- `public/google*.html` and `public/openai-business-profile-*.html`: site ownership checks for Google and ChatGPT. Keep them.
- The contact form sends through EmailJS (`src/components/Contact.tsx`).
