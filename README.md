# Hafiz Rubber Parts — Website

Light "workshop paper" homepage. Content structure derived from
`HELEN RUBBER WORKS PRODUCT PORTFOLIO.pdf`, rebranded to **Hafiz Rubber Parts**,
with the owner's own factory photographs in the hero and gallery.

> ⚠️ This is a working draft. The name, logo and colour system are Hafiz Rubber Parts.
> Some blocks still carry data from the reference PDF — see "Before launch".

## Preview

Open `index.html` in a browser. No build step, no dependencies.

## What is already Hafiz Rubber Parts

- Company name in every heading, title, footer and schema block
- Logo: hexagon + seal-ring mark with a red core (`assets/img/logo-mark.svg`)
- Favicon (`assets/img/favicon.svg`)
- Wordmark: HAFIZ / RUBBER PARTS
- Phone / WhatsApp: `+92 323 4170486`
- Hero photo + 6-photo "From the floor" gallery: real workshop shots

## What is still placeholder

| Item | Current value | Needs |
|---|---|---|
| Email | `info@hafizrubberparts.com` | real inbox |
| Address | `Lahore, Pakistan` | street address / factory location |
| Client logos | **section disabled** (see note below) | your own client list + permission per logo |
| Remaining product photos | 71 images from the reference PDF | more of your own shots |
| Product specs & counts | 42 lines from the reference PDF | confirm against your actual range |
| Certifications | EU 10/2011, FDA, CCCF | confirm you hold / supply these |

### Client logo wall is switched off on purpose

The block is kept in `index.html` inside an HTML comment (`CLIENTS (ON HOLD)`).
The logos in `assets/img/brands/` belong to **Helen Rubber Works'** customers.
Showing Dalda, Packages, Lucky Cement etc. as Hafiz Rubber Parts clients would be a
false advertising claim, so the section, its nav links and its footer link were removed.

To restore: supply your own logo files + written permission, then uncomment the block,
renumber the sections after it, and re-add the menu links.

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
    own/                    Your photos (hero + gallery), cropped and resized
    products/               71 photos from the reference PDF
    brands/                 Client logos from the reference PDF (not shown)
```

## Sections

1. Hero — positioning + four proof stats
2. Source strip — LYO, SBT, Chenming, SAC, YNF, in-house
3. Categories — 6 families / 42 product lines
4. Featured products — 8 cards with live filtering
5. **From the floor** — 6 real workshop photos (`#workshop`)
6. Capabilities — custom moulding, in-house manufacturing, sourcing, spec matching
7. Size finder — ID × OD × thickness → pre-filled WhatsApp enquiry
8. Food & pharma — EU 10/2011, FDA, antistatic
9. Industries — 8 sectors
10. CTA + footer + floating WhatsApp

## Design tokens

Paper `#FBFAF7` · Bone band `#F4F1EA` · Ink `#0E1418` · Signal red `#C8102E`
Type: Archivo (display) + Inter (body), loaded from Google Fonts.

Every section alternates paper / bone; the only dark surfaces left are small accents
(filter pills, product badges, the logo mark).

## Before launch

- [ ] Replace email and address
- [ ] Add your client logos (see note above)
- [ ] Verify the 42 product-line counts and every size range
- [ ] Confirm the certifications shown
- [ ] Point `robots.txt` / `sitemap.xml` at the live domain
- [ ] Compress all photos to WebP and add `srcset`
- [ ] Re-shoot the remaining PDF product photos at higher resolution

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
