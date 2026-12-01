# Singh Gun House website

Official website for **Singh Gun House**, SCO 38-39, Sector 17-A, Chandigarh. Licensed arms and ammunition dealer since 1975.

Built by The Hawk Tech with **Next.js (App Router) + React + TypeScript**, exported as a static site.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static output in /out
```

## Project structure

```
app/
  layout.tsx        Fonts (self-hosted), SEO metadata, Store schema
  page.tsx          Homepage, sections in the approved order
  */page.tsx        Inner pages (see Pages below)
  globals.css       Design system: navy, brass, paper
  fonts/            Libre Caslon, Libre Franklin, EB Garamond, Noto Serif Gurmukhi (OFL)
components/
  Header.tsx        Utility bar, sticky header, mobile menu
  Footer.tsx        Compliance note, footer, mobile Call / WhatsApp / Directions bar
  EnquiryForm.tsx   Enquiry form that opens WhatsApp with a pre-filled message
  Logo.tsx          Nameplate logo (SVG)
  Storefront.tsx    Line drawing of the SCO 38-39 storefront (SVG)
  ui.tsx            Shared bits: Photo slot, SectionHead, TextLink
  page.tsx          Inner page parts: PageHero, Crumbs, CtaBand, LicenceNotice
  ProductCard.tsx   Product card used on home, Gunroom, category and product pages
  GuideFinder.tsx   "Which guide do I need?" three-question helper
  Legal.tsx         Layout for legal pages
  sections/         One component per homepage section
lib/
  site.ts           ALL content: contact details, categories, products, services, FAQs
public/assets/      Logo files
```

To change text, products, brands or contact details, edit `lib/site.ts` only.
To add a real photo, pass `src` to the `Photo` component (images go in `public/`).

## Pages

| Route | Page |
|---|---|
| `/` | Home (14 sections) |
| `/our-story/` | Our Story |
| `/the-gunroom/` | The Gunroom |
| `/the-gunroom/[category]/` | Category template (6 categories) |
| `/the-gunroom/product/[slug]/` | Product template (one per product) |
| `/services/` | Services + book a service |
| `/licence-help/` | Licence Help Centre + "Which guide do I need?" |
| `/licence-help/[guide]/` | Licence guide template (5 guides) |
| `/visit/` | Visit Us |
| `/compliance/`, `/privacy-policy/`, `/terms-of-use/` | Legal pages |

Categories, products and guides are generated from `lib/site.ts`: add an entry there and the page is created at build time.
Journal (phase 2) is not built yet.

Licence guides and legal pages are plain-language drafts. Have them reviewed before launch, and re-check the
licence guides whenever the Arms Rules change (update `guidesUpdated` in `lib/site.ts`).

## Homepage sections

1. Hero  2. Trust strip  3. Shop by Category  4. Featured in the Gunroom  5. Brands
6. Our Heritage  7. Services  8. Licence Help  9. How buying works  10. Letter from the family
11. Reviews  12. Visit the Store (enquiry form + map)  13. FAQ  14. Footer

## Compliance rules for content

- No online sales, no prices, no cart. Enquiry only (WhatsApp, call, visit).
- Every page repeats: in-person sales only, to valid licence holders, per the Arms Act 1959 and Arms Rules 2016.
- Licence help is guidance only; licences are issued solely by the licensing authority.
- Only real Google reviews. No "best" or "#1" claims. No aggressive imagery or wording.

## Content still needed from the client

Store photoshoot, archive photos, confirmed stock for featured products, brand logos,
approval of the family letter, WhatsApp number, confirmation of 1975.

## Deploy

- **GitHub Pages:** Settings → Pages → Source: *GitHub Actions*. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.
- **Hostinger / any static host:** run `npm run build` and upload the `out/` folder.
- **Vercel:** import the repo, no settings needed.

## SEO and performance

- **Images:** WebP only, responsive `srcset` (480/800/1200, hero up to 2560), SEO file names
  (e.g. `double-barrel-shotgun-12-bore-800.webp`), intrinsic `width`/`height` (no layout shift),
  lazy loading below the fold, hero preloaded with `fetchpriority="high"`.
  Build them with `python3 scripts/optimize-images.py <folder-with-originals>`; it also writes `lib/image-manifest.json`.
  Originals (camera and Canva files) stay out of the repo.
- **Fonts:** self-hosted WOFF2, subset to Latin (Gurmukhi block for the Punjabi name), Work Sans limited to 400–600.
  Only Bebas Neue and Work Sans are preloaded.
- **Logo:** outlined SVG files in `/public/assets`, served as cached images (not inlined).
- **Metadata:** per-page title and description, canonical URL on every page, Open Graph and Twitter cards
  (`/og-image.jpg`, 1200×630), `robots.txt`, `sitemap.xml` (all pages, categories, products, guides).
- **Structured data:** Store (LocalBusiness) with address, hours, phones; BreadcrumbList on inner pages; FAQPage on home.
  No Product/Offer schema: Google restricts rich results for weapons, and prices are not published.
- **Headers:** long cache for `/images`, security headers (nosniff, referrer policy, permissions policy) in `vercel.json`.
- Lighthouse (local, no compression): SEO 100, Accessibility 100, Best Practices 100, Desktop Performance 97.

After launch: verify the domain in Google Search Console, submit `https://www.singhgunhousechd.com/sitemap.xml`,
and connect the Google Business Profile website link to the homepage.
