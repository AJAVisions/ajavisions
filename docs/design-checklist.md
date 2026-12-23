# Design checklist from Aidan's reference videos

Aidan sent two short videos by Will Francis (TikTok, @willfrancis24) on 23 Dec 2026. This is what they say,
checked against the site as it stood at commit `1743c23`. Read it before any design work.

## Where the redesign stands (branch `claude/reimagine`)

The table below describes the old site. The "Feed" redesign was checked against the same five signs:

1. No cream and no orange. One dark slate surface; the colour comes from the videos. No italic or recoloured headline words.
2. No spaced-out capital labels and no pulsing dots.
3. The first screen is left-aligned with a video. No pill badges, no icons, no row of cards.
4. No coloured stripes on anything.
5. Inter is gone. The font is Mona Sans, shown to Aidan in the mock-up he chose. It was Claude's suggestion, so he can still swap it.

## Video 1: five signs a site was built with AI

The video's point: any one sign alone proves nothing, but three or four together make a site read as
"vibe coded". Aidan wants none of them unless he has chosen it.

| # | Sign | This site today | Action |
|---|------|-----------------|--------|
| 1 | Cream background with an orange accent, often one headline word in italics or a second colour | Partly. The base is dark petrol `#0b1c22`, which is not the stock look, but the About sheet is bone `#efe8dc` and the closing panel is amber `#f2a93b`. No italic or recoloured headline words. | Keep the petrol base dominant. Never add an italic or recoloured word to a headline. Do not add more cream or orange surfaces. |
| 2 | Tiny labels in spaced-out capitals above headings ("Our process"), sometimes with a pulsing dot | None. No uppercase text and no pulsing dots anywhere. | Keep it that way. Headings must make sense alone. |
| 3 | Centred headline, pill badge above it, then a row of three or four cards with an icon on top | Mostly clear. The hero is left-aligned with video, no pill. "How it works" is three text cards plus a price card that stack as you scroll, no icons. | Do not add icons, pill badges or an even row of cards. Do not centre the hero. |
| 4 | Coloured stripe down the left side of cards, quotes and tips | None. | Never add one. A stripe is only allowed if the colour carries meaning (a warning, a selected item). |
| 5 | Inter as the font, chosen by the AI and not by the owner | **Yes.** The site uses Inter (`src/fonts/inter.woff2`, loaded in `src/app/layout.tsx`). Claude chose it. Aidan did not. | See "Font task" below. |

The video's fix for sign 3 applies to all future design work here: start from screenshots of sites
Aidan likes and from his real content (his videos, photo and copy), not from a stock layout.

## Font task

Sign 5 is the one clear failure. Fix it as its own small piece of work, separate from the 3D experiment.

1. Propose three typefaces from Google Fonts that suit "clean and premium" (his words). He dislikes big,
   heavy, bold display type, so nothing condensed, shouty or novelty. One family for the whole site is fine.
2. Show him each option as a screenshot of the real hero and the "How it works" section, desktop and
   phone, before changing anything. He picks.
3. Self-host the chosen font as a variable `.woff2` in `src/fonts/` through `next/font/local`, the same
   way Inter is loaded now. Do not load from Google's servers: the content security policy only allows
   fonts from the site itself, and the privacy policy says no third parties are contacted.
4. Check the font's licence allows self-hosting (most Google Fonts are OFL) and note it in the pull request.
5. Re-check the headline wrapping at every tested size, as sizes and letter-spacing were tuned for Inter.
6. Build it on its own branch off `claude/redesign` with its own pull request. Do not merge.

## Video 2: ten galleries of good design to use as references

The video's advice is to give the AI real examples from these galleries. Useful for this site:

- **land-book.com**: landing pages. General reference for page flow.
- **supahero.io**: hero sections only. Reference if the hero is ever reworked.
- **socialproofexamples.com**: around 200 ways to show testimonials. Reference for the reviews section.
- **pricingpages.design**: pricing layouts. Light use only, as the site shows a single "From £400 a month".
- **navbar.gallery**: site menus. Reference for the header.
- **ogimage.gallery**: link preview images. Reference for `src/app/opengraph-image.jpg`.

Not relevant to the website: reallygoodemails.com (emails), deck.gallery (slide decks), posts.design
(social posts), adfolio.design (paid ads).

How to use them: when Aidan asks for a section to be redesigned, look at the matching gallery, pick
two or three examples that fit his taste, show him those first, and design from the ones he chooses.
If your session cannot open these sites, ask him to screenshot examples he likes and attach them.
Take ideas, not copies: do not reproduce another site's layout, artwork or wording.
