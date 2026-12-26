# Handoff

Updated 2026-12-27. `main` holds the review changes, the picker's move to after the steaming scene, the removal of busy elements, and the return of the window you wipe with the mouse. All of it is tested. It was built on the branch `menu-first`, merged on 2026-12-27. [decisions.md](decisions.md) lists what was removed and why.

## State

- All sections, motion and interactions are built.
- All 22 image slots show photos. See [slots.md](slots.md) to replace one.
- This folder is a git repository. `main` is on GitHub, pushed on 2026-12-27. The version before the review is commit `f688786`. The site is not published.

- The branch `hero-photo` holds the photo behind the hero and the new logo, both from pictures the user made on 2026-12-27. It is pushed to GitHub and not merged into `main`.
- The logo is in the header, the browser tab icon and the intro. Its shapes are in `src/lib/logo.ts`, traced from `raw-images/logo-symbol.png` and `raw-images/logo.png`. The big BHAAF in the hero and footer still uses the site font.
- `doc/preview.jpg` still shows the old hero and logo.

## Run it

From `clients/bhaaf-momos`: `npm install`, then `npm run dev` (http://localhost:4353) or `npm run build`. `npm run images` converts the photos.

## Checks completed

On the production build of the current version, in desktop Chrome:

| Check | Result |
| --- | --- |
| Interaction script, 47 checks | All passed. Checks for removed features were taken out or replaced |
| Final hero photos and logo, on `hero-photo` | The build works. 26 of the 47 interaction checks were run (phone, intro, picker) and all passed. 8 widths and two in reduced motion are clean. **Stopped before they finished:** the other 21 interaction checks, the Tab key, and the photo failing to load. All of these passed with the stand-in photos and the old logo |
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
| Page weight | First view 1.2 MB. Whole page 2.7 MB on a phone and 3.2 MB on desktop |

Not repeated since the clutter was removed: photo fit, and a photo that fails to load. Both passed before.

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

Measured on 2026-12-26, before `menu-first` and before the clutter was removed. Not measured since.

| Scene | Desktop | Phone size, processor slowed 4x |
| --- | --- | --- |
| Folds | 58 fps | 37 fps, was 27 |
| Steamer | 60 fps | Not timed separately after the last fix |
| Styles | 60 fps | Not measured |
| Finale | 59 fps | 42 fps, was 20 |

At half processor speed, folds and steamer ran at about 60 fps. These are simulations, not a real phone.

## Changed when the photos went in

- `Slot.astro` loads the photo directly, with a smaller copy for phones. `lib/slots.js` is gone.
- The pleats, the momos' places on the thali and the thali's light were adjusted to suit the photos.
- `main.js` marks far-off scenes `away`, and `global.css` drops their layers.

## Repeat the checks

Build, serve with `npx astro preview --host 127.0.0.1 --port 4354`, set `URL=http://127.0.0.1:4354/`, then run from `.qa/`: `behave.mjs intro,styles,phone`, `behave.mjs scrubs,heat`, `tabs.mjs`, `gates-size.mjs`, `gates-tone.mjs`, `nojs2.mjs`, `walk.mjs <desk|tab|ipad|phone|sephone|rm|rmphone>`, and `perf.mjs` on its own.

`.qa/` is ignored by git. It borrows Playwright from `clients/vesper/node_modules` and uses the installed Chrome.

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
- The `combo-solo` plate has hard wedges of light, and `finale-tray` is stretched 1.6 times at 820px.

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
