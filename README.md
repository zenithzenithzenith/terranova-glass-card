# Terranova — liquid glass card

**Live demo:** https://zenithzenithzenith.github.io/terranova-glass-card/

A single-screen landing page: a full-bleed video plays behind a frosted card that
shows a live, refracted view of the footage. The card is redrawn every frame into
a canvas, then displaced through an SVG turbulence filter with a separate
chromatic-displacement pass for the R, G and B channels, so the glass edge
splits light like real optics. A full-screen slide-in menu sits on top, with
focus handling and `inert` for the page behind it.

The brand is fictional; the page is a self-contained demo of the effect.

## Run

```bash
node serve.mjs          # http://127.0.0.1:3000
```

`serve.mjs` is a zero-dependency Node static server; `PORT` and `HOST` are
optional. Opening `index.html` directly also works, but serving it keeps the
canvas/video pairing in the same origin, which is where the effect is tuned.

No build step, no network requests at runtime.

## Structure

| File | Role |
| --- | --- |
| `index.html` | markup, the SVG filter (`#liquid-glass-refraction`), video element |
| `styles.css` | layout, the card surface, the `filter: url(#liquid-glass-refraction)` wiring, responsive rules |
| `glass-card.js` | per-frame canvas redraw of the video cropped to the card rect |
| `ui.js` | full-screen menu: open/close, Escape, focus management, `inert` background |
| `bg.mp4` | background footage |
| `fonts/inter-var.woff2` | Inter variable font, served locally |

## Fonts

Inter (SIL OFL 1.1) replaces the originally hot-linked Helvetica Neue Light, a
commercial typeface served from a site without a redistribution license. The
variable font covers weights 100–900, so the original light setting is preserved.

## License

Code is MIT — see [LICENSE](LICENSE).

Third-party components, fonts and the background footage are covered separately
in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). The clip is not MIT-licensed;
if you fork this, supply your own footage.
