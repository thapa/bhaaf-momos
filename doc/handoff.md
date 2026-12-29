# Handoff

Updated 2026-12-27. `main` holds the review changes, the picker's move to after the steaming scene, the removal of busy elements, and the return of the window you wipe with the mouse. All of it is tested. It was built on the branch `menu-first`, merged on 2026-12-27. [decisions.md](decisions.md) lists what was removed and why.

## State

- All sections, motion and interactions are built.
- All 24 pictures are the premium set the user made on 2026-12-27. See [slots.md](slots.md) to replace one.
- This folder is a git repository. `main` is on GitHub, pushed on 2026-12-27. The version before the review is commit `f688786`. The repository was made public on 2026-12-30, at the user's request. The site itself is not published.

- The photo behind the hero and the new logo, both from pictures the user made, were merged into `main` from `hero-photo` and pushed on 2026-12-27.
- The logo is in the header, the browser tab icon and the intro. Its shapes are in `src/lib/logo.ts`, traced from `raw-images/logo-symbol.png` and `raw-images/logo.png`. The big BHAAF in the hero and footer still uses the site font.
- The premium pictures were merged into `main` from `premium-images` and pushed on 2026-12-27. Changed: `raw-images/`, `public/img/`, `scripts/images.mjs`, `Folds.astro`, `folds.js`, the Combos shadow in `global.css`, and image descriptions in four components and `site.ts`.
- Parts that showed for a moment and then animated in are fixed, on `main` and pushed on 2026-12-27. Changed: `main.js`, `hero.js`, `global.css`, `Base.astro`. The reasons are in [decisions.md](decisions.md).
- The drawn placeholders in `src/lib/art.ts` still show the old metal steamer and plates. They appear only if a photo fails to load.

## Run it

The steps are in the [README](../README.md). Checked on 2026-12-30 in a new copy from GitHub: install, dev, build, one photo conversion, a busy port, the 47 interaction checks, and changing a price, a colour, the hours, the map link and the WhatsApp number. Not checked: the ZIP download, and a computer other than this one.

## Checks completed

On the production build of the current version, in desktop Chrome:

| Check | Result |
| --- | --- |
| Interaction script, 47 checks | All passed. Checks for removed features were taken out or replaced |
| Premium pictures | All 47 interaction checks passed. 10 sizes from 320 to 1920 are clean, two of them in reduced motion. 182 pieces of text pass for contrast. The Tab key works in every direction, fast and in reduced motion. The steamer closes without gaps. Looked at every section at 1440, 1024 and 390, and in reduced motion at 1440. No errors |
| Parts flashing before their animation | Fixed on the live page and the production build, 1440x900 and 390x844: fast load, slow scroll, reload, link such as `#styles`, back button. Opened at a link, the page still shows after 4s if the script or fonts fail. The 47 interaction checks, 10 sizes, Tab key and reduced motion passed again |
| First hero photos and logo | All 47 interaction checks passed. 8 widths and two in reduced motion are clean. The Tab key works forwards, backwards, fast and in reduced motion. If the photo fails to load, the hero falls back to red |
| Wiping the "Find us" window | Tested with mouse, keyboard, a tap, a resize, a late font and reduced motion. 61 frames per second at 1440x900 |
| "Start your plate" at 8 sizes, 360x640 to 1920x1080 | Heading, plate, tabs, price and "Add to plate" all on screen |
| 8 widths from 320 to 1920, and two in reduced motion | No sideways scroll, no button or link on two lines, no cut-off text, no phone control under 44px |
| Text contrast, 183 pieces of text on every colour | All pass. The lowest is 5.2 to 1, and 4.5 is needed |
| Focus outline contrast | Lowest is 3.3 to 1, and 3 is needed |
| Steam covers the screen when the colour changes, 4 sizes | Passed |
| Keyboard focus in the picker on three short screens | Never hidden behind the price bar |
| Tab key, forwards, backwards and in reduced motion | Every stop reached, visible and outlined |
| Reduced motion at 1440x900 and 390x844 | Clear, no errors |
| Nearly empty screens between hero and chutney at 390, 1024 and 1440 | None |
| Every section at 1440x900 and 390x844 | Looked at. Clear, no console errors |
| First visit in a newly opened browser | The page no longer freezes. Longest block about 0.2 to 0.3s, was 4.6 to 7.1s |
| JavaScript off, at 1440x900 | Looked at. Text and photos all show. Ordering needs JavaScript |
| Page weight | First view 1.5 MB on a phone and 1.3 MB on desktop. Whole page 3.4 MB and 3.6 MB |

Not repeated with the premium pictures: a photo that fails to load, a first visit in a newly opened browser, and the slop test. All passed before.

### AI slop test

The Hallmark skill's 58 rules, plus the Impeccable skill's detector.

- 52 rules pass. Nine of these needed a fix, such as raw colours in the code, uneven spacing, missing pressed states and buttons with two hover effects.
- Four are broken on purpose:
  - **23, one colour over 5% of the screen.** Full red and coloured backgrounds are the look of the site.
  - **24, spacing in steps of 4px.** Button text is nudged 2 to 3px to look centred, because these fonts sit high.
  - **55, capital headings with tight lines.** The gap between lines measures 23% of the letter size and commas use 12%, so nothing touches.
  - **56, two things stuck to the top.** Pinned scenes start at the top of the screen. The nav slides in above them and covers no heading at the sizes checked.
- Two do not apply: 20 asks for a stamp that only pages built with Hallmark carry, and 25 is about long text, which the page has none of.
- The detector gave one warning, about an image with no source in `Slot.astro`. It is a false alarm: the source is filled in when the page is built.

Claude's own scores out of 5, before and after: idea 4 and 4, hierarchy 3 and 4, finish 4 and 4, specific to this shop 5 and 5, restraint 2 and 4, variety 4 and 4.

### Frame rate

Measured on 2026-12-27 with the premium pictures.

| Scene | Desktop | Phone size, processor slowed 4x |
| --- | --- | --- |
| Folds | 60 fps | 60 fps |
| Steamer | 60 fps | Not measured |
| Styles | 60 fps | Not measured |
| Finale | 60 fps | 60 fps |

The slowed phone is a simulation, not a real one.

## Changed when the photos went in

- `Slot.astro` loads the photo directly, with a smaller copy for phones. `lib/slots.js` is gone.
- The pleats, and the momos' places on the thali, were adjusted to suit the photos.
- `main.js` marks far-off scenes `away`, and `global.css` drops their layers.

## Repeat the checks

Build, serve with `npx astro preview --host 127.0.0.1 --port 4354`, set `URL=http://127.0.0.1:4354/`, then run from `.qa/`: `flash.fast.mjs`, `flash.safe.mjs`, `behave.mjs intro,styles,phone`, `behave.mjs scrubs,heat`, `tabs.mjs`, `gates-size.mjs`, `gates-tone.mjs`, `nojs2.mjs`, `walk.mjs <desk|tab|ipad|phone|sephone|rm|rmphone>`, and `perf.mjs` on its own.

`.qa/` is ignored by git. It borrows Playwright from another project on the same computer and uses the installed Chrome.

## Never checked

- Real phones, Safari and Firefox.
- Screen readers.

## Review findings still open

- On a phone held sideways (844x390), "Lift the lid." lies over the big name. This was there before the photo.
- With a mouse, the shop photo is mostly fogged until it is wiped. This is the user's choice.
- The first screen says "momos" only in small text, and does not show the opening hours.
- The menu starts 6.7 screens down on desktop and 5.2 on tablets and phones. "Start your plate" and the Menu link go straight there, in about 1.2 seconds on desktop.
- Combos start about 9 screens down on desktop and 7 on phones. The Combos link goes straight there.
- Some tablet and phone sections are shorter than the screen, so the next one shows underneath.
- After very fast tabbing, a combo's button takes about 0.3s to fade in.
- Shared links have no preview picture.
- `finale-tray` is stretched 1.6 times at 820px.

## Could be sharper

`finale-tray` and `shop-window` are 1672 pixels wide. They may look slightly soft on large or high-resolution screens. Replacing them at 2048 or wider fixes that.

## Needs a person

- A Punjabi reader should confirm ਭਾਫ਼ is spelled and drawn correctly.
- Shop name, address, hours, menu, prices and packing claims are all invented.
- The WhatsApp number and map link are empty in `src/data/site.ts`. The order drawer shows the message and offers a copy button instead of sending.
- The site is set to `noindex`. Remove that only if it becomes a real shop.

## Motion map

| Scene | What moves | File in `src/scripts/sections/` |
| --- | --- | --- |
| Intro and hero | 18 strokes draw a momo; the lid lifts, then shuts as you scroll | `hero.js` |
| Folded 18 times | Dough rolls, fills and folds, with a matching count | `folds.js` |
| Twelve minutes | Steamer comes apart, steams, and closes with one puff | `steamer.js` |
| Five momo styles | Thali turns; steam wipes to a new colour | `styles.js` |
| Chutney heat | The title fills with chutney as the slider moves | `chutney.js` |
| Combos | Plates roll along the counter | `counter.js` |
| Find us | The mouse wipes the fogged window, which already has ਭਾਫ਼ wiped into it. On phones the fog lifts as you scroll | `window.js` |
| Lift the lid, footer | Lid flies off a full tray; the wordmark rises | `finale.js` |

Shared behaviour is in `src/scripts/lib/`: scrolling, steam, order state, and menu and drawer.
