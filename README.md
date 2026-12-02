This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Hosting

The live site runs on Railway (`next start`), behind the Cloudflare Worker `wlcreationx-proxy`. Every merge to `main` deploys automatically. See DNS.md for the DNS and proxy setup.


## Site rules and checks

The tests enforce the site's rules, so run them before every commit:

```bash
npm test             # price guard, banned claims, FAQ markup, links, sitemap, robots, guide template
npx tsc --noEmit
npm run lint
npm run build && npm run check:built   # checks the pages the build just wrote
```

CI (`.github/workflows/nextjs.yml`) runs the same checks. The rules behind them:

- **Prices.** Every rand amount on the site comes from `src/data/pricing.ts`, read through the catalogue helpers (`rand`, `randInline`, `priceItem` in `src/data/faqs/catalogue.ts`). Never type an amount, a total, a range or an average.
- **No new area pages and no templated city pages.** The domain had a Google manual action for thin city pages. The area pages are the ones in `src/data/areas`.
- **Dates.** Titles and copy say 2027, never 2026 (`-2026` slugs stay). A guide's dates come from its front matter, every other page's from `src/data/page-meta.ts`, never from the build time.
- **Claims.** No invented clients, reviews, awards, timelines, guarantees or statistics. No Review or AggregateRating markup. No legal or compliance advice. No other firms' names.
- **Files.** The only ownership sentence allowed is `STANDARD_INCLUSIONS` in `pricing.ts`, on price and service pages.
- **Coverage.** In person only at the Pretoria studio (Centurion and Pretoria East count); elsewhere remote; on-site elsewhere by arrangement; never a travel figure.
- **FAQs.** A FAQ's JSON-LD must come from the same list the page prints. Nothing is hidden.
- **New pages.** A new public page goes in `src/lib/site-routes.ts`, which feeds `sitemap.xml` and `llms.txt`. A new guide goes in a cluster in `src/data/guide-clusters.ts` and follows `docs/ARTICLE-TEMPLATE.md`.
