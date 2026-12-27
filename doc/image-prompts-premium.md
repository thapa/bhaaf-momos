# Premium image prompts

24 prompts for a new, high-end set of pictures, written on 2026-12-27 for **Nano Banana 3** and **ChatGPT (GPT Image 2.6)**. The pictures on the site come from these. They replace the street-stall look of the first set in [image-prompts.md](image-prompts.md). The logo stays as it is.

![The layout drawings for the new set](image-refs/premium/overview.jpg)

## The look

- **Steamer:** handmade bamboo baskets with a woven lid, based on the user's example, on a hammered copper pot.
- **Plates:** one handmade stoneware set. Dark clay and a rim of 18 pleats, the same number as the momo. Each plate has its own glaze.
- **Momos:** thinner skin, finer pleats and small closed tops, so they look folded by a chef.
- **Room:** deep red glazed tiles, dark stone, brass and copper.

| Plate | Glaze | Why |
| --- | --- | --- |
| `thali`, `combo-gali`, `chutney-bowl` | Matte black | Every momo style stands out on it |
| `combo-solo` | Deep red | White momos on the brand colour |
| `combo-toothpicks` | Mustard | The brand's second colour |
| `combo-fog` | Smoky blue-grey | Suits the name |
| `combo-half` | Half cream, half black | One side for each style |

## How to use this

1. Attach the pictures listed above the prompt, **in that order**. The prompts call them Image 1, Image 2 and so on. Files in `image-refs/premium/` are ready. "Your new ..." means a picture you made earlier in this list.
2. Paste the prompt.
3. Save the result as PNG in `raw-images/`, over the old one, with the name in the heading, for example `steamer-lid.png`.
4. Work from top to bottom, and approve each picture before moving on. Later ones copy earlier ones.

| Setting | Nano Banana 3 | ChatGPT |
| --- | --- | --- |
| Size | **4K**. The default is only 1K | The largest it offers |
| Shape | The ratio given with each prompt | Already in the prompt |
| Background | Transparent. Opaque for `finale-tray`, `shop-window`, `hero-wall` and `hero-wall-phone` | Already in the prompt |
| Model | `gemini-nano-banana-3` | In the API, `gpt-image-2.6-sunburst` |

**Use one tool for the whole set.** Nano Banana 3 is the better fit here, because it makes transparent pictures and goes up to 4K. The set on the site is 1254 to 1672 pixels wide.

### Check each result

- The outline matches the drawing: same place, same size, same angle.
- The background is really empty. A painted grey and white checkerboard is a fail.
- The tops of the momos are closed, not little rings.
- The plate has the same rim and clay as `thali`.
- There is no lettering, logo or watermark.

---

## Group 1: the bamboo steamer

Make these first. They stack on top of each other in the hero, so they must look like one real steamer.

### 1. `steamer-tier-full` (3:2 landscape)

This sets the look of the bamboo and the dough for everything after it. Make several and pick the best.

**Attach:** `image-refs/premium/steamer-tier-full.png`, then `image-refs/premium/bamboo-example.png`

```text
A photograph of one round bamboo steamer basket, packed with plump, freshly steamed white momos that rise above the rim.

Image 1 is a layout drawing. Keep its position, size, outline, camera angle and empty margins exactly, in a 3:2 landscape frame. Replace its flat colours with real materials. The rim must stay level.

Image 2 shows the kind of steamer I want. Take only its material, layered hoops and cane ties. Ignore its shape, angle, light and background.

Basket: pale honey-coloured bamboo, hand-planed, with fine grain and fibres, thin hoops layered at the rim and dark cane ties. Clean and beautifully made, the kind used in a high-end dim sum restaurant. Straight sides, no handles.
Momos: hand-folded by a skilled chef, with thin, slightly translucent wheat skin, a faint hint of the filling behind it, about 18 fine pleats and a small, closed twist on top. No open hole or ring at the top. Moist, never greasy. Each one is slightly different.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens. One large, soft window light from the upper left, a gentle warm fill from the right, true colours, everything sharp from front to back.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. No table, no cast shadow, no steam, no text, no logo, no watermark.
```

### 2. `steamer-lid` (3:2 landscape)

**Attach:** `image-refs/premium/steamer-lid.png`, then your new `steamer-tier-full`, then `image-refs/premium/bamboo-example.png`

```text
A photograph of the lid of a bamboo steamer. It belongs to the basket in Image 2.

Image 1 is a layout drawing. Keep its position, size, outline, camera angle and empty margins exactly, in a 3:2 landscape frame. Replace its flat colours with real materials. The lid must stay level, and look the right width to sit on the basket in Image 2.

Top: wide, thin strips of split bamboo woven in a neat herringbone, slightly domed, with a small cane loop in the middle as a handle. Image 3 shows the kind of weave I want. Ignore its shape, angle, light and background.
Sides: straight, with the same bamboo, hoops, cane ties and colour as Image 2.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens. One large, soft window light from the upper left, a gentle warm fill from the right, true colours, everything sharp from front to back.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. No table, no cast shadow, no steam, no text, no logo, no watermark.
```

### 3. `steamer-tier-empty` (3:2 landscape)

**Attach:** `image-refs/premium/steamer-tier-empty.png`, then your new `steamer-tier-full`

```text
A photograph of the bamboo steamer basket in Image 2, empty, with the momos taken out. Same bamboo, hoops, cane ties, light and colour.

Image 1 is a layout drawing. Keep its position, size, outline, camera angle and empty margins exactly, in a 3:2 landscape frame. Replace its flat colours with real materials. The rim must stay level.

Inside: a base of flat bamboo slats laid side by side with narrow gaps. The gaps show dark shadow, not the background. The slats are slightly damp from steam.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens. One large, soft window light from the upper left, a gentle warm fill from the right, true colours, everything sharp from front to back.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. No table, no cast shadow, no steam, no text, no logo, no watermark.
```

### 4. `steamer-pot` (3:2 landscape)

**Attach:** `image-refs/premium/steamer-pot.png`, then your new `steamer-tier-full`

```text
A photograph of a solid copper restaurant pot, full of clear water at a rolling boil. The bamboo basket in Image 2 will sit on its rim. Match the light and colour of Image 2.

Image 1 is a layout drawing. Keep its position, size, outline, camera angle and empty margins exactly, in a 3:2 landscape frame. Replace its flat colours with real materials. The rim must stay level, and the water must stay below it.

Pot: heavy copper, lightly hammered by hand, with a warm satin polish and a soft patina. A rolled rim and two small cast-brass handles with rivets. Broad, soft highlights only. No reflection of a room, a person or a camera.
Water: clear, with lively bubbles across the surface.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens. One large, soft window light from the upper left, a gentle warm fill from the right, true colours, everything sharp from front to back.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. No table, no cast shadow, no steam, no text, no logo, no watermark. No stove, no flame.
```

---

## Group 2: the plates

One potter, one clay, one shape. Every plate has a rim of 18 pleats, like the momo itself. Only the glaze changes. `thali` is the master, and every other plate copies it.

### 5. `thali` (1:1 square)

The master plate. Take your time with this one, because six other pictures copy it.

**Attach:** `image-refs/premium/thali.png`

```text
A photograph of one empty, handmade stoneware plate, seen from straight above, from a high-end restaurant.

Image 1 is a layout drawing. Keep the plate a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. No perspective and no tilt.

Clay: dark brown stoneware with fine iron flecks.
Rim: 18 shallow pleats that curve clockwise, pressed into the clay by hand like the pleats of a momo. They are only on the rim, and the outer edge stays a true circle.
Centre: smooth, flat and empty.
Glaze: matte black with a soft satin sheen. It pools darker in the grooves and turns thin and brown on the ridges. A narrow line of bare clay shows at the outer edge.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens, straight down. One very large, soft light directly above, even on all sides, because the plate turns on screen. True colours, everything sharp.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. No table, no cast shadow, no steam, no text, no logo, no watermark. No food, no reflection of a room, a person or a camera.
```

---

## Group 3: the five styles

Same three momos, same places. Only the surface changes.

### 6. `style-steamed` (4:3 landscape)

**Attach:** `image-refs/premium/style-steamed.png`, then your new `steamer-tier-full`

```text
A close, low photograph of three steamed momos: one in front, two behind it. They come from the basket in Image 2. Match their skin, pleats, light and colour.

Image 1 is a layout drawing. Keep its position, size, outline, camera angle and empty margins exactly, in a 4:3 landscape frame. Replace its flat colours with real materials.

Momos: hand-folded by a skilled chef, with thin, slightly translucent wheat skin, a faint hint of the filling behind it, about 18 fine pleats and a small, closed twist on top. No open hole or ring at the top. A light sheen of moisture, soft shadows inside the pleats.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens. One large, soft window light from the upper left, a gentle warm fill from the right, true colours, everything sharp from front to back.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. Only a small, soft contact shadow directly under each momo. No plate, no sauce, no garnish, no steam, no text, no watermark.
```

### 7. `style-fried` (4:3 landscape)

**Attach:** your new `style-steamed`, then `image-refs/premium/style-fried.png`

```text
Edit Image 1. Turn these three steamed momos into deep-fried ones. Image 2 is a drawing that only shows the kind of colour and coating.

Change only the surface: crisp, even, golden skin with fine blisters, a deeper brown along the edges of the pleats and a dry finish. A few flakes of sea salt.

Keep the shapes, pleats, closed tops, position, size, camera angle, light and empty margins of Image 1 exactly, in a 4:3 landscape frame.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. Only a small, soft contact shadow directly under each momo. No plate, no sauce, no garnish, no pool of oil. No text, no watermark.
```

### 8. `style-tandoori` (4:3 landscape)

**Attach:** your new `style-steamed`, then `image-refs/premium/style-tandoori.png`

```text
Edit Image 1. Turn these three steamed momos into tandoori momos from a clay oven. Image 2 is a drawing that only shows the kind of colour and coating.

Change only the surface: a deep brick-red marinade of yoghurt, chilli and spices, baked on and slightly dry. Fine, uneven char only on the raised pleats and the tops. A thin brush of melted butter and visible grains of spice. The skin still shows its pleats.

Keep the shapes, pleats, closed tops, position, size, camera angle, light and empty margins of Image 1 exactly, in a 4:3 landscape frame.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. Only a small, soft contact shadow directly under each momo. No skewers, no plate, no sauce, no garnish. No text, no watermark.
```

### 9. `style-kurkure` (4:3 landscape)

**Attach:** your new `style-steamed`, then `image-refs/premium/style-kurkure.png`

```text
Edit Image 1. Turn these three steamed momos into kurkure momos, with a light, very crisp crumb. Image 2 is a drawing that only shows the kind of colour and coating.

Change only the surface: a thin coat of fine, jagged golden crumbs with a few larger flakes, toasted darker at the tips, dry and airy. The shape and the twist on top can still be made out. It must not look like a pile of cornflakes.

Keep the shapes, pleats, closed tops, position, size, camera angle, light and empty margins of Image 1 exactly, in a 4:3 landscape frame.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. Only a small, soft contact shadow directly under each momo. No loose crumbs, no plate, no sauce. No text, no watermark.
```

### 10. `style-afghani` (4:3 landscape)

**Attach:** your new `style-steamed`, then `image-refs/premium/style-afghani.png`

```text
Edit Image 1. Turn these three steamed momos into Afghani momos in a white cream sauce. Image 2 is a drawing that only shows the kind of colour and coating.

Change only the surface: a silky, off-white sauce of cream, yoghurt and cashew, spooned over the top of each momo and running down in a few natural drips, with a thin pool of it underneath. Freshly cracked black pepper, a few drops of green herb oil and three or four tiny coriander leaves. Clean pleated skin shows below the sauce.

Keep the shapes, pleats, closed tops, position, size, camera angle, light and empty margins of Image 1 exactly, in a 4:3 landscape frame.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. Only a small, soft contact shadow directly under each momo. The pool stays inside the pool shape in Image 2. No plate, no spoon. No text, no watermark.
```

### 11. `fold-sealed` (1:1 square)

The tray and every combo copy this momo.

**Attach:** `image-refs/premium/fold-sealed.png`, then your new `style-steamed`

```text
A photograph of one finished momo from straight above, like the momos in Image 2. Match their skin, light and colour.

Image 1 is a layout drawing. Keep its position, size, outline, camera angle and empty margins exactly, in a square 1:1 frame. Replace its flat colours with real materials. Follow its pleat lines closely: 18 even pleats that swirl clockwise into a small, closed twist in the exact centre.

Skin: thin, matte and slightly translucent, with a faint hint of the filling, crisp pleat edges and soft shadows in the folds.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens, straight down. Soft light from the upper left, true colours, everything sharp.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. No table, no cast shadow, no steam, no text, no logo, no watermark. No plate, no flour.
```

---

## Group 4: chutney and combos

All seen from straight above.

### 12. `chutney-bowl` (1:1 square)

**Attach:** `image-refs/premium/chutney-bowl.png`, then your new `thali`

```text
A photograph of a round stoneware bowl full of red momo chutney, seen from straight above.

Image 1 is a layout drawing, seen from straight above. Keep the bowl a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. Keep the width of the rim. Replace the flat colours with real materials.

Bowl: from the same handmade set as the plate in Image 2: the same dark, iron-flecked stoneware, the same rim of 18 shallow pleats that curve clockwise, the same thin line of bare clay at the edge. Only the glaze changes: matte black, exactly as in Image 2.
Chutney: thick, slow-cooked red chilli and garlic, with chilli seeds, small soft flakes and a thin film of clear red oil at the edge. A strong, natural red, not orange and not neon.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens, straight down. One very large, soft light directly above, even on all sides, because the plate turns on screen. True colours, everything sharp.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Shadows only inside the bowl. Fully transparent background outside the bowl, clean edges. No napkin, no cutlery, no steam, no text, no logo, no watermark. No spoon, no momos.
```

### 13. `combo-solo` (1:1 square)

**Attach:** `image-refs/premium/combo-solo.png`, then your new `fold-sealed`, then your new `thali`

```text
A photograph of a red plate with five steamed momos and a cup of chai, seen from straight above.

Image 1 is a layout drawing, seen from straight above. Keep the plate a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. Keep the number and position of everything on it. Replace the flat colours with real materials.

Plate: from the same handmade set as the plate in Image 3: the same dark, iron-flecked stoneware, the same rim of 18 shallow pleats that curve clockwise, the same thin line of bare clay at the edge. Only the glaze changes: a deep, glossy red, close to #A3171B, pooling almost black in the grooves.
Food: exactly 5 steamed momos that look like Image 2. At the upper right, one small cup without a handle, made from the same dark clay, full of milky Indian chai with a little foam at the edge.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens, straight down. One very large, soft light directly above, even on all sides, because the plate turns on screen. True colours, everything sharp.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Shadows only on the plate itself. Fully transparent background outside the plate, clean edges. No napkin, no cutlery, no steam, no text, no logo, no watermark. No sauce, no garnish.
```

### 14. `combo-toothpicks` (1:1 square)

**Attach:** `image-refs/premium/combo-toothpicks.png`, then your new `fold-sealed`, then your new `thali`

```text
A photograph of a mustard-yellow plate with ten steamed momos and two chutneys, seen from straight above.

Image 1 is a layout drawing, seen from straight above. Keep the plate a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. Keep the number and position of everything on it. Replace the flat colours with real materials.

Plate: from the same handmade set as the plate in Image 3: the same dark, iron-flecked stoneware, the same rim of 18 shallow pleats that curve clockwise, the same thin line of bare clay at the edge. Only the glaze changes: a warm mustard yellow, close to #D9A01C, pooling to amber in the grooves.
Food: exactly 10 steamed momos in a ring, all like Image 2. In the middle, two small black bowls from the same set, one with red chilli chutney and one with green mint chutney. At the lower left, exactly 2 thin wooden picks.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens, straight down. One very large, soft light directly above, even on all sides, because the plate turns on screen. True colours, everything sharp.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Shadows only on the plate itself. Fully transparent background outside the plate, clean edges. No napkin, no cutlery, no steam, no text, no logo, no watermark. No garnish.
```

### 15. `combo-fog` (1:1 square)

**Attach:** `image-refs/premium/combo-fog.png`, then your new `fold-sealed`, then your new `thali`

```text
A photograph of a bowl of thukpa, a Himalayan noodle soup, with five momos in it, seen from straight above.

Image 1 is a layout drawing, seen from straight above. Keep the bowl a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. Keep the number and position of the momos. Replace the flat colours with real materials.

Bowl: from the same handmade set as the plate in Image 3: the same dark, iron-flecked stoneware, the same rim of 18 shallow pleats that curve clockwise, the same thin line of bare clay at the edge. Only the glaze changes: a smoky blue-grey, close to #5E6B73, pooling to ink blue in the grooves. It is a deep bowl instead of a plate.
Food: a clear, amber broth with small drops of chilli oil, fine wheat noodles folded neatly, thinly sliced spring onion and a few rings of red chilli. Exactly 5 steamed momos that look like Image 2 rest in it, half above the broth.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens, straight down. One very large, soft light directly above, even on all sides, because the plate turns on screen. True colours, everything sharp.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Shadows only inside the bowl. Fully transparent background outside the bowl, clean edges. No napkin, no cutlery, no steam, no text, no logo, no watermark. No spoon, no chopsticks.
```

### 16. `combo-half` (1:1 square)

**Attach:** `image-refs/premium/combo-half.png`, then your new `fold-sealed`, then your new `thali`, then your new `style-tandoori`, then your new `style-afghani`

```text
A photograph of a two-colour plate, half tandoori momos and half Afghani momos, seen from straight above.

Image 1 is a layout drawing, seen from straight above. Keep the plate a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. Keep the number and position of everything on it. Replace the flat colours with real materials.

Plate: from the same handmade set as the plate in Image 3: the same dark, iron-flecked stoneware, the same rim of 18 shallow pleats that curve clockwise, the same thin line of bare clay at the edge. Only the glaze changes: the plate was dipped twice. The left half is a warm cream, close to #F1E5D0. The right half is matte black. They meet in one straight, slightly soft line down the middle.
Food: on the cream half, exactly 5 tandoori momos with the surface in Image 4. On the black half, exactly 5 Afghani momos with the sauce and pepper in Image 5. Image 2 shows the shape and pleats of each momo from above. The line down the middle stays empty.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens, straight down. One very large, soft light directly above, even on all sides, because the plate turns on screen. True colours, everything sharp.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Shadows only on the plate itself. Fully transparent background outside the plate, clean edges. No napkin, no cutlery, no steam, no text, no logo, no watermark. No extra sauce.
```

### 17. `combo-gali` (1:1 square)

**Attach:** `image-refs/premium/combo-gali.png`, then your new `fold-sealed`, then your new `thali`, then your new `style-fried`, then your new `style-tandoori`, then your new `style-kurkure`, then your new `style-afghani`

```text
A photograph of a large black plate with fifteen momos in five styles, seen from straight above.

Image 1 is a layout drawing, seen from straight above. Keep the plate a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. Keep the number and position of everything on it. Replace the flat colours with real materials.

Plate: from the same handmade set as the plate in Image 3: the same dark, iron-flecked stoneware, the same rim of 18 shallow pleats that curve clockwise, the same thin line of bare clay at the edge. Only the glaze changes: matte black, exactly as in Image 3.
Food: five groups of exactly 3 momos, with one small black bowl of red chutney in the centre. Clockwise from the top: steamed, fried (Image 4), tandoori (Image 5), kurkure (Image 6), Afghani (Image 7). Image 2 shows the steamed momo, and the shape and pleats of all of them from above. Leave a little empty plate between the groups.

Shot like a page from a fine-dining cookbook: medium-format camera, 100 mm macro lens, straight down. One very large, soft light directly above, even on all sides, because the plate turns on screen. True colours, everything sharp.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Shadows only on the plate itself. Fully transparent background outside the plate, clean edges. No napkin, no cutlery, no steam, no text, no logo, no watermark. No garnish.
```

---

## Group 5: the big scenes

The bamboo, copper and red tiles meet here.

### 18. `finale-tray` (16:9 landscape)

**Attach:** `image-refs/premium/finale-tray.png`, then your new `fold-sealed`, then your new `steamer-tier-empty`

```text
An overhead photograph that fills the whole frame with freshly steamed white momos on a bamboo steaming tray. Every momo looks like the one in Image 2.

Image 1 is a layout drawing. Keep its staggered rows, straight down, with momos running off all four sides of a 16:9 landscape frame. No empty corner. Replace the flat colours with real materials.

Tray: flat bamboo slats like the base in Image 3, damp from steam, with dark gaps between them. They show only in the small spaces between the momos.
Momos: each one slightly different and turned a different way.

Shot like a page from a fine-dining cookbook: medium-format camera, straight down. Soft light from the upper left, natural shadows between the momos, true colours, sharp from edge to edge.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

No steam, no hands, no sauce, no garnish, no text, no logo, no watermark.
```

### 19. `finale-lid` (1:1 square)

**Attach:** `image-refs/premium/finale-lid.png`, then your new `steamer-lid`

```text
A photograph of the bamboo steamer lid in Image 2, seen from straight above. Same bamboo, weave, hoops, cane ties, handle and colour.

Image 1 is a layout drawing. Keep the lid a perfect circle, centred, the same size as in Image 1, nearly touching the edges of a square 1:1 frame. No perspective and no tilt. Replace the flat colours with real materials.

Rim: several thin hoops, one inside the other, held by four dark cane ties.
Centre: wide, thin strips of split bamboo in a neat herringbone weave, with a small cane loop in the exact middle.

Shot straight down with a medium-format camera and a 100 mm macro lens. One very large, soft light directly above, true colours, everything sharp.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. No table, no cast shadow, no steam, no text, no logo, no watermark.
```

### 20. `hero-wall` (16:9 landscape)

The present one is good and works with bamboo. This version removes the chips in the tiles and swaps the steel trim for brass, to match the copper pot.

**Attach:** `raw-images/hero-wall.png`

```text
Edit Image 1 into a more refined version of the same place: the open kitchen of a small, high-end momo restaurant at night. Straight on, from just above counter height, in a 16:9 landscape frame.

Keep exactly: the back edge of the counter is one level line 68% of the way down. Above it is only wall. Below it is only counter top, reaching the bottom edge.

Wall: large, square, hand-glazed tiles in deep red, #C4161C, with thin, dark, even joints. The glaze varies softly from tile to tile. No chips, holes or cracks. Slightly out of focus.
Counter: one slab of honed, black-brown stone with a very fine grain, matte, dry and clean. A thin brass trim along the back edge instead of steel.

Light: one soft light from the upper left. The wall is brightest left of centre and falls to dark red at the right side and in the corners. No part of the wall is brighter than #D01A20. No glare, no white reflections, no visible lamp.

Large cream letters and a steamer will be added later, so leave the wall and counter completely empty. No people, no food, no pots, no shelves, no steam, no text, no logo, no watermark.
```

### 21. `hero-wall-phone` (9:16 portrait)

Only needed if you make a new `hero-wall`.

**Attach:** `raw-images/hero-wall-phone.png`, then your new `hero-wall`

```text
Make a tall version of the photograph in Image 2, for a phone screen. Same wall, same counter, same brass trim, same light, same camera height. Image 1 only shows the layout.

Keep exactly, in a 9:16 portrait frame: the back edge of the counter is one level line 54% of the way down. Above it is only wall, about four tiles across. Below it is only dark counter top, reaching the bottom edge.

Match the tiles, joints, stone, focus and shadows of Image 2. No part of the wall is brighter than #D01A20. The counter stays almost black-brown all the way down, because small cream text sits on it.

Leave everything empty. No people, no food, no pots, no steam, no text, no logo, no watermark.
```

### 22. `shop-window` (16:9 landscape)

The site adds its own fog and lettering on top. If you kept the old backdrop, attach `raw-images/hero-wall.png` as the last picture.

**Attach:** `image-refs/premium/shop-window.png`, then your new `steamer-tier-full`, then your new `steamer-lid`, then your new `steamer-pot`, then your new `hero-wall`

```text
A night photograph looking straight into the open kitchen of a small, high-end momo restaurant in Punjab, India.

Image 1 is a layout drawing. Keep its layout in a 16:9 landscape frame. Replace its flat colours with real materials.

Steamer: on the counter, between 16% and 42% across. Two closed bamboo baskets with a woven lid, on a copper pot. Images 2, 3 and 4 show these parts.
Cook: one person just to its right, ending by 60% across, in a cream chef's jacket and a black cap. They are turned towards the steamer, in half shadow, with the face not clearly visible.
Shelf: on the far right, with four glass jars of chutney and spices.
Wall and counter: the deep red glazed tiles, dark stone and brass trim of Image 5. The upper third, left of the shelf, is plain wall with only three small copper pendant lamps.

Light: warm and low, from the three lamps, with deep shadows and a calm, late-evening feel. Medium-format camera, 50 mm lens, sharp and clear air.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

No glass reflections, no fog, no steam, no customers, no signs, no lettering, no logo, no watermark.
```

---

## Group 6: the dough, optional

The folding pleats are drawn in code over these two. The pictures on the site now are fine, so only replace them if the new momos make them look out of place.

### 23. `fold-disc` (1:1 square)

**Attach:** `image-refs/premium/fold-disc.png`, then your new `fold-sealed`

```text
A photograph of one thin round of fresh momo dough, rolled by hand, seen from straight above. Match the dough and light of Image 2.

Image 1 is a layout drawing. Keep its position, size, outline, camera angle and empty margins exactly, in a square 1:1 frame. Replace its flat colours with real materials.

Dough: smooth, matte and pale cream, thinner towards the edge, with a light dusting of flour and very faint rolling marks. Keep the surface plain and even.

Shot straight down with a medium-format camera and a 100 mm macro lens. Soft light from the upper left, true colours, everything sharp.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. No table, no cast shadow, no steam, no text, no logo, no watermark. No filling, no rolling pin, no board, no loose flour.
```

### 24. `fold-filling` (1:1 square)

**Attach:** `image-refs/premium/fold-filling.png`, then your new `fold-disc`

```text
A photograph of one small, low mound of fresh vegetable momo filling, seen from straight above. Match the light of Image 2.

Image 1 is a layout drawing. Keep its position, size, outline, camera angle and empty margins exactly, in a square 1:1 frame. Replace its flat colours with real materials. The mound is small and centred. Do not enlarge it.

Filling: cabbage, carrot, spring onion and ginger, cut very fine by hand, lightly seasoned and just moist, in clear, fresh colours.

Shot straight down with a medium-format camera and a 100 mm macro lens. Soft light from the upper left, true colours, everything sharp.
It must look like a real photograph: natural texture and small handmade differences. No plastic shine, no airbrushing, no 3D-render look.

Fully transparent background, clean edges. No table, no cast shadow, no steam, no text, no logo, no watermark. No dough, no bowl, no spoon.
```

---

## If a result is not right

Attach the drawing or the approved picture first, then your result.

**It moved or changed size.** Attach the drawing, then the result:

```text
Image 1 is the layout drawing. Image 2 is your last result. Move and scale the object in Image 2 so its outline matches Image 1 exactly. Change nothing else. Keep the background as it is.
```

**The plate does not match the set.** Attach `thali`, then the result:

```text
Image 1 is the master plate. In Image 2, change only the plate so its clay, its rim of 18 clockwise pleats and its bare edge match Image 1. Keep the glaze colour of Image 2, the size of the plate, and all the food exactly as they are.
```

**The momos look fake or have ring-shaped tops.** Attach the result alone:

```text
Keep the number, position and size of the momos in Image 1. Make them look like a real photograph of hand-folded dumplings: thinner, slightly translucent skin, finer and less regular pleats, less shine, and a small, closed twist on top instead of a ring. Change nothing else.
```

## Putting a new one on the site

The user made all 24 on 2026-12-27 and they are on the site. To replace one, save it over the old file in `raw-images/` and follow [slots.md](slots.md).

If a photo fails to load, its drawn placeholder shows instead. Those drawings, in `src/lib/art.ts`, still show the old metal steamer and plates.

## Sources

- [Gemini image generation](https://ai.google.dev/gemini-api/docs/image-generation) and [Nano Banana 3 on Google Cloud](https://docs.cloud.google.com/gemini/platform/models/guides/gemini-nano-banana-3): sizes, transparency and reference pictures
- [OpenAI image prompting guide](https://developers.openai.com/api/docs/guides/image-prompting): GPT Image 2.6 and transparency

The drawings come from `node .qa/refs-premium.mjs`. `node .qa/stack-premium.mjs` checks that the steamer parts stack with the site's own offsets.
