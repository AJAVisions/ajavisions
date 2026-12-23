# AJA Visions website: handover notes

This file carries over the context from the chat where this site was built, so a new session can pick up without it. Read it fully before changing anything.

## What this is

A portfolio site for AJA Visions, Aidan Anderson's freelance videography side business in Cheshire, UK. The goal is enquiries from local businesses. It replaces an expired Squarespace site.

- Owner: Aidan Anderson. He is not a developer. Explain things in plain English, keep replies short, use UK English, and do not use em-dashes.
- The site is not public yet. It sits behind Netlify's visitor login and has no domain connected.

## Stack and commands

- Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript. Package manager is pnpm (pinned in package.json). Node 22 (.nvmrc).
- `pnpm install`, `pnpm dev`, `pnpm exec next build`, `npx tsc --noEmit`, `npx eslint src`.
- Extra libraries: `lenis` (eased wheel scrolling on computers), `leaflet` (coverage map on the contact page), `posthog-js` (optional statistics, off unless a key is set), `three` (the 3D ring in the closing panel, on the `claude/3d-experiment` branch only).
- Every page is static. There is no server code and there are no secrets in the repo. The repo is public, so never commit keys or passwords.

## Hosting and how changes go live

- Netlify free plan, project `ajavisions` (ajavisions.netlify.app). A second project, `ajavisions-3ad0`, is a duplicate Aidan can delete.
- Work happens on the branch `claude/redesign`, pull request #5. Netlify builds a preview for each push: https://deploy-preview-5--ajavisions.netlify.app
- Never push to `main` and never merge the pull request. Aidan merges it himself when he is happy.
- Enquiries use Netlify Forms. `public/__forms.html` is the static copy Netlify detects at build time. The real form (`src/components/contact/contact-form.tsx`) posts to `/__forms.html`. Field names in the two files must match.

## How the home page is built

The home page is a scroll-led sequence. Scroll effects are hand-written (no GSAP): each scene reads its position on scroll and sets CSS variables. Helpers are in `src/lib/scroll.ts`.

1. Opening curtain (`.opening` in `globals.css`, markup in `src/app/layout.tsx`). Skipped when arriving from another page of the site.
2. `src/components/home/showcase.tsx`: the hero that turns into a pinned strip of videos. This is the most delicate file.
   - Scroll is measured in steps. `RATIO` in the file must match `--ratio` on `.showcase` in `globals.css`, including the two media queries (64rem, and the sideways-phone query).
   - The first hero clip (`heroClip` in `src/lib/work.ts`) appears in the hero only and slides away. The first two videos of the strip are the other two hero clips.
   - When scrolling stops between two videos it eases to the nearer one.
   - Full videos open in `src/components/player.tsx`. Playback is started inside the click so iPhones allow sound.
3. `about.tsx`: a pale sheet slides over the strip; the photo frame opens from portrait to a wide rectangle.
4. `services.tsx`: one row per type of work, linking to `/contact?service=...` so the form arrives with that option picked.
5. `process.tsx`: "How it works" cards that stack using `position: sticky`, plus the price card.
6. `reviews.tsx`: Google score beside quotes whose words light up on scroll.
7. `site-footer.tsx`: amber closing panel that grows to fill the screen, with a fan of three stills.
   - On the `claude/3d-experiment` branch, computers swap the fan for a 3D ring (`src/components/home/closing-ring.ts`): frames from the videos on curved panels. It rests with three panels facing you, then glides round by one.
   - The ring only loads on a wide window with a mouse, as the panel comes near. Phones, tablets, reduced motion, slow devices and browsers without 3D keep the fan. The fan must keep working, because it is the fallback.
   - The numbers at the top of `closing-ring.ts` set how flat the ring is and where panels fade. Aidan's rule: at least three panels clearly readable at any moment, and no panel ever seen side-on.

Other pages: `/contact`, `/privacy`, `/terms`, `/cookies`.

## Content

- `src/lib/site.ts`: name, email, pricing, Google reviews link, FAQ, legal details. The business name is one setting (`site.name`).
- `src/lib/work.ts`: the videos in the strip and the types of work.
- Each video has four files in `public/work`: `slug.mp4` (full, 720x1280, with sound), `slug-loop.mp4` (silent 6 second preview, 540x960), `slug.webp` (still), `slug-blur.webp` (96x54 blurred still for the background wash).
- The 3D ring uses a fifth file, `slug-ring.webp` (540x960): a frame with no captions on it. They are listed in `ringFrames` in `work.ts`. Aidan chose four panels (the Leon's Story frame was dropped). Four is the minimum. FBA Charlotte has captions on every frame, so its ring frame is cropped from above the caption line.
- Source footage is on Aidan's PC in `Desktop\Video Examples`. Keep web files small: full videos around 1.8 Mbps, previews under 700 kbps.
- Placeholders still to replace before going public: `client` and `result` in `work.ts` ("Client name", "One-line result goes here").

## Aidan's design preferences

- Clean and premium. Not much on the page. He dislikes big bold headings, stark black and white, and anything busy.
- Palette comes from his photo: petrol `#0b1c22`, bone `#efe8dc`, amber `#f2a93b`. Type is Inter, medium weight.
- He wants the page to feel like an experience as you scroll (his reference is landonorris.com), and it must work well on phones.
- No YouTube embeds. No phone number. His postal address appears only on the privacy and terms pages.
- He likes his photo starting as a portrait and opening to a rectangle. He does not like it shown close up.
- Videos are titled by type of work, not by client.

## Legal and security decisions

- The site sets no cookies and stores nothing in the browser, so there is no cookie banner. Do not add localStorage, sessionStorage or third-party tags without revisiting this. A Meta pixel or Google Ads tag would need a consent banner.
- A Content Security Policy and other headers are set in `next.config.ts`. A new outside service must be added there or the browser will block it.
- Statistics: PostHog is wired in (`src/lib/track.ts`, `src/components/analytics.tsx`) but only runs when `NEXT_PUBLIC_POSTHOG_KEY` is set in Netlify. It uses no cookies. The cookies page has an opt-out.
- The policy pages describe what the site does today. If behaviour changes, update them.

## Before pushing

- `npx tsc --noEmit`, `npx eslint src` and `pnpm exec next build` all pass.
- Check the home page at phone (390x844), small phone (360x640), sideways phone (844x390), tablet (768x1024), laptop (1280x720), desktop (1440x900) and very large (2560x1440). No sideways scrolling at any size.
- Check reduced motion still shows everything.
- iPhone Safari has not been tested by machine. Ask Aidan to check on his phone after visible changes.

## Design checklist

Read `docs/design-checklist.md` before any design work. It lists the signs of an AI-built site Aidan wants to avoid, an open task to replace the Inter font, and galleries to use as references.

## The 3D experiment

Aidan asked for one 3D effect from https://threeui.com, built on its own branch so he can compare it with the working preview.

- Branch `claude/3d-experiment`, off `claude/redesign`, with its own pull request. Do not merge it into `claude/redesign` unless Aidan says so.
- The pick was ThreeUI's curved "Gallery" ring, rebuilt with his own frames in the closing panel. The runner-up was drifting specks behind the hero.
- The `@designcodeio/threeui` package is not installed. It is MIT licensed and free, but it is 54 MB, its gallery has fixed images, and most of its other components load code from other websites, which the Content Security Policy blocks. The ring was rebuilt from the Gallery source with a credit at the top of `closing-ring.ts`.
- First-load size did not change in any way that matters (about 1 KB zipped). three.js is about 138 KB zipped and is only fetched on computers near the end of the page.
- The ring has not been seen on a real graphics card or on Safari. Tests here ran on a machine that draws 3D in software.
- Rules that still apply to any 3D work: add to the site and leave `showcase.tsx` alone, never block the first paint, keep the fallback, bundle libraries with the site, and keep the Content Security Policy passing.
- The GSAP skill is installed. The Taste skill is not available in cloud sessions unless Aidan adds it to his Claude account, and he said to carry on without it.

## Still open

- Real client names and results for the videos.
- A behind-the-scenes photo for the about section, if he finds one.
- A PostHog key, if he wants statistics on.
- Going public: connect the domain, remove Netlify's visitor login, set the real address in `robots.txt`, `sitemap.ts` and `layout.tsx` (they fall back to ajavisions.netlify.app).
- The business was a limited company and becomes a sole trader. The policy pages already say sole trader.
