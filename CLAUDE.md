# AJA Visions website: handover notes

This file carries over the context from the chat where this site was built, so a new session can pick up without it. Read it fully before changing anything.

## What this is

A portfolio site for AJA Visions, Aidan Anderson's freelance videography side business in Cheshire, UK. The goal is enquiries from local businesses. It replaces an expired Squarespace site.

- Owner: Aidan Anderson. He is not a developer. Explain things in plain English, keep replies short, use UK English, and do not use em-dashes.
- The site is not public yet. It sits behind Netlify's visitor login and has no domain connected.

## Stack and commands

- Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript. Package manager is pnpm (pinned in package.json). Node 22 (.nvmrc).
- `pnpm install`, `pnpm dev`, `pnpm exec next build`, `npx tsc --noEmit`, `npx eslint src`.
- Extra libraries: `lenis` (eased wheel scrolling on computers), `posthog-js` (optional statistics, off unless a key is set).
- Every page is static. There is no server code and there are no secrets in the repo. The repo is public, so never commit keys or passwords.

## Hosting and how changes go live

- Netlify free plan, project `ajavisions` (ajavisions.netlify.app). A second project, `ajavisions-3ad0`, is a duplicate Aidan can delete.
- This branch, `claude/saved-colours` (pull request #9), is the lead version of the site. It is the old site (`claude/saved-2026-12-23`) with a new background and a few fixes. Aidan chose it over the "Feed" rebuild (`claude/reimagine`, pull request #8) on 23 December 2026. The other pull requests (#5 to #8) are old experiments.
- **The design is frozen** (24 December 2026, after a last round that set the font, the strip's ending and the warm colours). Only fix things that are broken, or make changes Aidan asks for. Do not restyle, re-colour, re-space or "improve" anything on your own initiative. Aidan will send new copy and better videos: see "Swapping copy and videos" below. Those go in without touching the design.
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
   - **The strip ends on the last video (Branded content).** Nothing follows it, and on a computer the space to its right stays empty. An earlier version put a dimmed copy of the first video there; Aidan had it removed. Do not add it back, or anything else after the last video.
   - The very next scroll after the last video brings the about sheet up, with no pause. `TAIL_STEPS` is a sliver that only keeps the sheet's edge off screen at rest: do not lengthen it. Past the last video on the way down, the ease-to-a-video below never pulls the page back.
   - When scrolling stops between two videos it eases to the nearer one.
   - Full videos open in `src/components/player.tsx`. Playback is started inside the click so iPhones allow sound.
3. `about.tsx`: a sheet slides over the strip; the photo frame opens from portrait to a wide rectangle.
4. `services.tsx`: one row per type of work, linking to `/contact?service=...` so the form arrives with that option picked.
5. `process.tsx`: "How it works" cards that stack using `position: sticky`, plus the price card.
6. `reviews.tsx`: Google score beside quotes whose words light up on scroll.
7. `site-footer.tsx`: closing panel of deep green with a strong golden amber glow, which grows to fill the screen, with a fan of three stills. The stills are `public/images/ending-1..3.webp`: the interview (eyes open, mouth closed, no captions), the ad creative and the branded content. FBA Charlotte is not in the fan; her video stays in the strip.

### The background and the palette

Aidan set the palette on 24 December 2026. Backgrounds use it and nothing else, and they do not take colour from the videos:

- Base: green-black `#0f1814` (`--color-background`; cards are `#18241e`, `--color-surface`).
- Glows over it: deep forest green, sage, golden amber and a deeper amber for the edge of a warm glow. Their exact values are at the top of `scripts/wash.py`.
- **Green leads everywhere.** The first screen's balance, deep green with an amber glow, is the guide for every warm section. Warm colour is a glow, never a fill.
- No red, wine, pink, purple, rust or brown in any background. The deeper amber used to be a burnt orange (hue 50 in the script) and two sections were warm all over; Aidan read both as rusty red-brown. Do not go back to either.
- No muddy khaki, which is what green and amber make where they overlap: the script fades green out to the base before a warm glow begins.
- Amber `#f2a93b` stays for buttons and small details, and must stand out. The price card stays pale.

Where each goes:

- First screen: deep green with an amber glow. Video strip: one background per video, shifting within the palette (the first is the first screen's).
- About: the sage sheet. Services: deep green. Reviews: sage into deep green.
- How it works: dark green-black with a golden amber glow low on the right. Its cards are green-black too, a step lighter down the pile. No bronze.
- Closing panel: deep green with a strong golden amber glow along the top. It is the warmest section, and the gold along its top edge is what sets it apart from the green reviews section as it grows over it.
- Contact and policy pages: calm dark green, the quietest on the site, so the form stands out.

How it is built: one fixed layer (`.wash` in `globals.css`, `src/components/wash.tsx`, `src/lib/wash.ts`). The strip tells it which video is in the middle. Below the videos each section names its background with `data-wash="0"` to `"3"` (services 0, how it works 1, reviews 2, about 3) and `WashBySection` switches when a section crosses the middle of the screen. The about sheet (`public/images/sheet.webp`) and the closing panel (`public/images/wash/closing.webp`) have ordinary backgrounds of their own that move with them.

- Do not put a fixed layer inside the about sheet or the closing panel, and do not use `background-attachment: fixed`. An earlier version clipped a fixed copy of the background to the sheet's shape, which left broken patches at its rounded corners.
- Every colour image is made by `scripts/wash.py` (needs Pillow and numpy). To change a background, change its recipe there and run it. Each image has a brightness limit so text stays readable (grey text is at least 4.8 to 1 on all of them). Measure contrast again if a limit changes.
- The images are saved without lossy compression on purpose. They are stretched over the whole screen, and ordinary WebP or JPEG leaves visible squares in them at that size. Do not re-compress them.
- What is left after that is the screen's own smallest steps of colour. Film grain hides them on computers. Phones have no grain, so `public/images/dither.png`, a see-through speckle, is laid over each coloured background there.
- Only the colour that is showing loads straight away; the rest wait until the page has finished loading.
- When the colour changes, the new one fades in over the old one, which then steps away. That stops the page dipping darker half way through.
- iPhones colour the browser's own bars from the `body` background, so it is set there as well as on `html` (an earlier version showed a white bar at the bottom of the screen). The grain is switched off on touch screens for the same reason. Keep both.

Other pages: `/contact`, `/privacy`, `/terms`, `/cookies`.

## Content

- `src/lib/site.ts`: name, email, pricing, Google reviews link, FAQ, legal details. The business name is one setting (`site.name`).
- `src/lib/work.ts`: the videos in the strip and the types of work.
- Each video has three files in `public/work`: `slug.mp4` (full, 720x1280, with sound), `slug-loop.mp4` (silent 6 second preview, 540x960) and `slug.webp` (still).
- Sound on the full videos is set to about -14 LUFS with true peaks no higher than -1 dB. Run a new export through `scripts/loudness.py` (needs ffmpeg). It turns the whole track up by one fixed amount, so it does not lift hiss more than the voice. The four on the site were turned up from very quiet files (12 to 24 dB); the ad creative's file is silent for its first 26 seconds. Fresh exports from Aidan would be cleaner.
- The link preview image is `src/app/opengraph-image.jpg` (1200x630): the first screen's colours, the headline in Instrument Sans and the same three stills as the closing panel. FBA Charlotte is not in it. It is a flat picture, so if the headline or those stills change it has to be remade.
- Source footage is on Aidan's PC in `Desktop\Video Examples`. Keep web files small: full videos around 1.8 Mbps, previews under 700 kbps.
- A video shows a client name and result only when Aidan has given real ones (so far FBA Charlotte). No placeholder text.

## Swapping copy and videos

Aidan will send both. Neither needs a design change.

Copy:

| What | Where |
|---|---|
| Headline, intro line, buttons on the first screen | `src/components/home/showcase.tsx` |
| Video titles, client names and results; the rows in "What I can make for you" | `src/lib/work.ts` |
| About text | `src/components/home/about.tsx` |
| How it works steps and the price card | `src/components/home/process.tsx` |
| Review quotes | `src/lib/testimonials.ts` |
| Closing panel and footer | `src/components/site-footer.tsx` |
| Price, rating, email, links, FAQ, legal details | `src/lib/site.ts` |
| Contact page heading and form | `src/app/contact/page.tsx`, `src/components/contact/contact-form.tsx` (keep `public/__forms.html` in step) |

After a copy change, check nothing wraps badly or overflows at the seven sizes in "Before pushing", above all the headline on phones. If the price, rating or what the site does changes, check the policy pages still match.

Videos: `python3 scripts/video.py path/to/export.mp4 slug` makes all three files for a video from one export (needs ffmpeg): the full video with its sound level set, the 6 second preview and the still. Use the slug the video has now (`beauty`, `fba-charlotte`, `interview`, `babyliss`) and nothing else changes. `--loop-from` and `--still-at` pick the preview and the still. Then:

- The first hero clip is `heroClip` in `src/lib/work.ts` (now `babyliss`). Its still must not be a close-up of a man's face.
- The closing panel's three stills (`public/images/ending-1..3.webp`) and the link preview image are separate pictures. Remake them only if Aidan wants them to match a new video.
- A video with a new slug or a different order needs its line in `pieces` in `src/lib/work.ts`. The strip is built for four vertical videos; check it at every size if the number changes.

## Aidan's design preferences

- Clean and premium. Not much on the page. He dislikes big bold headings, stark black and white, and anything busy.
- Colours: the set palette in "The background and the palette" above, warm off-white text `#f3efe9`, amber `#f2a93b` for buttons and small details. Earlier versions used petrol, bone, slate and colours taken from the videos; all of those are gone.
- Font: Instrument Sans, medium weight, chosen by Aidan over Inter on 24 December 2026. It is one file, `src/fonts/instrument-sans.woff2` (weights 400 to 700, so do not use anything lighter), loaded in `src/app/layout.tsx`. The Inter files are deleted. Do not change the font.
- The headline "Videos that get your / business noticed." must stay on two lines on phones. It is sized for that down to 320px wide (`.hero-copy h1` in `globals.css`). Check it again if the headline's words change.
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

The design is frozen, so this is background only. `docs/design-checklist.md` lists the signs of an AI-built site Aidan wants to avoid, how the font was chosen, and galleries he used as references.

## Still open

- Real client names and results for the videos.
- New copy and better videos from Aidan (see "Swapping copy and videos"). Above all the ad creative, whose file has no sound for its first 26 seconds.
- A behind-the-scenes photo for the about section, if he finds one.
- A PostHog key, if he wants statistics on.
- Going public: connect the domain, remove Netlify's visitor login, set the real address in `robots.txt`, `sitemap.ts` and `layout.tsx` (they fall back to ajavisions.netlify.app).
- The business was a limited company and becomes a sole trader. The policy pages already say sole trader.
