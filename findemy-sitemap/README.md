# Findemy: Sitemaps and SEO demo (Next.js 16)

## Run it

```bash
npm install
npm run dev
```

Open:

- http://localhost:3000 - home
- http://localhost:3000/sitemap.xml - generated sitemap
- http://localhost:3000/robots.txt - generated robots file
- http://localhost:3000/courses/nextjs-16 - right-click, View Page Source, look for `<title>`, `og:` tags and `application/ld+json`

The site URL is set in `.env.local` (`NEXT_PUBLIC_SITE_URL`). Change it to your real domain before deploying.

## Where each SEO step lives

| Step | File |
| --- | --- |
| 1-2 Sitemap (static + courses) | `app/sitemap.ts` |
| 3 robots.txt | `app/robots.ts` |
| 4 Site-wide metadata | `app/layout.tsx` |
| 4 Per-course metadata | `app/courses/[id]/page.tsx` (`generateMetadata`) |
| 4 Hide a page from Google | `app/cart/page.tsx` |
| 5 JSON-LD structured data | `app/courses/[id]/page.tsx` |
| Course data | `lib/courses.ts` |
