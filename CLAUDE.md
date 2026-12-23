# AJA Visions website: handover notes

This file carries over the context from the chat where this site was built, so a new session can pick up without it. Read it fully before changing anything.

## What this is

A portfolio site for AJA Visions, Aidan Anderson's freelance videography side business in Cheshire, UK. The goal is enquiries from local businesses. It replaces an expired Squarespace site.

- Owner: Aidan Anderson. He is not a developer. Explain things in plain English, keep replies short, use UK English, and do not use em-dashes.
- The site is not public yet. It sits behind Netlify's visitor login and has no domain connected.

## Stack and commands

- Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript. Package manager is pnpm (pinned in package.json). Node 22 (.nvmrc).
- `pnpm install`, `pnpm dev`, `pnpm exec next build`, `npx tsc --noEmit`, `npx eslint src`.
- Extra libraries: `lenis` (eased wheel scrolling on computers), `leaflet` (coverage map on the contact page), `posthog-js` (optional statistics, off unless a key is set).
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

Other pages: `/contact`, `/privacy`, `/terms`, `/cookies`.

## Content

- `src/lib/site.ts`: name, email, pricing, Google reviews link, FAQ, legal details. The business name is one setting (`site.name`).
- `src/lib/work.ts`: the videos in the strip and the types of work.
- Each video has four files in `public/work`: `slug.mp4` (full, 720x1280, with sound), `slug-loop.mp4` (silent 6 second preview, 540x960), `slug.webp` (still), `slug-blur.webp` (96x54 blurred still for the background wash).
- Source footage is on Aidan's PC in `Desktop\Video Examples`. Keep web files small: full videos around 1.8 Mbps, previews under 700 kbps.
- Placeholders still to replace before going public: `client` and `result` in `work.ts` ("Client name", "One-line result goes here").

## Aidan's design preferences

- Clean and premium. Not much on the page. He dislikes big bold headings, stark black and white, and anything busy.
- Palette comes from his photo: petrol `#0b1c22`, bone `#efe8dc`, amber `#f2a93b`. Type is Instrument Sans, medium weight. Aidan chose it from three options (it replaced Inter). It is self-hosted from `src/fonts/instrument-sans.woff2`, with its licence beside it.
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

Read `docs/design-checklist.md` before any design work. It lists the signs of an AI-built site Aidan wants to avoid, the font task (done: Inter was replaced by Instrument Sans), and galleries to use as references.

## Next task Aidan has asked for

Do this in order. Explain each step to Aidan in plain English as you go.

1. Make sure these two skills are installed, and load them before any design or animation work:
   - Taste skill: `/plugin marketplace add Leonxlnx/taste-skill` then `/plugin install taste-skill@taste-skill`.
   - GSAP skills: `/plugin marketplace add greensock/gsap-skills`, then install the plugin it lists (or `npx skills add https://github.com/greensock/gsap-skills`).
   If either is missing, give Aidan the exact lines to type. Do not carry on without them.
2. Look through the 3D components and templates at https://threeui.com (npm package `@designcodeio/threeui`, React and Three.js). Check its pricing and licence page first and tell Aidan if anything costs money before using it.
3. Pick the one 3D effect you think suits AJA Visions best and say why, with one runner-up. Judge it against his preferences above: clean, premium, not busy, video is the star.
4. Build your pick on a new branch off `claude/redesign` (for example `claude/3d-experiment`) and open a separate pull request, so the working preview stays as it is and Aidan can compare the two links.

Rules for that work:

- Add to the site, do not rebuild it. Leave the video strip in `showcase.tsx` working as it is unless Aidan agrees a change. GSAP is fine for new effects, but do not rewrite the existing scroll scenes in it just because the skill recommends GSAP.
- 3D must not hurt phones. Load it only when needed, never block the first paint, and fall back to the current look on small or slow devices and when reduced motion is on.
- Keep the Content Security Policy in `next.config.ts` passing. Bundle libraries with the site instead of loading them from another address.
- Run the checks in "Before pushing", and compare first-load size before and after. Tell Aidan the difference.

## Still open

- Real client names and results for the videos.
- A behind-the-scenes photo for the about section, if he finds one.
- A PostHog key, if he wants statistics on.
- Going public: connect the domain, remove Netlify's visitor login, set the real address in `robots.txt`, `sitemap.ts` and `layout.tsx` (they fall back to ajavisions.netlify.app).
- The business was a limited company and becomes a sole trader. The policy pages already say sole trader.
