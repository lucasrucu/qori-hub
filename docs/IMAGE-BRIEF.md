# qori.land image brief

Work order for the images on qori.land. The layout is final; only the images
change. Repository `lucasrucu/qori-hub`, folder `AI Playground/qori-hub`.
Amaru task 1321.

## What the site shows now

- Products (home page, in this order): Tupu as the wide featured card, then
  Wasi, Kallpa and Rapid PDF in a row of three.
- Case studies: Industrial commissioning automation, RCCPlus, Amaru.
- Financial Dashboard, Career Agent, Snip, Otto, Quorum and the commissioning
  sub-cases live on `/projects` only.
- The Qori symbol is gone for now: the nav and every page header show the word
  "Qori" in type. The favicon (`app/icon.svg`) and the share image
  (`app/opengraph-image.tsx`) still draw the old Q, a ring with a tail that
  reads as a search icon. Lucas does not like it.

## Rules for every image

1. Show the real product. Every screen is a real screenshot of the running
   app, never a drawn or invented interface.
2. Demo data only. No real client, athlete, agent, property, address, phone
   number, email or amount. Tupu and Wasi have real people in them: use a demo
   account or demo records, and check every visible name before export.
3. The screen is the subject. The app screenshot fills at least 70% of the
   frame and its text is readable at 600 px wide. No floating laptops, no
   phones at an angle, no tiny device in the middle of a dark field. A plain
   window frame (title bar, rounded corners, soft shadow) is enough.
4. One backdrop per product, in its own colour, flat with at most a gentle
   gradient: Tupu `#17181B`, Wasi `#1C2533`, Kallpa `#0D3B3A`, Rapid PDF
   `#F1AE04`, Amaru `#2A1F1A`.
5. Size 1600 x 900 (16:9), WebP, under 180 KB. File name `card.webp` in
   `public/images/projects/<slug>/`.
6. No text added on top of the image. The card already carries the name and
   the copy.

## The images, in priority order

| # | Image | File | Screen to capture |
|---|---|---|---|
| 1 | Qori symbol | `app/icon.svg`, `app/apple-icon.png` (180 x 180) | see below |
| 2 | Tupu | `public/images/projects/tupu/card.webp` | Coach view at tupu.qori.land: the week plan for a group of demo athletes, one workout open with its check-in note. This is the featured card, shown at about 560 px wide on desktop. |
| 3 | Wasi | `public/images/projects/wasi/card.webp` | One demo property open: photos, price history and the interested contacts. |
| 4 | Kallpa | `public/images/projects/kallpa/card.webp` | The ride HUD strip over a playing film, mid-interval (the "240 W" screen in the current hero image is right; crop to it). |
| 5 | Rapid PDF | `public/images/projects/rapid-pdf/card.webp` | A large drawing open with two other PDFs as tabs and a highlight on the page. |
| 6 | Amaru | `public/images/projects/amaru/card.webp` | The week view with training sessions, as on the phone, shown upright and large. |

Optional, for `/projects`: Financial Dashboard (`finance`), Career Agent
(`career`) and Snip (`snip`) in the same treatment.

### The Qori symbol

Qori means gold in Quechua; Qori is the company brand and Wasi and Tupu are its
products. Wasi's mark is a stepped roof, Tupu's is four joined nodes, Rapid
PDF's is a page on an amber tile. The Qori symbol sits above them.

- Amber tile `#F1AE04`, glyph in dark brown `#251E18`, corner radius 24% of
  the tile, the same tile the product icons use.
- Simple geometry that holds at 16 px: no thin lines, no gradients, at most
  three shapes.
- Not a Q with a tail: anything that reads as a magnifying glass is out.
- Offer three directions side by side (for example a faceted gold nugget, an
  Andean stepped form, a sun disc reduced to geometry). Lucas picks one.
- Deliver as SVG code with a 512 x 512 viewBox, so it stays sharp.

## Putting the images in

1. Work on a branch of `lucasrucu/qori-hub`.
2. Save each file at the path above. For Tupu and Wasi, add to their entries
   in `lib/profile.ts`:
   `image: { src: "/images/projects/tupu/card.webp", alt: "<what the screen shows>" },`
3. For the symbol: replace `app/icon.svg`, add `app/apple-icon.png`, put the
   same glyph in `app/opengraph-image.tsx` (lines 39 to 41), and restore the
   tile in `components/QoriMark.tsx` where the comment marked `ponytail:` says.
4. Run `npm run dev`, open the home page and `/projects` at desktop and phone
   width, and check every card.
5. Push the branch, check its Vercel preview, then merge to `main`, which
   deploys qori.land.
