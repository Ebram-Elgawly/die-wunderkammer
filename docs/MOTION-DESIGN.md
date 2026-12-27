# Motion Design — Creative Experience

Motion architecture for Die Wunderkammer. Native CSS, Intersection
Observer and the cross-document View Transitions API only. No animation
library, no new dependency, no tracker, no cookie.

## Principles

- Motion supports the Contemporary Wunderkammer identity: artistic,
  organic, playful, elegant — never a generic animation template.
- Content is fully visible without JavaScript. Hidden initial states
  exist only under `html.js`; an inline fallback in `BaseLayout`
  removes that class after 1.5 s if the motion script never runs, and
  the runtime reveals everything after 4 s as a safety net.
- Only `transform`, `opacity` and `clip-path` are animated.
- The native cursor is never replaced; the custom ring is decorative
  (`aria-hidden`, `pointer-events: none`, fine pointers only).

## Tokens

Defined in `src/styles/tokens.css`: `--duration-fast/base/slow/reveal`,
`--ease-out` (entrances), `--ease-in` (exits), `--ease-organic`
(playful overshoot). Reveal variants are tuned per page through
`--reveal-distance`, `--reveal-rotate` and `--reveal-duration` in
`src/styles/motion.css`.

## System pieces

| Piece | Implementation |
| --- | --- |
| Cinematic hero | CSS keyframes, staggered rise (transform only, so LCP paint is not delayed), image clip reveal, arch reveal, rotating dashed botanical ring, oversized outlined „Fundstück“ word, vertical label |
| Scroll reveals | `src/scripts/motion.ts` tags below-hero headings, eyebrows, cards, list items and figures; Intersection Observer (`threshold .12`) adds `.is-visible`; siblings stagger by 80 ms (max 5) |
| Image reveals | `data-reveal="image"`: clip-path inset + slight scale |
| Parallax | `[data-parallax]` factor; one passive scroll listener + rAF; transform via `--parallax` |
| Gallery | Homepage area images are real links; hover zoom, sheen sweep, cursor-aware drift (`--tilt-x/y`), editorial counters 01–04 |
| Custom cursor | 34 px clay ring, expands on links, becomes a filled „ENTDECKEN“ disc over linked images; lerp follow in rAF, stops when settled |
| Magnetic buttons | Max ±5 px via `--mx/--my`, resets on leave, click target never moves away |
| Micro-interactions | Button sheen, animated text-link arrows, nav underline (incl. focus), footer link slide, mobile menu link stagger, header shadow on scroll |
| Page transitions | `@view-transition { navigation: auto }`, root fade/slide, named header/footer continuity; browsers without support navigate normally; back/forward verified |
| Scroll progress | 3 px clay→marigold bar, `scaleX` from the same rAF scroll handler |
| Side label | Vertical „Die Wunderkammer — Ravensburg“, ≥90 rem only, fades in after scrolling |

## Page personalities

- Blumen & Sträuße: organic — larger distance, slight rotation.
- Hochzeitsfloristik: elegant — slower (980 ms), shorter distance.
- Trauerfloristik: restrained — opacity only, no movement, slower hero.
- Eventfloristik: dramatic horizontal clip reveal on images.
- Pflanzen & Accessoires: playful — rotation, discovery cursor.
- Über uns: typography-led text reveals.
- Impressum/Datenschutz: no reveal system at all; legal text is
  immediately readable.

## Accessibility

`prefers-reduced-motion: reduce` disables view transitions, parallax,
cursor, progress bar, hero/menu animation and all reveal transforms;
content is visible immediately. Keyboard focus states are unchanged
and visible; animation is never required to reach content. Target
WCAG 2.2 AA; axe scans in the phase report.

## Performance notes

One small module script, passive listeners, rAF-throttled scroll work,
no animation loops except the slowly rotating hero ring and the cursor
lerp while moving. Hero keyframes avoid `opacity: 0` starts so the
largest paint is not postponed (this measurably protected mobile LCP
in Lighthouse before/after runs; see ROADMAP).
