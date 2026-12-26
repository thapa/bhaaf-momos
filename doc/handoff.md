# Handoff

Updated 2026-12-27. The changes from the review are on the branch `menu-first`, tested and not merged. The picker now follows the steaming scene, at the user's request. The branch name comes from the earlier version.

## State

- All sections, motion and interactions are built.
- All 22 image slots show photos. See [slots.md](slots.md) to replace one.
- This folder is a git repository. `main` holds the version before the review. `menu-first` has not been pushed or merged. The site is not published.

## Run it

From `clients/bhaaf-momos`: `npm install`, then `npm run dev` (http://localhost:4353) or `npm run build`. `npm run images` converts the photos.

## Checks completed

All on the production build with photos in place, in desktop Chrome. Repeated on `menu-first`, except photo fit, the last two rows and the two tables below. After the picker moved, everything was repeated again except the magnetic buttons and JavaScript off, and the visual walk covered hero to chutney only.

| Check | Result |
| --- | --- |
| Photo fit | All but one edge measured within about 2% of the drawing, and transparency is real. Three styles sit slightly lower than drawn |
| Interaction script, 43 checks | All passed, after one fix: the steam no longer covered the top 42px when the colour changed |
| "Start your plate" at 8 sizes, 360x640 to 1920x1080 | Heading, plate, tabs, price and "Add to plate" all on screen. On the two shortest phones the Size choice needs a small scroll |
| Dark screens after the hero, at 1024, 1440 and 1920 | None. The first test run missed this fault: about half a screen was plain black |
| Nearly empty screens between hero and chutney, at 375, 390, 768, 1024, 1440 and 1920 wide | None. On phones and tablets the dough now shows with its heading, because the heading sat alone on black |
| Visual walk at 1440x900, 1024x768, 768x1024, 390x844 and 375x667 | Looked at. Clear, no console errors or failed requests |
| Reduced motion at 1440x900 and 390x844 | Looked at. Clear |
| Tab key, forwards, backwards and in reduced motion | Every stop reached, visible and outlined. After very fast tabbing, a control takes up to 0.7s to slide into view |
| Magnetic buttons | All four follow the pointer and return |
| JavaScript off | Text and photos all show. Ordering needs JavaScript. On `menu-first`, looked at in hero, menu, chutney, combos and find us |
| A photo that fails to load | The drawn placeholder shows |
| Text contrast, calculated earlier | All text pairs pass WCAG AA |

### Frame rate

Measured on 2026-12-26, before `menu-first`.

| Scene | Desktop | Phone size, processor slowed 4x |
| --- | --- | --- |
| Folds | 58 fps | 37 fps, was 27 |
| Steamer | 60 fps | Not timed separately after the last fix |
| Styles | 60 fps | Not measured |
| Finale | 59 fps | 42 fps, was 20 |

At half processor speed, folds and steamer ran at about 60 fps. These are simulations, not a real phone.

### Page weight

Measured on 2026-12-26, before `menu-first`.

| | First view | Whole page |
| --- | --- | --- |
| Phone | 1.3 MB | 2.8 MB |
| Desktop | 1.2 MB | 3.0 MB |

## Changed when the photos went in

- `Slot.astro` loads the photo directly, with a smaller copy for phones. `lib/slots.js` is gone.
- The pleats, the momos' places on the thali and the thali's light were adjusted to suit the photos.
- `main.js` marks far-off scenes `away`, and `global.css` drops their layers.
- With reduced motion, ਭਾਫ਼ sits on the counter front, clear of the bulbs.

## Repeat the checks

Build, serve with `npx astro preview --host 127.0.0.1 --port 4354`, set `URL=http://127.0.0.1:4354/`, then run from `.qa/`: `behave.mjs intro,styles,phone`, `behave.mjs scrubs,heat`, `tabs.mjs`, `mag.mjs`, `nojs2.mjs`, `walk.mjs <desk|tab|ipad|phone|sephone|rm|rmphone>`, and `perf.mjs` on its own.

`.qa/` is ignored by git. It borrows Playwright from `clients/vesper/node_modules` and uses the installed Chrome.

## Never checked

- Real phones, Safari and Firefox.
- Screen readers.

## Review findings still open

- The shop photo stays fogged for mouse users until they wipe it or press the button.
- The first screen says "momos" only in small text, and does not show the opening hours.
- The menu starts 7 screens down on desktop and 5.4 on phones. "Start your plate" and the Menu link go straight there, in about 1.2 seconds on desktop.
- Combos start about 9 screens down on desktop and 7 on phones. The Combos link goes straight there.
- Some tablet and phone sections are shorter than the screen, so the next one shows underneath.
- The logo, "Find us" and footer links are under 44px tall on phones.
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
| Twelve minutes | Steamer comes apart, closes, and twelve ticks light; Peek | `steamer.js` |
| Five momo styles | Thali turns; steam wipes to a new colour | `styles.js` |
| Chutney heat | The title fills with chutney as the slider moves | `chutney.js` |
| Combos | Plates roll along the counter | `counter.js` |
| Find us | Wipe the fogged window | `window.js` |
| Lift the lid, footer | Lid flies off a full tray; the wordmark rises | `finale.js` |

Shared behaviour is in `src/scripts/lib/`: scrolling, steam, order state, and menu and drawer.
