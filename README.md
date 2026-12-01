# Hafiz Rubber Parts — Website

Precision Industrial homepage. Design and content structure derived from
`HELEN RUBBER WORKS PRODUCT PORTFOLIO.pdf`, rebranded to **Hafiz Rubber Parts**.

> ⚠️ This is a working draft. The name, logo and colour system are Hafiz Rubber Parts.
> Several blocks are still Helen Rubber Works' data and **must be replaced before publishing**
> — see "Before launch".

## Preview

Open `index.html` in a browser. No build step, no dependencies.

## What is already Hafiz Rubber Parts

- Company name in every heading, title, footer and schema block
- Logo: hexagon + seal-ring mark with a red core (`assets/img/logo-mark.svg`)
- Favicon (`assets/img/favicon.svg`)
- Wordmark: HAFIZ / RUBBER PARTS
- Domain and email placeholders: `hafizrubberparts.com`, `info@hafizrubberparts.com`

## What is still placeholder

| Item | Current value | Needs |
|---|---|---|
| Phone / WhatsApp | `+92 300 0000000` | your real number (drives the WhatsApp links + Size Finder) |
| Email | `info@hafizrubberparts.com` | real inbox |
| Address | `Lahore, Pakistan` | street address / factory location |
| Client logos | **section disabled** (see note below) | your own client list + permission per logo |
| Product photos | 71 images from the reference PDF | your own product shots |
| Product specs & counts | 42 lines from the reference PDF | confirm against your actual range |
| Certifications | EU 10/2011, FDA, CCCF | confirm you hold / supply these |

### Client logo wall is switched off on purpose

The block is kept in `index.html` inside an HTML comment (`CLIENTS (ON HOLD)`).
The logos in `assets/img/brands/` belong to **Helen Rubber Works'** customers.
Showing Dalda, Packages, Lucky Cement etc. as Hafiz Rubber Parts clients would be a
false advertising claim, so the section, its nav links and its footer link were removed.

To restore: supply your own logo files + written permission, then uncomment the block,
rename the eyebrow back to `07`, renumber "Get a quote" to `08`, and re-add the menu links.

## Structure

```
index.html                  Homepage (all sections)
robots.txt                  Crawler rules (deploy to domain root)
sitemap.xml                 Sitemap (deploy to domain root)
assets/
  css/style.css             Design system + layout
  js/main.js                Nav, scroll reveal, product filter, size finder
  img/
    logo-mark.svg           Hexagon seal mark
    favicon.svg             Favicon
    products/               71 photos from the reference PDF
    brands/                 17 client logos from the reference PDF
```

## Sections

1. Hero — positioning + four proof stats
2. Source strip — LYO, SBT, Chenming, SAC, YNF, in-house
3. Categories — 6 families / 42 product lines
4. Featured products — 8 cards with live filtering
5. Capabilities — custom moulding, in-house manufacturing, sourcing, spec matching
6. Size finder — ID × OD × thickness → pre-filled WhatsApp enquiry
7. Food & pharma — EU 10/2011, FDA, antistatic
8. Industries — 8 sectors
9. CTA + footer + floating WhatsApp

## Design tokens

Graphite `#0B0F12` · Steel `#18222A` · Signal red `#C8102E` · Bone `#F3F1EB`
Type: Archivo (display) + Inter (body), loaded from Google Fonts.

## Before launch

- [ ] Replace all contact details (phone, WhatsApp, email, address)
- [ ] Replace or remove the client logo wall
- [ ] Swap in your own product photography
- [ ] Verify the 42 product-line counts and every size range
- [ ] Confirm the certifications shown
- [ ] Point `robots.txt` / `sitemap.xml` at the live domain
- [ ] Compress images to WebP and add `srcset`

## Verified

- Lighthouse: Accessibility 100, Best Practices 100, SEO 83 (only `robots.txt`, a `file://` artifact)
- No console errors
- Filter and size-finder enquiry tested end to end
- No horizontal overflow at desktop or 390 px mobile

## Next phases

1. Product detail pages for all 42 lines (spec table, size range, applications)
2. Real size-matching database + RFQ basket
3. CMS so products can be edited without touching code
4. Industry landing pages for SEO (`oil seal 25x40x7 Lahore`, `food grade hose Pakistan`)
