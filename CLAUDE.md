# AJA Visions website: handover notes

This file carries over the context from the chat where this site was built, so a new session can pick up without it. Read it fully before changing anything.

## What this is

A portfolio site for AJA Visions, Aidan Anderson's freelance videography side business in Cheshire, UK. The goal is enquiries from local businesses. It replaces an expired Squarespace site.

- Owner: Aidan Anderson. He is not a developer. Explain things in plain English, keep replies short, use UK English, and do not use em-dashes.
- The site is not public yet. It sits behind Netlify's visitor login and has no domain connected.

## Stack and commands

- Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript. Package manager is pnpm (pinned in package.json). Node 22 (.nvmrc).
- `pnpm install`, `pnpm dev`, `pnpm exec next build`, `npx tsc --noEmit`, `npx eslint src`.
- Extra library: `posthog-js` (optional statistics, off unless a key is set). There is no animation library: the motion is plain CSS plus one small script in `feed.tsx`. Do not add GSAP, Lenis or similar without a reason Aidan agrees with.
- Every page is static. There is no server code and there are no secrets in the repo. The repo is public, so never commit keys or passwords.

## Hosting and how changes go live

- Netlify free plan, project `ajavisions` (ajavisions.netlify.app). A second project, `ajavisions-3ad0`, is a duplicate Aidan can delete.
- This branch is `claude/reimagine`: a full redesign called "Feed" that Aidan chose from three directions on 23 Dec 2026. Netlify builds a preview for each push to its pull request.
- The site before the redesign is kept on `claude/saved-2026-12-23`. Never change that branch. `claude/redesign` (pull request #5), `claude/font-choice` (#7) and `claude/3d-experiment` (#6) are older work on the previous design.
- Never push to `main` and never merge a pull request. Aidan merges it himself when he is happy.
- Enquiries use Netlify Forms. `public/__forms.html` is the static copy Netlify detects at build time. The real form (`src/components/enquiry-form.tsx`) posts to `/__forms.html`. Field names in the two files must match.
- Netlify stores each enquiry. Emailing it to Aidan is a setting in Netlify, not in this repo: Project, Forms, Form notifications, Add notification, Email notification.

## How the home page is built

The idea: the site moves like the phone feed Aidan's videos are made for. One tall video at a time, full size.

1. `src/components/home/feed.tsx`: the first screen (headline and the brand story clip), then one screen per video. This is the most delicate file.
   - The page scrolls normally. Nothing pins or takes over the scroll. When scrolling stops between two videos, a small script eases on to the next one in the direction of travel. Any new scroll cancels it, a fast scroll goes straight through, and it is off with reduced motion.
   - Computers and tablets: words on the left, one tall video on the right. Phones: the video fills the screen with the words over the bottom, on a shade that is only as tall as the text. Keep the phone text short so it stays clear of faces and captions in the middle of the frame.
   - The bar along the bottom (`.rail`) shows where you are and jumps to any video. It is ordinary links to `#work`, `#social-media`, `#interviews` and `#branded-content`.
   - Only the preview in view and the next one are loaded. Everything else is a still. With reduced motion or data saver on, no previews load at all.
   - Each video has one "Play with sound" button. Full videos open in `src/components/player.tsx`. Playback is started inside the click so iPhones allow sound.
   - `.wash` is a blurred copy of the video in view behind the page. It is where all the colour comes from. There is no accent colour.
   - "Get a quote" beside a video picks that type of video in the form (`src/lib/enquiry.ts`, kept in memory only).
2. `about.tsx`: Aidan's portrait photo with a few lines. On computers the frame opens from the portrait to a wide rectangle as it scrolls in (CSS only, `.about-card` in `globals.css`).
3. `sections.tsx`: price, reviews, four questions and the enquiry form. Each is a heading on the left and content on the right.
4. `site-footer.tsx`: one line with the legal name and links.

Other pages: `/contact` (the same short form, for direct links), `/privacy`, `/terms`, `/cookies`.

## Content

- `src/lib/site.ts`: name, email, pricing, Google reviews link, the four questions, legal details. The business name is one setting (`site.name`).
- `src/lib/work.ts`: the four videos and their order. Do not reorder them without asking Aidan.
- `client` and `result` are optional on each video. Only FBA Charlotte has real ones. Leave them out until Aidan supplies real ones: never write placeholder text, because it would show on the site.
- Each video has four files in `public/work`: `slug.mp4` (full, 720x1280, with sound), `slug-loop.mp4` (silent preview, 540x960), `slug.webp` (still), `slug-blur.webp` (96x54 blurred still for the background wash). The brand story (`leons-story`) has no full version and plays on the first screen only.
- Source footage is on Aidan's PC in `Desktop\Video Examples`. Keep web files small: full videos around 1.8 Mbps, previews under 700 kbps.
- Do not change the wording on the site without asking Aidan.

## Aidan's design preferences

- Clean and premium. Not much on the page. He dislikes big bold headings, stark black and white, and anything busy.
- The page should feel like an experience as you scroll, and it must work well on phones.
- Colours: dark slate `#141b1f` and warm off-white `#f3efe9`, with colour coming from the videos. No cream panels and no orange. Type is Mona Sans (`src/fonts`, open licence) at a light weight.
- No town, map or location line anywhere. His postal address appears only on the privacy and terms pages. "Cheshire and the North West" in the intro sentence is the area he serves and stays.
- No YouTube embeds. No phone number. No brand story video outside the first screen.
- He likes his photo starting as a portrait and opening to a rectangle. He does not like it shown close up.
- Videos are titled by type of work, not by client.
- Reference sites are for ideas only. Never copy another site's text, images, video, logos or code, and never let the site look recognisably like one of them.

## Legal and security decisions

- The site sets no cookies and stores nothing in the browser, so there is no cookie banner. Do not add localStorage, sessionStorage or third-party tags without revisiting this. A Meta pixel or Google Ads tag would need a consent banner.
- A Content Security Policy and other headers are set in `next.config.ts`. A new outside service must be added there or the browser will block it. Aidan has said the policy must not change without asking. It still allows map images from `server.arcgisonline.com` from the old contact page map, which is no longer used: removing that line would only make it stricter, but ask first.
- Statistics: PostHog is wired in (`src/lib/track.ts`, `src/components/analytics.tsx`) but only runs when `NEXT_PUBLIC_POSTHOG_KEY` is set in Netlify. It uses no cookies. The cookies page has an opt-out.
- The policy pages describe what the site does today. If behaviour changes, update them.

## Before pushing

- `npx tsc --noEmit`, `npx eslint src` and `pnpm exec next build` all pass.
- Check the home page at phone (390x844), small phone (360x640), sideways phone (844x390), tablet (768x1024), laptop (1280x720), desktop (1440x900) and very large (2560x1440). No sideways scrolling at any size.
- Check reduced motion still shows everything, loads no preview clips and does not move the page by itself.
- Check a phone loads only two preview clips at first.
- iPhone Safari has not been tested by machine. Ask Aidan to check on his phone after visible changes.

## Design checklist

Read `docs/design-checklist.md` before any design work. It lists the signs of an AI-built site Aidan wants to avoid and galleries to use as references.

## Still open

- Real client names and results for the videos.
- A behind-the-scenes photo for the about section, if he finds one.
- Confirm in Netlify that enquiries are emailed to him (see "Hosting").
- A full version with sound of the brand story, if he wants it playable.
- A PostHog key, if he wants statistics on.
- Going public: connect the domain, remove Netlify's visitor login, set the real address in `robots.txt`, `sitemap.ts` and `layout.tsx` (they fall back to ajavisions.netlify.app).
- The business was a limited company and becomes a sole trader. The policy pages already say sole trader.
