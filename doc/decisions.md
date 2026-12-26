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
| "Twelve minutes. No peeking." stays | It is the one joke kept, because the Peek button answers it. "Lift the lid." is the tagline |
| "From" prices in headings are worked out from the menu | They cannot fall out of step with `site.ts` |

## Differences from the build prompt

- Most headings and the length of three scenes changed after the review (above).

- Hero steamer is 44 units wide and the lid lifts 19vh (13vh on phones), so the name stays readable.
- Fold count is 27 units, so two digits fit on screen.
- The steamer closes first, then the twelve minutes count with the lid shut. The ticks ring the lid, not the knob.
- Counter plates are 31 units. The finale lid is 66% of the shorter screen side.
- The fog canvas runs at half resolution, to keep wiping cheap.
