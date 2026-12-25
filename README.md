<div align="center">

<img src="app/icon.svg" width="72" height="72" alt="Qori" />

# Qori

**I build tools I actually use.**

[![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?logo=vercel&logoColor=white)](https://vercel.com)

### [Visit qori.land](https://qori.land)

</div>

<p align="center">
  <img src="docs/cover.png" alt="Qori, portfolio hub" width="900" />
</p>

---

The home of **[qori.land](https://qori.land)**: Qori, the name Lucas Ruiz builds and ships
products under: the work first, then who is behind it (races, where he has worked and the paper
he co-authored). *Qori* is Quechua for **gold**,
which is where the amber accent comes from. The site is static: no auth, no database, no API
routes.

## What is on it

Every route is rendered from one content file, `lib/profile.ts`. Components only render; none
of them holds copy of its own.

| Route | What it is |
|---|---|
| `/` | The front page: Qori hero, six projects, about, racing, experience, research |
| `/card` | A contact card with a save-to-contacts button |
| `/projects` | Every project, with a filter for product, industry and personal work |
| `/work/<slug>` | The shared project page: Tupu, Wasi, RCCPlus, Rapid PDF, Kallpa, Financial Dashboard, Career Agent, Snip |
| `/commissioning-automation` | The parent case study for the industrial commissioning work, with the named pieces under it |
| `/noe` | NoE Toolkit, a Windows desktop toolkit for energization documents and drawing markup |
| `/pims-rfcc` | PIMS & RFCC Automation, readiness reports and the sign-off flow |
| `/amaru` | Amaru, the personal assistant in daily use (v2) |
| `/otto` | Otto, the v1 personal assistant |
| `/quorum` | Quorum, the agent-company OS, frozen |
| `/research/ppe-yolo` | The CVC 2026 paper on YOLO-based PPE monitoring |

Plus `sitemap.xml`, `robots.txt`, and generated Open Graph and Twitter images. The sitemap is
hand-listed in `app/sitemap.ts` on purpose, so a draft route never ships in it by accident.

Every card on `/` and `/projects` comes from one list, `PROJECTS` in `lib/profile.ts`, and has the
same shape: picture, kind, status, name, one line, and a link to its own page. The first six are
the home page. The way out to a live site or a repository sits on the project page, not on the card.

## Editing content

Everything a visitor reads lives in `lib/profile.ts`. The rules that file enforces, worth reading
before editing it:

- Client, employer, project and person names stay anonymised. The employer is "Commissioning
  contractor" and the projects are described by industry, never by name.
- The project scale anchors are written once, in `SCALE`, and reused everywhere. Never restate
  them in a different form on another page.
- Every project needs a page: an own route (`page`) or `/work/<slug>`, built from its `points`.
- To move a project on or off the home page, change its place in `PROJECTS`.
- To add a race, add an entry to `RACES` and four photos to `public/images/interests/`: one 3:2
  finish and three 2:3 (swim, bike, run), as WebP.
- RCCPlus is shown by capability only: what it does for its users, never code, internals or how it
  works.
- `IN_BUILD` is empty by design and renders nothing while it is empty. An entry needs a real state
  or date, never "coming soon".
- A card shows a real screen (`shot`, `thumb.webp` at 1120 x 700) with sample data only. Work under
  confidentiality uses a drawing from `components/CardArt.tsx` (`art`) instead.
- The Otto page publishes capability only: never how it is reached, where it runs, or any
  deployment detail.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) + TypeScript |
| UI | Tailwind CSS (Qori "Sovereign" tokens), Geist via `next/font/local`, lucide icons, motion |
| Hosting | Vercel, see [DEPLOY.md](DEPLOY.md) |

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000 (use -- -p 3100 if 3000 is taken)
npm run lint
npm run build    # the same build Vercel runs
```

## Deploying

Pushes to `main` go live on qori.land through the Vercel Git integration. Details, the DNS layout
of the subdomains, and the one open item (Search Console verification) are in
[DEPLOY.md](DEPLOY.md).
