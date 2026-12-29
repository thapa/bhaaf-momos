# Decisions

Dated 2026-12-26 and made while building, without separate approval, unless noted.

| Decision | Why |
| --- | --- |
| Astro, GSAP, Lenis, Lucide icons | Astro is the workspace default. The others were named in the build prompt |
| Fonts (Baloo Paaji 2, Mukta Mahee) are self-hosted | Both cover Latin and Gurmukhi. No call to Google at runtime |
| Pinned scenes use CSS sticky, not GSAP pins | No layout jump, and the page works before scripts load |
| Layout switches at 900px | The prompt gave 1440, 1024, 768 and 390. The side-by-side layouts stop fitting below 900 |
| Reduced motion and no JavaScript share one full, unpinned layout | One version to maintain, nothing hidden |
| Placeholders are full drawings with small slot names | The motion could not be judged on grey boxes |
| Dough pleats are drawn in code | The count must match the visible pleats exactly |
| Order drawer sends nothing | The shop is fictional. It shows the message, copies it and says it is a demo |
| No reviews, awards or business structured data; `noindex` | They would be false for a fictional shop |
| Controls that are off use `aria-disabled` | `disabled` dropped keyboard focus while the page scrolled |
| Testing paused until the images were in | **User's request.** Resumed when they arrived |
| The 18 pleats are slices of the `fold-sealed` photo | Drawn pleats would not match the photo dough. Now the last slice completes the real momo |
| The thali's light is softened when it is converted | The photo copied hard-edged wedges from the drawing. The original is untouched |
| Scenes far off screen drop their layers and steam | It roughly doubled the finale's frame rate on a slow phone |

## After the review, 2026-12-27

The user approved putting the menu higher, the button landing and the plain headings. After seeing it, the user rejected the picker straight after the hero, so the first row replaces that. The rest are how the changes were carried out.

| Decision | Why |
| --- | --- |
| The style picker follows the steaming scene, not the hero | The user did not want to sell straight after the hero. Here the twelve minutes are up and the momos are ready, then you choose the style, the heat and a combo |
| Folding pins for 200vh, not 300vh (130vh on phones), and steaming for 150vh, not 220vh (110vh on phones) | The picker is back in its first place, which was 9 screens down on desktop and 6.3 on phones. It is now 7 and 5.4 |
| "Start your plate" lands on the whole picker | It used to stop on a large heading, with the price and button off screen |
| Plain headings, with Menu and Combos in the navigation | Seven headings did not say what their section was for |
| The hero's fade to black is gone, and its pinned scroll is 50vh, not 80vh | The fade left about half a screen of plain black. The folding scene now slides up over the red |
| The thali is sized from the height left on screen | Heading, plate, tabs, price and button then fit together at most sizes |
| On short phones the price and button stick to the bottom of the screen | Below about 844px tall, not everything fits |
| "Twelve minutes. No peeking." stays | It is the one joke kept, because it says how long steaming takes. "Lift the lid." is the tagline |
| "From" prices in headings are worked out from the menu | They cannot fall out of step with `site.ts` |

## Clearing the clutter, 2026-12-27

The user asked for the busy elements to go. The rule: keep whatever shows the food, helps someone order, or moves the story on. Everything else went. The colours, fonts, photos and section order are unchanged.

| Removed | Why |
| --- | --- |
| Film grain, the custom cursor and its labels, buttons that follow the mouse, and the fade-up on every block | Decoration on top of scenes that already move |
| The second logo and "Find us" link in the hero, two of five nav links, the plate icon, and the footer links and steam | Repeats. The hero now has one button, and the nav has Menu, Combos and Find us |
| Steamer labels and lines, minute ticks, counter, Peek button and "Told you." | Six things competed with the steamer. The scene is also shorter: 120vh, 90vh on phones |
| In the picker: the style name shown twice, the Filling and Size labels, and steam over the thali | The big word and the choices already say it. Screen readers still get the labels |
| In chutney: the repeated heat name, drip, ripple and shake | The title filling with chutney is the idea |
| In combos: the grey strip under the plates | It did nothing |
| In Find us: "Clear the glass", six icons and two of four facts | Too much around one photo. The fog to wipe went too, and came back (below) |

| Also decided | Why |
| --- | --- |
| With a mouse, the "Find us" glass is fogged, ਭਾਫ਼ is already wiped into it, and the pointer wipes the rest | **User's request**, after seeing the page without it. Wiping over half clears it. It fogs up again after you scroll away |
| Reaching the button by keyboard, or tapping the glass, also clears it | This replaces the "Clear the glass" button |
| On phones the fog still lifts by scrolling | There is no pointer to wipe with, and a finger has to scroll the page |
| Steam textures are three small image files, not drawn by the page | Drawing them froze the first visit in a newly opened browser for over four seconds |
| Slop-test rules 23, 24, 55 and 56 are broken on purpose | See the slop test in [handoff.md](handoff.md) |

## A photo behind the hero, and a logo, 2026-12-27

The user made the real pictures and asked for them to be added. Merged into `main` the same day.

| Choice | Why |
| --- | --- |
| A red tiled wall with a dark counter, not a street or a full shop scene | Keeps the brand red, keeps the cream text readable, and gives the steamer something to stand on. A busy scene would fight the big name |
| Two pictures, wide and tall | The steamer sits higher on phones, so the counter has to as well |
| The background does not move | The lid and steam already do. The hero had just been made calmer |
| One momo symbol everywhere, taken from `logo-symbol.png` | The momo in `logo.png` is about 7% shorter. Two versions would drift apart |
| Wider pleats in the browser tab icon | The thin ones disappear at 16 pixels |
| The intro lands the momo, opens the pleats and draws the steam | It replaces the 18-line burst, which is gone |
| The logo prompt asks for a side-on momo with a curl of steam | The header and the browser tab use two different symbols, and the 18-line burst reads as a sun. The new one shows a momo and the meaning of the name |

## Premium pictures, 2026-12-27

The user asked for higher quality pictures, with a bamboo steamer like their example, and made all 24 from the new prompts.

| Choice | Why |
| --- | --- |
| Bamboo baskets on a hammered copper pot | The user's example, set in a high-end kitchen. It is one steamer in the hero, the steaming scene, the finale and the shop |
| One stoneware set, with 18 pleats around every rim | Unique plates that still belong together. The rim repeats the shape of the momo |
| The drawn crease lines on the folding momo are gone | The new photo has real creases, and grey lines over them looked false |
| Combo shadows sit under the plates and no longer turn with them | They left a pale sliver beside the dark rims |
| The light-smoothing step for the thali is gone from `scripts/images.mjs` | It was made for shiny steel, and would blur the glaze |
| The Combos background stays cool grey | All five plate colours stand out on it, the cream one too |

## Parts that flashed before animating, 2026-12-27

| Decision | Why |
| --- | --- |
| `main.js` runs one GSAP frame before any scene is set up | On a fast load the scenes were set up before GSAP's first frame. Hidden start states then waited in a queue, and a scene that re-measures itself (Steamer, last scene) undid that queue. The parts stood visible, vanished and animated in |
| Opened at a link, the page stays hidden until the scenes are set, 4s at most | There is no intro cover on those visits, so parts showed for about 0.15s and then vanished |

## Making the repository public, 2026-12-30

| Decision | Why |
| --- | --- |
| The code is under the MIT licence | **User's choice.** People can reuse the code from the public repository |

## Differences from the build prompt

- Most headings and the length of three scenes changed after the review (above).

- Hero steamer is 44 units wide and the lid lifts 19vh (13vh on phones), so the name stays readable.
- Fold count is 27 units, so two digits fit on screen.
- The twelve-minute count, its ticks and the Peek button were built, then removed (above).
- Counter plates are 31 units. The finale lid is 66% of the shorter screen side.
- The fog canvas runs at half resolution, to keep wiping cheap.
