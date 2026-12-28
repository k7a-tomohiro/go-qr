# Adding a design preset

1. Add an entry to `QRG.config.PRESETS` in `assets/js/presets.js`:

   ```js
   {name: 'preset.forest', s: {
     moduleShape: 'dot', dotScale: 0.9,
     eyeOuter: 'circle', eyeInner: 'circle', eyeFollow: true,
     colorMode: 'solid', fg: C.TEAL,
     bg: C.BLUE_TINT, bgRadius: 0.08,
     logo: 'go', logoColor: 'blue', plate: 'rounded',
   }},
   ```

   - `name` is an i18n key.
   - `s` only needs the settings that differ from `DEFAULTS` (`assets/js/config.js`). When a preset is applied, the style settings are reset to `DEFAULTS` first and then `s` is applied.
   - Settings listed in `KEEP_KEYS` (content, output size, file name, …) are never changed by presets.
   - Set `logo` (`'go'` / `'gopher'`) and, for the Go logo, `logoColor` in every preset, choosing a combination the Go brand book allows (2.0.1): black, blue or aqua on white; white on blue; black on light backgrounds. Prefer dark dots on white or pale backgrounds; keep saturated backgrounds few (only one preset uses inverted colors). For the gopher, also set `gopherFace` (an expression name from `assets/js/gophers.js`, such as `'happy'`) and `logoSize: 0.26, logoPad: 0.6, plate: 'rounded'`. Go logo presets keep the default size and padding so they have enough clear space.
   - Colors used in several places can be added to `COLORS` in `config.js` and written as `C.<NAME>`. `...pal('brand')` sets the four palette colors.
   - The order in the list is the order on screen.
2. Add `'preset.forest'` to every file in `locales/` (19 languages).
3. Run `node tools/check.js`. It reports missing preset names and misspelled setting names.
4. Open the page, select the preset, check that no warning appears under the preview (except the inverted-colors warning on purpose), and scan the result with a phone camera.

Keep enough contrast between the dots and the background (the app warns below 3:1).
