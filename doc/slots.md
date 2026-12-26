# Image slots

The site has 22 image slots. All of them now show photos, supplied by the user on 2026-12-26. The originals are in `raw-images/`.

Ready-to-paste prompts for all 22 are in [image-prompts.md](image-prompts.md). The drawings to attach are in [image-refs/](image-refs/).

## Putting an image in

To replace a photo:

1. Save the new PNG over the old one in `raw-images/`, with the same name.
2. Run `npm run images steamer-lid` (or `npm run images` for all of them), then `npm run build`.

The command writes the WebP files to `public/img/`, plus an 800 pixel copy of the ones phones show small. Paths are set in `src/data/slots.ts`. If a photo is missing or fails to load, the drawn placeholder shows instead.

- **Format:** PNG in `raw-images/`. Slots marked "cut-out" need a transparent background.
- **Shape:** keep the listed proportions exactly. The motion depends on them.
- **Light:** soft, from the upper left, the same across the whole set.
- **Shadows:** no cast shadow on cut-outs, because the page colour changes behind them. The five styles may keep a small contact shadow under each momo.
- **Size:** the sizes below are ideal. The smallest that still looks sharp is 1536 pixels wide for cut-outs and 2048 for full scenes.

## Hero background, on trial

`hero-wall` (16:9, 1920 pixels wide or more) and `hero-wall-phone` (9:16, 1080 or more) sit behind the hero. Both are stand-ins made from the `shop-window` photo. Save the real ones over them in `raw-images/`, then run `npm run images hero-wall hero-wall-phone`.

- The counter's back edge must sit 68% down in the wide picture and 54% down in the tall one, so the steamer stands on it.
- Keep the wall no brighter than `#D01A20`, or the cream text gets hard to read.
- For the plain red hero, set `'hero-wall': ''` in `src/data/slots.ts`. If the photo fails to load, the hero also falls back to red.

## Order of importance

1. The four steamer parts. They carry the hero and the steamer scene.
2. The five styles and the thali.
3. `finale-tray`, `finale-lid`, `shop-window`.
4. The five combos and the chutney bowl.
5. The three dough images. Read the warning about them first.

## Steamer: one set, one camera

Shoot or generate these four together: same steamer, same lens, same height, about 16 degrees above level. They stack on top of each other, so a small difference in angle shows. Export 2400 x 1600, cut-out. Positions are measured from the top left of the frame.

| Slot | Shot | Must line up |
| --- | --- | --- |
| `steamer-lid` | Domed aluminium lid with a black knob | Rim runs from 7% to 93% across; its widest line sits 62.5% down; its front edge reaches 80% down; knob starts about 17% down |
| `steamer-tier-full` | One tier packed with white pleated momos | Body from 8% to 92% across; top rim centred 42% down; front of the base 76% down. Momos rise above the rim |
| `steamer-tier-empty` | The same tier, empty, holes visible | Same as the full tier |
| `steamer-pot` | The base pot, water at a rolling boil | Body from 8% to 92% across; top rim centred 35% down; front of the base about 82% down |

Side handles may stick out past the body, as in the placeholders.

## Dough: straight down

Export 1200 x 1200, cut-out, centred.

| Slot | Shot | Size in frame |
| --- | --- | --- |
| `fold-disc` | A round of raw dough, thin at the edge | 83% of the width |
| `fold-filling` | A mound of filling only, no dough | 37% of the width |
| `fold-sealed` | A finished momo with 18 pleats swirling clockwise | 83% of the width |

**Warning:** the 18 pleats that fold in one by one are drawn in code, over `fold-disc`. A photographic disc under drawn pleats may look mismatched. Try these three last. Keep all three drawn if the mix looks wrong, because the scene works as it is.

## Styles

| Slot | Shot | Export |
| --- | --- | --- |
| `thali` | Empty round steel thali, straight down | 1600 x 1600, cut-out, plate fills 97% of the frame. The page tilts it, so do not photograph it at an angle |
| `style-steamed` | Three plain white momos | 1600 x 1200, cut-out |
| `style-fried` | Three golden fried momos | 1600 x 1200, cut-out |
| `style-tandoori` | Three orange-red momos with char marks | 1600 x 1200, cut-out |
| `style-kurkure` | Three momos in a rough, crunchy crumb | 1600 x 1200, cut-out |
| `style-afghani` | Three momos in white cream with pepper and herbs | 1600 x 1200, cut-out |

For all five: low side view, one momo in front and two behind it. The front one stands 94% down the frame, the back two 78% down. Keep the size and arrangement the same in every shot.

## Chutney and combos: straight down

Export 1600 x 1600, cut-out, with the plate or bowl filling 97% of the frame.

| Slot | Shot |
| --- | --- |
| `chutney-bowl` | Steel bowl of red chutney with seeds |
| `combo-solo` | Steel plate, 5 steamed momos, a glass of chai |
| `combo-toothpicks` | Plate with a yellow rim, 10 steamed momos, two chutneys, two toothpicks |
| `combo-fog` | Dark bowl of thukpa with 5 steamed momos |
| `combo-half` | Plate with a red rim, 5 tandoori momos on one side, 5 Afghani on the other |
| `combo-gali` | Large steel plate with all five styles in groups, chutney in the middle |

The combo plates roll as they slide, so avoid strong directional light and anything standing up from the plate.

## Full-frame scenes: not cut-out

| Slot | Shot | Export |
| --- | --- | --- |
| `shop-window` | Night view into a small, warm-lit momo shop. Steamer on the counter, one cook in a red cap | 2400 x 1350. Keep the steamer and cook between 19% and 60% across, because phones crop the rest. Keep the top third simple, left of the shelf: the fogged shop name sits there |
| `finale-tray` | A tray packed edge to edge with steamed momos, straight down | 2400 x 1350, no empty corner |
| `finale-lid` | The steamer lid from directly above, black knob in the middle | 1600 x 1600, **cut-out**, lid nearly fills the frame |

## After the images are in

- Look at each scene on desktop and phone.
- Check that the steamer closes without a gap or a jump.
- To check a change, use "Repeat the checks" in [handoff.md](handoff.md).
