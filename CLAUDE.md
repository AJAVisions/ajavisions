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
- This branch, `claude/saved-colours`, is the old site (`claude/saved-2026-12-23`) with a new background and a few fixes. Aidan chose it over the "Feed" rebuild (`claude/reimagine`, pull request #8) on 23 December 2026: he prefers the old layout and scroll effects and liked only Feed's background colours. Keep the layout, sections and effects as they are unless he asks.
- Never change `claude/saved-2026-12-23` or `claude/reimagine`. Netlify builds a preview for each push to a pull request.
- Never push to `main` and never merge the pull request. Aidan merges it himself when he is happy.
- Enquiries use Netlify Forms. `public/__forms.html` is the static copy Netlify detects at build time. The real form (`src/components/contact/contact-form.tsx`) posts to `/__forms.html`. Field names in the two files must match.

## How the home page is built

The home page is a scroll-led sequence. Scroll effects are hand-written (no GSAP): each scene reads its position on scroll and sets CSS variables. Helpers are in `src/lib/scroll.ts`.

1. Opening curtain (`.opening` in `globals.css`, markup in `src/app/layout.tsx`). Skipped when arriving from another page of the site.
2. `src/components/home/showcase.tsx`: the hero that turns into a pinned strip of videos. This is the most delicate file.
   - Scroll is measured in steps. `RATIO` in the file must match `--ratio` on `.showcase` in `globals.css`, including the two media queries (64rem, and the sideways-phone query).
   - The first hero clip (`heroClip` in `src/lib/work.ts`) sits beside the headline and slides away. It must not be a close-up of a man's face: next to "I'm Aidan" visitors take him for Aidan. It is the hands-and-clippers clip, which is also the last video of the strip. The first two videos of the strip are the other two hero clips. The brand story (barber) clip and the Feed montage are not used.
   - Video loading is light: every clip shows its still, and the moving preview is added only for the three hero clips, then the video in the middle of the strip and the one after it. Visitors with reduced motion or data saver get stills only.
   - The strip tells the background which video is in the middle (`showWash`), and sets `data-past` on the page once the about sheet has covered the videos.
   - When scrolling stops between two videos it eases to the nearer one.
   - Full videos open in `src/components/player.tsx`. Playback is started inside the click so iPhones allow sound.
3. `about.tsx`: a sheet slides over the strip; the photo frame opens from portrait to a wide rectangle.
4. `services.tsx`: one row per type of work, linking to `/contact?service=...` so the form arrives with that option picked.
5. `process.tsx`: "How it works" cards that stack using `position: sticky`, plus the price card.
6. `reviews.tsx`: Google score beside quotes whose words light up on scroll.
7. `site-footer.tsx`: closing panel of warm colour that grows to fill the screen, with a fan of three stills. The stills are `public/images/ending-1..3.webp`: the interview (eyes open, mouth closed, no captions), the ad creative and the branded content. FBA Charlotte is not in the fan; her video stays in the strip.

### The background

The whole site sits on one fixed background (`.wash` in `globals.css`, `src/components/wash.tsx`, `src/lib/wash.ts`). On the home page it has two looks:

- Beside the videos: the soft blur of the video in the middle of the strip, under a slate veil.
- Below the videos: a darker, muted glow of the same colours on slate ("deep"), which shifts gently section by section. Each section names its video with `data-wash="0"` to `"3"` (about 3, services 0, how it works 1, reviews 2) and `WashBySection` switches when a section crosses the middle of the screen.

The contact and policy pages have one quiet background of their own (`public/images/calm.webp`), the calmest on the site, so the form stands out.

Two things have colour of their own, as ordinary backgrounds that move with them: the about sheet (`public/images/sheet.webp`, a lighter sage tint of the last video, so it stands out as it slides over the videos) and the closing panel (the first video's warm blur under a light veil).

Aidan's brief for the lower sections: dark, muted and warm, colour as a glow rather than a fill, all four feeling like one family, no strong red or olive green. A stronger, more saturated version was tried and rejected as muddy.

- Do not put a fixed layer inside the about sheet or the closing panel, and do not use `background-attachment: fixed`. An earlier version clipped a fixed copy of the background to the sheet's shape, which left broken patches at its rounded corners.
- Every colour image is made by `scripts/wash.py` (needs Pillow and numpy) from the small sketches in `scripts/wash-source`. Nothing is blurred in the browser. "Deep", the sheet and "calm" are set to a fixed brightness so text stays readable (grey text on "deep" is at least 5 to 1, off-white on the sheet about 4.9 to 1). Measure contrast again if those numbers change.
- The images are saved without lossy compression on purpose. They are stretched over the whole screen, and ordinary WebP or JPEG leaves visible squares in them at that size. Do not re-compress them.
- What is left after that is the screen's own smallest steps of colour. Film grain hides them on computers. Phones have no grain, so `public/images/dither.png`, a see-through speckle, is laid over each coloured background there.
- Only the colour that is showing loads straight away; the rest wait until the page has finished loading.
- When the colour changes, the new one fades in over the old one, which then steps away. That stops the page dipping darker half way through.

Other pages: `/contact`, `/privacy`, `/terms`, `/cookies`.

## Content

- `src/lib/site.ts`: name, email, pricing, Google reviews link, FAQ, legal details. The business name is one setting (`site.name`).
- `src/lib/work.ts`: the videos in the strip and the types of work.
- Each video has four files in `public/work`: `slug.mp4` (full, 720x1280, with sound), `slug-loop.mp4` (silent 6 second preview, 540x960), `slug.webp` (still), `slug-blur.webp` and `slug-deep.webp` (256x144, for the background, both made by `scripts/wash.py` from `scripts/wash-source/slug.png`).
- Source footage is on Aidan's PC in `Desktop\Video Examples`. Keep web files small: full videos around 1.8 Mbps, previews under 700 kbps.
- A video shows a client name and result only when Aidan has given real ones (so far FBA Charlotte). No placeholder text.

## Aidan's design preferences

- Clean and premium. Not much on the page. He dislikes big bold headings, stark black and white, and anything busy.
- Colours: slate `#141b1f` under the video-coloured background, warm off-white text `#f3efe9`, amber `#f2a93b` for buttons and small details. The old petrol, bone and amber backgrounds are gone. Type is Inter, medium weight.
- He wants the page to feel like an experience as you scroll (his reference is landonorris.com), and it must work well on phones.
- No YouTube embeds. No phone number. No town and no map anywhere. His postal address appears only on the privacy and terms pages.
- He likes his photo starting as a portrait and opening to a rectangle. He does not like it shown close up.
- Videos are titled by type of work, not by client.

## Legal and security decisions

- The site sets no cookies and stores nothing in the browser, so there is no cookie banner. Do not add localStorage, sessionStorage or third-party tags without revisiting this. A Meta pixel or Google Ads tag would need a consent banner.
- A Content Security Policy and other headers are set in `next.config.ts`. A new outside service must be added there or the browser will block it. Aidan has said the policy must not change without asking. The one change he approved was removing the old map company from it.
- Statistics: PostHog is wired in (`src/lib/track.ts`, `src/components/analytics.tsx`) but only runs when `NEXT_PUBLIC_POSTHOG_KEY` is set in Netlify. It uses no cookies. The cookies page has an opt-out.
- The policy pages describe what the site does today. If behaviour changes, update them.

## Before pushing

- `npx tsc --noEmit`, `npx eslint src` and `pnpm exec next build` all pass.
- Check the home page at phone (390x844), small phone (360x640), sideways phone (844x390), tablet (768x1024), laptop (1280x720), desktop (1440x900) and very large (2560x1440). No sideways scrolling at any size.
- Check reduced motion still shows everything.
- iPhone Safari has not been tested by machine. Ask Aidan to check on his phone after visible changes.

## Design checklist

Read `docs/design-checklist.md` before any design work. It lists the signs of an AI-built site Aidan wants to avoid, an open task to replace the Inter font, and galleries to use as references.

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
