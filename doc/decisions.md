# Decisions

All dated 2026-12-26. Made while building, without separate approval, unless noted.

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

## Differences from the build prompt

- Hero steamer is 44 units wide and the lid lifts 19vh (13vh on phones), so the name stays readable.
- Fold count is 27 units, so two digits fit on screen.
- The steamer closes first, then the twelve minutes count with the lid shut. The ticks ring the lid, not the knob.
- Counter plates are 31 units. The finale lid is 66% of the shorter screen side.
- The fog canvas runs at half resolution, to keep wiping cheap.
