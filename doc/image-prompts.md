# Image prompts

> The user asked for a more premium set on 2026-12-27. Those pictures are on the site now, so use [image-prompts-premium.md](image-prompts-premium.md) for any new one. This file describes the first set. Its logo prompts are still current.

26 prompts for the Bhaaf site, written for **Nano Banana 3** and **ChatGPT (GPT Image 2.6)**. The same prompt works in both. Images 1 to 22 were made by the user on 2026-12-26 and are on the site. The [hero background](#group-6-the-hero-background) and the [logo](#group-7-the-logo) followed on 2026-12-27.

## How to use this

1. Attach the pictures listed above the prompt, **in that order**. The prompts call them Image 1, Image 2 and so on.
2. Paste the prompt.
3. Save the result as PNG in `clients/bhaaf-momos/raw-images/`, named after the slot, for example `steamer-lid.png`.
4. Work from top to bottom. Later images copy the look of earlier ones, so approve each one before moving on.

**Image 1 is always our own drawing**, from [image-refs/](image-refs/). It fixes the position, size and angle, so the photo drops into the animation without adjustment. Do not skip it.

| Setting | Nano Banana 3 | ChatGPT |
| --- | --- | --- |
| Shape | Pick the ratio given with each prompt | Already in the prompt |
| Size | 2K | The largest it offers |
| Background | Transparent for cut-outs, opaque for `shop-window`, `finale-tray`, `hero-wall`, `hero-wall-phone` and the logo | Already in the prompt |
| Model | `gemini-nano-banana-3` | In the API, `gpt-image-2.6-sunburst`, the one OpenAI suggests for precise edits |

**Pick one tool and stay with it** for the whole set, or at least for each group. Two tools will give two kinds of metal and dough.

### Check each result

- The background is really empty. A painted grey and white checkerboard is a fail.
- The outline matches the drawing: same place, same size, same angle.
- There is no lettering, logo or watermark.

If the object has moved or changed size, send this with the result and the drawing attached:

```text
Image 1 is the layout drawing. Image 2 is your last result. Move and scale the object in Image 2 so its outline matches Image 1 exactly. Change nothing else. Keep the fully transparent background.
```

---

## Group 1: the steamer

The most important four. They stack on top of each other on screen, so they must look like one real steamer.

### 1. `steamer-tier-full` (3:2)

This one sets the look of the metal and the momos for everything after it.

**Attach:** `image-refs/steamer-tier-full.png`

```text
Turn Image 1, a flat drawing, into a real photograph of the same object. It shows one round aluminium steamer tier with a loop handle on each side, packed with plump, hand-pleated white momos that rise above the rim.

Keep exactly: the position, size, outline, camera angle (slightly above the rim) and empty margins of Image 1, in a 3:2 landscape frame. The rim must stay level.

Look: lightly used street-stall aluminium with fine brushed marks and small dents, clean and not mirror-polished. Thin, slightly translucent steamed dough with soft pleats and a small twisted knot on top, moist but not greasy. Soft daylight from the upper left, neutral white balance, everything in sharp focus.

Fully transparent background, clean edges. No table, no cast shadow, no steam, no text, no logo, no watermark.
```

### 2. `steamer-lid` (3:2)

**Attach:** `image-refs/steamer-lid.png`, then your approved `steamer-tier-full.png`

```text
Turn Image 1, a flat drawing, into a real photograph of the same object: a domed aluminium steamer lid with a round black knob and one small vent hole. Image 2 is a finished photo of a tier from the same steamer. Match its metal, wear, light and colour exactly.

Keep exactly: the position, size, outline, camera angle and empty margins of Image 1, in a 3:2 landscape frame. The rim must stay level, and must look the right width to sit on the tier in Image 2.

Soft daylight from the upper left, with one broad, soft highlight on the dome. No reflections of a room, a person or a camera. Everything in sharp focus.

Fully transparent background, clean edges. No table, no cast shadow, no steam, no text, no logo, no watermark.
```

### 3. `steamer-tier-empty` (3:2)

**Attach:** `image-refs/steamer-tier-empty.png`, then `steamer-tier-full.png`

```text
Turn Image 1, a flat drawing, into a real photograph of the same object: an empty round aluminium steamer tier with a perforated base and a loop handle on each side. It is the same tier as in Image 2, without the momos. Match the metal, wear, handles, light and colour of Image 2 exactly.

Keep exactly: the position, size, outline, camera angle and empty margins of Image 1, in a 3:2 landscape frame. The rim must stay level. Show rows of small round holes in the base, lightly shining with oil.

Soft daylight from the upper left, everything in sharp focus.

Fully transparent background around the tier, clean edges. The base inside the tier stays solid metal. No food, no table, no cast shadow, no steam, no text, no logo, no watermark.
```

### 4. `steamer-pot` (3:2)

**Attach:** `image-refs/steamer-pot.png`, then `steamer-tier-full.png`

```text
Turn Image 1, a flat drawing, into a real photograph of the same object: the deep aluminium base pot of a steamer, with a loop handle on each side, full of clear water at a rolling boil. It belongs to the same steamer as the tier in Image 2. Match its metal, wear, handles, light and colour exactly.

Keep exactly: the position, size, outline, camera angle and empty margins of Image 1, in a 3:2 landscape frame. The rim must stay level and the water must stay below it, with lively bubbles across the surface.

Soft daylight from the upper left, everything in sharp focus.

Fully transparent background, clean edges. No stove, no flame, no table, no cast shadow, no steam, no text, no logo, no watermark.
```

---

## Group 2: the five styles

All five sit on one turning plate, so size and arrangement must be identical. Only the coating changes.

### 5. `style-steamed` (4:3)

**Attach:** `image-refs/style-steamed.png`, then `steamer-tier-full.png`

```text
Turn Image 1, a flat drawing, into a real food photograph of the same three momos: one in front, two behind it. Image 2 shows finished momos from the same shop. Match their dough, pleats, light and colour.

Keep exactly: the position, size, outline, low side camera angle and empty margins of Image 1, in a 4:3 landscape frame.

Look: plump steamed dumplings with thin, slightly translucent white dough, soft pleats that gather into a small twisted knot, and a light sheen of moisture. Soft daylight from the upper left, everything in sharp focus.

Fully transparent background, clean edges. Only a small, soft contact shadow directly under each momo. No plate, no sauce, no garnish, no steam, no text, no watermark.
```

### 6. `style-fried` (4:3)

**Attach:** `image-refs/style-fried.png`, then `style-steamed.png`

```text
Edit Image 2: turn these three steamed momos into deep-fried ones. Image 1 is the layout drawing and shows the colour to aim for.

Change only the surface: crisp golden-brown dough with fine blisters, darker edges along the pleats and a dry, light shine of oil.

Keep exactly: the shapes, pleats, position, size, camera angle, light and empty margins of Image 2, in a 4:3 landscape frame.

Fully transparent background, clean edges. Only a small, soft contact shadow directly under each momo. No plate, no sauce, no garnish, no text, no watermark.
```

### 7. `style-tandoori` (4:3)

**Attach:** `image-refs/style-tandoori.png`, then `style-steamed.png`

```text
Edit Image 2: turn these three steamed momos into tandoori momos. Image 1 is the layout drawing and shows the colour to aim for.

Change only the surface: a deep orange-red tandoori marinade baked onto the dough, with uneven black char marks from the grill, visible spice grains and a slight shine of butter.

Keep exactly: the shapes, pleats, position, size, camera angle, light and empty margins of Image 2, in a 4:3 landscape frame.

Fully transparent background, clean edges. Only a small, soft contact shadow directly under each momo. No skewers, no plate, no sauce, no garnish, no text, no watermark.
```

### 8. `style-kurkure` (4:3)

**Attach:** `image-refs/style-kurkure.png`, then `style-steamed.png`

```text
Edit Image 2: turn these three steamed momos into kurkure momos, the Indian street-food style with a thick, crunchy crumb coating. Image 1 is the layout drawing and shows the colour to aim for.

Change only the surface: a rough, jagged coating of golden-orange cornflake crumbs over the whole momo, with irregular flakes, darker toasted tips and a dry, crisp finish. The coating may stand out slightly from the original outline. The knots on top can still be made out.

Keep exactly: the position, size, camera angle, light and empty margins of Image 2, in a 4:3 landscape frame.

Fully transparent background, clean edges. Only a small, soft contact shadow directly under each momo. No loose crumbs, no plate, no sauce, no text, no watermark.
```

### 9. `style-afghani` (4:3)

**Attach:** `image-refs/style-afghani.png`, then `style-steamed.png`

```text
Edit Image 2: turn these three steamed momos into Afghani momos, covered in a thick white cream sauce. Image 1 is the layout drawing.

Change only the surface: glossy off-white cream and yoghurt sauce poured over the top of each momo and running down in uneven drips, a thin pool of the same sauce underneath, coarse black pepper and a little chopped fresh coriander. Some of the pleated dough still shows below the drips.

Keep exactly: the position, size, camera angle, light and empty margins of Image 2, in a 4:3 landscape frame. The sauce pool stays inside the pool shape in Image 1.

Fully transparent background, clean edges. No plate, no spoon, no text, no watermark.
```

### 10. `thali` (1:1)

The site tilts this plate in 3D, so it must be photographed from straight above.

**Attach:** `image-refs/thali.png`, then `steamer-tier-full.png`

```text
Turn Image 1, a flat drawing, into a real photograph of the same object: one large, empty, round Indian steel thali with a raised rim, seen from straight above. Match the light and colour temperature of Image 2, with slightly smoother, brighter steel.

Keep exactly: a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. No perspective and no tilt.

Look: used but clean stainless steel with fine circular brushing and a few hairline scratches. Soft, even light from above with gentle highlights and no strong direction, because the plate turns on screen. No reflections of a room, a person or a camera.

Fully transparent background, clean edges. Empty plate, no food, no cast shadow, no text, no logo, no watermark.
```

---

## Group 3: big scenes

### 11. `fold-sealed` (1:1)

Make this before the tray and the combos. They all copy this momo.

**Attach:** `image-refs/fold-sealed.png`, then `style-steamed.png`

```text
Turn Image 1, a flat drawing, into a real photograph of the same object: one round, hand-pleated momo seen from straight above. Match the dough, light and colour of the momos in Image 2.

Keep exactly: the position, size, round outline and empty margins of Image 1, in a square 1:1 frame. Follow the pleat lines in Image 1 closely: 18 even pleats that swirl clockwise into a small twisted knot in the exact centre.

Look: thin, matte, slightly translucent white dough with soft shadows inside each pleat. Soft daylight from the upper left, everything in sharp focus.

Fully transparent background, clean edges. No plate, no flour, no cast shadow, no text, no watermark.
```

### 12. `finale-tray` (16:9, solid background)

**Attach:** `image-refs/finale-tray.png`, then `fold-sealed.png`

```text
A real overhead photograph of a wide aluminium steamer tray packed edge to edge with freshly steamed white momos. Image 1 is the layout drawing. Every momo looks like the one in Image 2.

Keep the arrangement of Image 1: straight down, staggered rows, momos running off all four sides of a 16:9 landscape frame, with small gaps where the perforated metal shows. No empty corner.

Look: each momo is slightly different and turned a different way, with thin, moist dough and soft pleats. Soft light from the upper left, warm white balance, natural shadows between the momos, sharp focus from edge to edge.

Fill the whole frame. No steam, no hands, no sauce, no garnish, no text, no logo, no watermark.
```

### 13. `finale-lid` (1:1)

**Attach:** `image-refs/finale-lid.png`, then `steamer-lid.png`

```text
Turn Image 1, a flat drawing, into a real photograph of the same object: a round aluminium steamer lid seen from straight above, with a round black knob in the exact centre and one small vent hole. It is the same lid as in Image 2. Match its metal, wear and colour.

Keep exactly: a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. No perspective and no tilt.

Look: fine circular brushing that spreads out from the knob, a rolled rim and a few small dents. Soft, even light from above. No reflections of a room, a person or a camera.

Fully transparent background, clean edges. No table, no cast shadow, no steam, no text, no logo, no watermark.
```

### 14. `shop-window` (16:9, solid background)

The site adds its own fog and lettering on top, so the photo needs a sharp, clear view.

**Attach:** `image-refs/shop-window.png`, then `steamer-tier-full.png`, then `steamer-lid.png`

```text
A real night photograph looking straight into a tiny momo shop in a small town in Punjab, India. Image 1 is the layout drawing. Images 2 and 3 show parts of the steamer that stands on the counter.

Keep the layout of Image 1, in a 16:9 landscape frame: a tall, closed aluminium steamer on the counter, between 16% and 42% across. One cook just to its right, ending by 60% across, wearing a plain red cap and dark clothes, turned towards the steamer, in half shadow, with the face not clearly visible. A shelf with a few jars of chutney and spices on the far right.

The upper third, left of the shelf, is a plain, warm-lit tiled wall with only three bare hanging bulbs. The bottom quarter is the dark front of the counter with a steel edge.

Look: warm tungsten light, deep amber and brown tones, real and slightly worn surfaces, a quiet working shop. Sharp, clear air. No glass reflections, no fog, no steam, no customers, no signs, no lettering, no logo, no watermark.
```

---

## Group 4: chutney and combos

All seen from straight above. The combo plates roll across the screen, so the light must have no strong direction.

### 15. `chutney-bowl` (1:1)

**Attach:** `image-refs/chutney-bowl.png`, then `thali.png`

```text
Turn Image 1, a flat drawing, into a real photograph of the same object: a round steel bowl full of bright red momo chutney, seen from straight above. Match the steel and light of Image 2.

Keep exactly: a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. Keep the width of the steel rim.

Look: thick, glossy red chilli and garlic chutney with visible chilli seeds, small flakes and a thin film of oil. Strong natural red, not orange and not neon. Soft, even light from above, everything in sharp focus.

Fully transparent background, clean edges. No spoon, no momos, no cast shadow, no text, no watermark.
```

### 16. `combo-solo` (1:1)

**Attach:** `image-refs/combo-solo.png`, then `fold-sealed.png`, then `thali.png`

```text
Turn Image 1, a flat drawing, into a real photograph seen from straight above: a round steel plate with exactly 5 steamed momos and one small glass of milky Indian chai at the upper right. The momos look like Image 2. The plate looks like Image 3.

Keep exactly: the plate as a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. Keep the number and positions of the momos and the chai.

Soft, even light from above with no strong direction, everything in sharp focus. Shadows only on the plate itself.

Fully transparent background outside the plate, clean edges. No sauce, no garnish, no napkin, no text, no logo, no watermark.
```

### 17. `combo-toothpicks` (1:1)

**Attach:** `image-refs/combo-toothpicks.png`, then `fold-sealed.png`

```text
Turn Image 1, a flat drawing, into a real photograph seen from straight above: a round off-white enamel plate with a bright yellow rim. On it, exactly 10 steamed momos in a ring, two small steel bowls in the middle, one with red chilli chutney and one with green mint chutney, and exactly 2 wooden toothpicks at the lower left. The momos look like Image 2.

Keep exactly: the plate as a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. Keep the number and positions of everything on it.

Look: old-style Indian enamelware with one or two tiny chips on the rim. Soft, even light from above with no strong direction, everything in sharp focus. Shadows only on the plate itself.

Fully transparent background outside the plate, clean edges. No garnish, no text, no logo, no watermark.
```

### 18. `combo-fog` (1:1)

**Attach:** `image-refs/combo-fog.png`, then `fold-sealed.png`

```text
Turn Image 1, a flat drawing, into a real photograph seen from straight above: a round, dark blue-grey ceramic bowl of thukpa, a Himalayan noodle soup, with exactly 5 steamed momos resting in it. The momos look like Image 2.

Keep exactly: the bowl as a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. Keep the number and positions of the momos.

Look: clear orange-brown broth with small drops of oil, loose wheat noodles, sliced spring onion and thin rings of red chilli. Soft, even light from above with no strong direction, everything in sharp focus. Shadows only inside the bowl.

Fully transparent background outside the bowl, clean edges. No spoon, no chopsticks, no steam, no text, no logo, no watermark.
```

### 19. `combo-half` (1:1)

**Attach:** `image-refs/combo-half.png`, then `fold-sealed.png`, then `style-tandoori.png`, then `style-afghani.png`

```text
Turn Image 1, a flat drawing, into a real photograph seen from straight above: a round off-white enamel plate with a red rim. On the left half, exactly 5 tandoori momos. On the right half, exactly 5 Afghani momos in white cream sauce with black pepper and coriander. A clear strip of empty plate runs down the middle.

Image 2 shows the shape and pleats of each momo from above. Image 3 shows the tandoori surface. Image 4 shows the Afghani surface.

Keep exactly: the plate as a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. Keep the number and positions of the momos. Leave out the dotted line.

Soft, even light from above with no strong direction, everything in sharp focus. Shadows only on the plate itself.

Fully transparent background outside the plate, clean edges. No extra sauce, no text, no logo, no watermark.
```

### 20. `combo-gali` (1:1)

**Attach:** `image-refs/combo-gali.png`, then `fold-sealed.png`, `thali.png`, `style-fried.png`, `style-tandoori.png`, `style-kurkure.png`, `style-afghani.png`

```text
Turn Image 1, a flat drawing, into a real photograph seen from straight above: a large round steel thali with 15 momos in five groups of exactly 3, and one small steel bowl of red chutney in the centre.

Clockwise from the top: steamed (white), fried (golden), tandoori (orange-red with char marks), kurkure (rough golden crumb), Afghani (white cream with pepper and herbs). Image 2 shows the shape and pleats of each momo from above. Image 3 shows the plate. Images 4, 5, 6 and 7 show the fried, tandoori, kurkure and Afghani surfaces, in that order.

Keep exactly: the plate as a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. Keep the number and positions of the momos, with a little empty steel between the groups.

Soft, even light from above with no strong direction, everything in sharp focus. Shadows only on the plate itself.

Fully transparent background outside the plate, clean edges. No garnish, no text, no logo, no watermark.
```

---

## Group 5: the dough, optional

The 18 folding pleats are drawn in code and move over these images. A photo underneath may not match them. Leave these two until last, and keep the drawings if the mix looks wrong.

### 21. `fold-disc` (1:1)

**Attach:** `image-refs/fold-disc.png`, then `fold-sealed.png`

```text
Turn Image 1, a flat drawing, into a real photograph of the same object: one thin round of raw momo dough, rolled by hand, seen from straight above. Match the dough colour and light of Image 2.

Keep exactly: the position, size, outline and empty margins of Image 1, in a square 1:1 frame.

Look: smooth, matte, pale cream dough, a little thinner at the edge, with a light dusting of flour and very faint rolling marks. Keep the surface plain and even. Soft daylight from the upper left, everything in sharp focus.

Fully transparent background, clean edges. No filling, no rolling pin, no board, no loose flour, no cast shadow, no text, no watermark.
```

### 22. `fold-filling` (1:1)

**Attach:** `image-refs/fold-filling.png`, then `fold-disc.png`

```text
Turn Image 1, a flat drawing, into a real photograph of the same object: one small, low mound of raw vegetable momo filling, seen from straight above. Match the light of Image 2.

Keep exactly: the position, size, round outline and wide empty margins of Image 1, in a square 1:1 frame. The mound is small and centred. Do not enlarge it.

Look: finely chopped cabbage, carrot, spring onion and onion, lightly seasoned and just moist. Soft daylight from the upper left, everything in sharp focus.

Fully transparent background, clean edges. No dough, no bowl, no spoon, no cast shadow, no text, no watermark.
```

---

## Group 6: the hero background

Made by the user on 2026-12-27.

### 23. `hero-wall` (16:9)

**Attach:** `image-refs/hero-wall.png`

```text
Turn Image 1, a rough mock-up, into a real photograph of the same place: the empty counter of a small street momo shop in Punjab, with a tiled wall behind it, seen straight on from just above counter height.

Keep exactly, in a 16:9 landscape frame: the back edge of the counter is one level line 68% of the way down, with a thin steel trim. Above it is only wall. Below it is only counter top, reaching the bottom edge.

Wall: large square glazed tiles in deep red, #C4161C, hand-laid, with thin dark joints, slight colour changes from tile to tile and a few small chips. Slightly out of focus.
Counter: dark, almost black-brown painted wood with fine scratches, dry and clean. Sharper towards the camera.

Light: one soft light from the upper left. The wall is brightest left of centre and falls to dark red at the right side and in the corners. No part of the wall is brighter than #D01A20. No glare, no white reflections, no visible lamp.

Large cream letters and a steamer will be added later, so leave the wall and the counter completely empty. No people, no food, no pots, no shelves, no steam, no text, no logo, no watermark.
```

### 24. `hero-wall-phone` (9:16)

**Attach:** `image-refs/hero-wall-phone.png`, then your approved `hero-wall.png`

```text
Make a tall version of the photograph in Image 2, for a phone screen. It is the same wall, the same counter, the same light and the same camera height. Image 1 is a rough mock-up that shows only the layout.

Keep exactly, in a 9:16 portrait frame: the back edge of the counter is one level line 54% of the way down, with a thin steel trim. Above it is only wall, about four tiles across. Below it is only dark counter top, reaching the bottom edge.

Match the tile colour, joints, wear, focus and shadows of Image 2. No part of the wall is brighter than #D01A20. The counter stays almost black-brown all the way down, because small cream text sits on it.

Leave everything empty. No people, no food, no pots, no steam, no text, no logo, no watermark.
```

---

## Group 7: the logo

Made by the user on 2026-12-27. It replaced two different symbols: a burst of 18 lines in the header and a side-on momo in the browser tab.

Do not ask for the Punjabi name ਭਾਫ਼ in the picture. Image tools often misspell Gurmukhi. The site sets it in a real font.

### 25. `logo` (3:2)

**Attach:** `raw-images/style-steamed.png`

```text
Design a flat logo for BHAAF, a street momo shop in Punjab, India. Bhaaf means steam. The logo is a symbol on the left and the name on the right.

Symbol: one plump momo seen from the side, based on the front momo in Image 1. Draw it as a single solid shape with a wide, soft, flat-bottomed body. Four thick curved cuts mark the pleats. They sweep up from the body and gather into the twisted knot on top. The knot does not end: it keeps turning and leaves the top as one short, thick curl of steam. Momo and steam are one continuous shape.

It must still be clear at 24 pixels wide, so use few parts, thick shapes and wide gaps. No thin lines.

Name: BHAAF, in capitals, spelled B, H, A, A, F. Very heavy rounded sans-serif letters with soft corners and tight, even spacing, like a hand-painted Indian shop sign made neat. The letters are as tall as the body of the momo and sit on the same baseline. The steam rises above them.

Colour: one flat cream, #FFF7EC, on a plain flat red background, #C4161C. Nothing else.

3:2 landscape frame, logo centred, filling about 70% of the width. Clean vector-style edges. No gradient, no shadow, no outline, no texture, no 3D, no circle or badge around it, no plate, no chopsticks, no face, no tagline, no other text, no mock-up, no watermark.
```

### 26. `logo-symbol` (1:1)

The clean version, for tracing into an SVG. Make this once you have approved the logo.

**Attach:** your approved `logo.png`

```text
Image 1 is an approved logo. Give me its symbol alone, the momo with its curl of steam, without the name.

Copy the shape exactly: the same outline, the same cuts, the same curl. Change only the colours: solid black, #000000, on a plain white background, #FFFFFF.

Square 1:1 frame, symbol centred, filling 80% of the height. Perfectly flat, with sharp, clean edges. No grey, no gradient, no shadow, no text, no watermark.
```

### Check the logo

- Shrink it to the size of a browser tab icon. It should still be a momo, not a garlic bulb, an onion or a flame.
- BHAAF has two As.
- There are exactly two colours.

If it looks like garlic or an onion, send this with the result attached:

```text
Make the body of the momo in Image 1 a third wider and lower, with a flatter bottom, and make the pleats curve to the right as they rise. Change nothing else.
```

---

## When they are done

Put the files in `clients/bhaaf-momos/raw-images/`. Then follow [slots.md](slots.md) to put them on the site.

Try the first group on its own before making the rest. If the four steamer parts stack cleanly on the page, the method works.

## Sources

- [Gemini image generation guide](https://ai.google.dev/gemini-api/docs/image-generation): Nano Banana 3 transparency, ratios, sizes and reference images
- [OpenAI image prompting guide](https://developers.openai.com/api/docs/guides/image-prompting): GPT Image 2.6 transparency and editing advice

The drawings in `image-refs/` come from `node .qa/refs.mjs`, which reads the last build. The two hero mock-ups come from `.qa/plate.mjs` and `.qa/refs-logo.mjs`.
