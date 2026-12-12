# Third-party notices

The MIT license in `LICENSE` covers the source written for this project:
`index.html`, `styles.css`, `ui.js`, `glass-card.js` and `serve.mjs` — the
liquid-glass card, the SVG refraction filter, the video re-draw loop and the
full-screen menu.

## Fonts

| Font | File | License |
| --- | --- | --- |
| Inter (variable, latin subset) | `fonts/inter-var.woff2` | OFL 1.1, see `fonts/OFL-Inter.txt` |

The page originally hot-linked **Helvetica Neue Light** from
`db.onlinewebfonts.com`. That is a commercial Monotype typeface distributed there
without a license, so it was removed and replaced with a locally served Inter
variable font (OFL, weights 100–900, so the original light weight still works).

## Media

`bg.mp4` — the loop behind the glass card — was generated for this repository
with an AI video model and is released under the same MIT terms as the code: a
24 fps, 1920×1080 studio render of an iridescent glass sphere with a twisted
band orbiting it, on a pale grey-green seam. The rendered take is 10 s and does
not close on itself, so the loop is built as forward-plus-reversed playback
(≈20 s) — the motion turns around instead of snapping back to frame 1. Audio is
stripped; the element is muted.
