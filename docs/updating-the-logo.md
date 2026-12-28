# Updating the built-in logos

The Go logo and the gopher drawn in the center of the QR code are embedded as SVG markup: the Go logo in `assets/js/logo.js`, the gopher in `assets/js/gophers.js`.

They are not loaded from image files on purpose. PNG / JPEG / WebP exports render the SVG to an image first, and an SVG rendered this way cannot load external image files, so the logo would be missing.

The Go logo comes from the Go brand resources (<https://go.dev/brand>). The gopher has no separate source files: `assets/js/gophers.js` holds the drawings.

## When the Go logo shapes change

1. Open the new Go logo SVG file (any color; the color files differ only in the fill).
2. Update `assets/js/logo.js`:
   - `GO_PATHS`: the `d` attribute of each `<path>`, in the order they appear in the file.
   - `GO_BOX`: the bounding box of the shapes (x, y, width, height). The files have wide empty margins, so do not use the `viewBox`. One way to measure it: open the SVG in a browser and run `document.querySelector('svg').getBBox()` in the console.
3. If the proportions change, check that `GUIDE.clearSpace` in `assets/js/config.js` still gives a sensible gap.

## When the gopher changes

`assets/js/gophers.js` holds one SVG drawing per expression in `faces` (the key is the expression name, the value of `settings.gopherFace`; `normal` is the default and must stay). All drawings use the same 400 × 500 canvas and the same body, hands and feet, so they share `box`, the area they cover including the outlines.

To add or replace an expression:

1. Prepare the drawing as SVG in the same 400 × 500 canvas and copy the elements inside `<svg>…</svg>`, without `<title>`, comments or a `<style>` block. Write colors and strokes as attributes (`fill="…"`, `stroke="…"`), not classes: a `<style>` block would apply to every gopher on the page (the preview and the preset thumbnails).
2. Prefix any `id` (and the `url(#…)` that refers to it) with `gopher-<name>-` so that ids do not clash between expressions.
3. Add it to `faces` as one line, in the place where its button should appear in the picker.
4. Add `'gopher.<name>'` to every `locales/*.js` (the button tooltip). When removing an expression, delete the key and check the presets that use it (`gopherFace`).
5. If the drawing covers a different area, update `box`: open the SVG in a browser, run `document.querySelector('svg').getBBox()` in the console and add half the stroke width on each side.
6. Run `node tools/check.js`.

Use only artwork you are allowed to publish. The gopher design is CC BY 4.0 (credit Renée French); the credit is in the page footer and in `README.md`.

## Adding a Go logo color

For example, to add `teal`:

1. Add `teal: '#00758D'` to `COLORS` in `assets/js/logo.js`.
2. Add a button to `data-seg="logoColor"` in `index.html`:
   `<button data-v="teal"><i class="swatch"></i>Teal</button>`
   The chip gets its color from `COLORS` automatically (`app/main.js`). Brand color names are not translated.

The contrast check (`GUIDE.minContrast`) applies to new colors automatically.

## Checking

Open the page and check the preview, the preset thumbnails, and PNG and SVG downloads, with both the Go logo and the gopher (including an expression with clip paths, such as `angry`).

## How the brand book rules are handled

| Brand book | In the tool |
| --- | --- |
| 2.0 Clear space: nothing within the size of the "O" around the logo | Relaxed for QR codes (the full clear space leaves a large empty hole): warning when "Logo padding" is less than the logo height × `GUIDE.clearSpace` (0.25), or when dots are not removed behind the logo |
| 2.0.2 Do not choose a color that would render it difficult to read | Warning when the logo / background contrast is below `GUIDE.minContrast` (2:1). Not checked on a transparent background |
| 2.0.1 Acceptable logo use (black / blue / aqua on white, white / yellow / pink on black, white on gradient) | The presets use these combinations (white on Gopher Blue for "white on gradient"), plus a black logo on other light backgrounds (pale tints, Yellow), where it keeps a high contrast |
| 2.0.2 Do not stretch, modify or recolor the logo | The logo keeps its aspect ratio and is filled with one brand color |
| 2.0.2 Do not imply that Google is affiliated with or endorses your product | The footer states that the tool is not affiliated with or endorsed by Google or the Go project |
