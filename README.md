# SupplStore v2 — Astro + Tailwind

Independent supplement research portal (main site) plus a reusable,
theme-coloured product sales landing-page template.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve the production build locally
```

Netlify picks up `netlify.toml` automatically (build `npm run build`, publish `dist`, Node 22).

## Project structure

```
src/
├── content/                  ← ALL editable content (Pages CMS-ready)
│   ├── products/*.md         ← one file = one sales landing page (/products/<file>/)
│   ├── guides/*.json         ← shorter buyer guides (migrated from the old products.js)
│   ├── pages/*.md            ← About, Privacy, Terms, Disclaimer, Methodology, Contact intro…
│   └── categories.json       ← category list
├── data/
│   ├── site.json             ← brand name, email, operator, disclosure + FDA text
│   ├── home.json             ← homepage hero, "How we evaluate" & FAQ copy
│   └── legal-links.json      ← links in the minimal landing-page footer
├── content.config.ts         ← schemas (field list for every content type)
├── layouts/                  ← Base (HTML shell), SiteLayout (header + footer)
├── components/
│   ├── site/                 ← Header, Footer, cards, page hero
│   ├── landing/              ← PricingTable, GuaranteeSeal, LegalFooter
│   ├── ProductArt.astro      ← real image OR generated bottle placeholder
│   └── Stars / Icon / Faq
└── pages/
    ├── index.astro           ← homepage
    ├── products/[slug].astro ← MASTER LANDING PAGE TEMPLATE
    ├── guides/[slug].astro   ← buyer guide template
    ├── category/[slug].astro ← category listing
    ├── [slug].astro          ← renders src/content/pages/*.md
    └── contact.astro         ← contact page with Netlify form
public/_redirects             ← 301s from the old .html URLs
```

## Adding a new product landing page

1. Copy `src/content/products/serenova-night.md` → `src/content/products/my-product.md`.
2. Change `title`, `themeColor` (any 6-digit hex), copy, ingredients, pricing and `affiliateUrl`.
3. Set `sample: false` (removes the "Demo content" tag).
4. Optional: add a bottle photo to `public/images/products/` and set `image: /images/products/my-product.png`.
   Without an image, an on-brand placeholder bottle is drawn automatically.
5. Build. The page appears at `/products/my-product/`, on the homepage grid (if `featured: true`), in its category page, and in search.

The theme colour is applied once (`--brand` on `<html>`) and drives the announcement bar,
buttons, checkmarks, accent borders, pricing highlight, guarantee seal and sticky mobile CTA.

### Landing page sections (in order)

Advertorial disclosure → announcement bar → minimal logo header → 2-column hero
(image | headline, Editor Score, bullets, price, CTA) → trust badges → "What is…" sales copy
(+ audit sidebar) → 3 highlights → ingredients → optional pricing table (`pricing.enabled`) →
money-back guarantee → FAQ → final CTA → minimal legal footer → sticky mobile CTA.

## Notes

- Affiliate links use `rel="sponsored nofollow noopener"` and carry `data-cta="hero|pricing-3|final|sticky…"`
  attributes for click tracking later.
- The Editor Score is SupplStore's own editorial rating. Don't relabel it as a customer review average.
- `src/content/pages/terms.md` has a `[GOVERNING JURISDICTION]` placeholder that needs your lawyer's input.
- Next steps: Pages CMS config (`.pages.yml`) and Netlify subdomain routing.
