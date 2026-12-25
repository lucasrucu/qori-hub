# qori.land image brief

Status: done. The images and the symbol are live. The README describes the
current site; the layout described below is the earlier one.

Work order for the images and the new symbol on qori.land. The layout and the
copy are final; only the images change. Repository `lucasrucu/qori-hub`,
folder `AI Playground/qori-hub`. Amaru task 1321.

## What the site shows now

- Products (home page, in this order): Tupu as the wide featured card, then
  Wasi, Kallpa and Rapid PDF in a row of three.
- Case studies: Industrial commissioning automation, RCCPlus, Amaru.
- `/projects` adds Financial Dashboard, Career Agent, NoE Toolkit, PIMS and
  RFCC Automation, Snip, Otto and Quorum.
- The Q symbol is retired (decision of 5 Dec 2026). The nav and page headers
  show the word "Qori" in type until the new symbol exists. The favicon
  (`app/icon.svg`) and the share image (`app/opengraph-image.tsx`) still draw
  the old Q and are replaced by this work.

## Rules for every image

1. Show the real product. A product that runs gets a real screenshot of its
   real screen. A drawing is used only where the real screen cannot be shown;
   the table below says which and why.
2. Demo data only. No real client, athlete, agent, property, address, phone
   number, email or amount. Check every visible name before export.
3. The screen is the subject. The screenshot fills at least 70% of the frame
   and its text is readable at 600 px wide. No floating laptops, no phones at
   an angle, no small device in the middle of a dark field. A plain window
   frame (title bar, rounded corners, soft shadow) is enough.
4. One flat backdrop per product, in its own colour: Tupu `#17181B`, Wasi
   `#1C2533`, Kallpa `#0D3B3A`, Rapid PDF `#F1AE04`, Amaru `#2A1F1A`,
   Financial Dashboard `#1E2A5A`, Career Agent `#3A2A10`, Snip `#251E18`.
5. 1600 x 900 (16:9), WebP, under 180 KB, named `card.webp` in
   `public/images/projects/<slug>/`.
6. No words added on top of the image. The card already carries them.

## Every card, and where its image comes from

| Card | Image now | Source for the new image | Why |
|---|---|---|---|
| Tupu (featured) | drawing | real screenshot | Run `tupu/web` locally with `npm run dev` and open `http://localhost:3000/dev/preview/calendar` (coach week plan) and `/dev/preview/checkin` (athlete check-in). These preview screens run on fixtures, never on real athletes, and exist only in development. Shown at about 560 px wide on desktop. |
| Wasi | drawing | real screenshot | Run Wasi locally with Docker (`wasi/docker-compose.yml`), sign in as admin, create one clearly invented property with stock photos, two invented contacts and a price change, then capture the property page. Never capture `wasi.qori.land`: it holds a client's real records. |
| Kallpa | 3D laptops | real screenshot, re-cropped | Crop the ride HUD ("240 W" screen) from the existing `kallpa/hero.webp` source, or capture the HUD again from `AI Playground/indoor-trainer` with a demo workout. |
| Rapid PDF | 3D laptops | real screenshot, re-cropped | Capture Rapid PDF with a public sample drawing open, two more PDFs as tabs, one highlight. |
| Amaru | phone at an angle | real screenshot, upright | The PWA week view with demo training sessions, phone shown upright and large. |
| Financial Dashboard | phone at an angle | real screenshot | The live demo on finance.qori.land/landing runs on sample data, no sign-in. |
| Career Agent | phone at an angle | real screenshot | The live demo on career.qori.land runs on a fictional candidate, no sign-in. |
| Snip | phone at an angle | real screenshot | links.qori.land with invented links. |
| Industrial commissioning automation | drawing | keep the drawing | Client project under confidentiality: no real screen can be shown. |
| RCCPlus | drawing | keep the drawing | Employer's internal tool; the site describes capability only. |
| NoE Toolkit, PIMS and RFCC | drawing | keep the drawing | Same client confidentiality. |
| Otto, Quorum | drawing | keep the drawing | Retired builds with no running app to capture. |

## The Qori symbol

Qori means gold in Quechua. Qori is the company brand; Tupu, Wasi and the
other apps are its products. Wasi's mark is a stepped roof, Tupu's is four
joined nodes, Rapid PDF's is a page on an amber tile. The Qori symbol sits
above them and has to work for many years and many products.

- Not a letter Q, and nothing that reads as a magnifying glass or a search
  icon.
- Amber tile `#F1AE04`, glyph in dark brown `#251E18`, corner radius 24% of
  the tile, the same tile the product icons use.
- At most three shapes, no thin lines, no gradients. It must read at 16 px
  (browser tab) and at 96 px (email avatar).
- Show three directions side by side first (for example a faceted gold
  nugget, an Andean stepped form, a sun disc reduced to geometry). Lucas picks
  one before anything else is made.

Deliverables for the chosen symbol:

| File | Use | Notes |
|---|---|---|
| `app/icon.svg` (512 viewBox) | favicon, site | plain SVG |
| `app/apple-icon.png` 180 x 180 | phone home screen | |
| `public/brand/qori-mark-1024.png` | email and Google account photo | square, solid background, no transparency |
| `public/brand/qori-mark-bimi.svg` | the logo Gmail shows beside Qori mail, later | SVG Tiny PS: `version="1.2"`, `baseProfile="tiny-ps"`, a `<title>`, solid square background, no animation, no scripts, no `x` or `y` on the root |
| `public/brand/qori-mark-animated.gif` 256 x 256 and `.webp` | email signature, website loading moment | a short loop of 2 to 3 seconds; the FIRST frame is the complete still symbol, because Outlook and most phone apps show only the first frame |
| `public/brand/qori-mark-animated.svg` | website | the same motion in CSS, stopped under reduced motion |

An animated account photo does not animate in Gmail: Google shows the first
frame, and the Gmail brand logo (BIMI) must be a static SVG. The animation
lives in the email signature and on the website; the avatar is the still
symbol.

## Putting the images in

1. Work on a branch of `lucasrucu/qori-hub`.
2. Save each file at the path above. For Tupu and Wasi, add to their entries
   in `lib/profile.ts`:
   `image: { src: "/images/projects/tupu/card.webp", alt: "<what the screen shows>" },`
3. For the symbol: replace `app/icon.svg`, add `app/apple-icon.png`, draw the
   same glyph in `app/opengraph-image.tsx` (the `circle` and `line` near line
   40), restore the tile in `components/QoriMark.tsx` where the `ponytail:`
   comment says, and copy the files to `lucasrucu/qori-brand` (`assets/`).
4. Run `npm run dev`, open the home page and `/projects` at desktop and phone
   width, and check every card.
5. Push the branch, check its Vercel preview, then merge to `main`, which
   deploys qori.land.
