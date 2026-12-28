/*
 * Warnings — checks shown under the preview. Messages are i18n keys ("warn.*" in locales/*.js).
 *
 *   A.warnings(res)   res = result of buildSVG(); returns translated messages
 *
 * Two groups:
 *   - Readability: dot / background contrast, inverted colors, logo coverage, logo near the finder
 *     patterns, rounded background corners, margin, light dots on a transparent background.
 *   - Frame text: contrast between the frame text and the color behind it.
 *   - Go logo guidelines (built-in Go logo only): clear space and logo / background contrast.
 *     The values are in config.js GUIDE (Go brand book 2.0 and 2.0.2, https://go.dev/brand).
 */
(function(){
'use strict';
const QRG = window.QRG;
const {t, render: R, config, logo: LOGO} = QRG;
const {GUIDE} = config;
const A = QRG.app, {S} = A;

// Share of the code that error correction can restore, in %
const ECC_CAPACITY = {L: 7, M: 15, Q: 25, H: 30};

A.warnings = res => {
  const {lum, contrast} = R;
  const w = [];
  const bg = S.transparent ? '#ffffff' : S.bg;

  /* Dot colors vs. background */
  let fgs = S.colorMode === 'solid' ? [S.fg]
          : S.colorMode === 'gradient' ? [S.g1, S.g2]
          : [S.pal0, S.pal1, S.pal2, S.pal3];
  if (!S.eyeFollow) fgs = fgs.concat([S.eyeOuterColor, S.eyeInnerColor]);
  const minC = Math.min(...fgs.map(c => contrast(c, bg)));
  if (fgs.some(c => lum(c) > lum(bg))) w.push(t('warn.inverted'));
  if (minC < 3) w.push(t('warn.contrast', {min: minC.toFixed(1)}));

  /* Logo */
  if (res.logo){
    if (S.excavate){
      const area = res.logo.r ? Math.PI * res.logo.r * res.logo.r : res.logo.pw * res.logo.ph;
      const pct = area / (res.n * res.n) * 100;
      const cap = ECC_CAPACITY[S.ecc];
      if (pct > cap*0.6){
        // At H (the highest level) the only remedy is a smaller logo
        const key = S.ecc === 'H' ? 'warn.logoCoverMax' : 'warn.logoCover';
        w.push(t(key, {pct: pct.toFixed(0), ecc: S.ecc, cap}));
      }
    }
    if (overlapsFinders(res.logo, res.n, +S.margin)) w.push(t('warn.logoFinder'));
    if (S.logo === 'go') w.push(...guideWarnings(res));
  }

  /* Background and margin */
  // Rounded background corners cut into the corner finder patterns when the margin is small
  const clipsFinders = S.bgRadius > 0 && S.margin < S.bgRadius * (S.margin*2 + res.n) * 0.3;
  if (!S.transparent && clipsFinders) w.push(t('warn.bgRadius'));
  if (S.margin < 2) w.push(t('warn.margin'));
  if (S.transparent && fgs.some(c => lum(c) > 0.6)) w.push(t('warn.transparentLight'));

  /* Frame text */
  const tc = QRG.frame.textColors(S);
  if (tc && contrast(tc[0], tc[1]) < 3) w.push(t('warn.frameText'));
  return w;
};

/* Whether the logo area (its plate, or the clear space when there is no plate) overlaps one of the
   three corner finder patterns, including their 1-module white separator (8 × 8 modules each).
   Checked with the real shape, so a wide logo such as the Go logo may reach far to the sides. */
function overlapsFinders(logo, n, m){
  const S8 = 8;
  const finders = [[m, m], [m + n - S8, m], [m, m + n - S8]];   // top-left corners: TL, TR, BL
  return finders.some(([fx, fy]) => {
    if (logo.r){ // circle: distance from the center to the nearest point of the square
      const nx = Math.max(fx, Math.min(logo.cx, fx + S8)), ny = Math.max(fy, Math.min(logo.cy, fy + S8));
      return Math.hypot(nx - logo.cx, ny - logo.cy) < logo.r;
    }
    return logo.px < fx + S8 && logo.px + logo.pw > fx && logo.py < fy + S8 && logo.py + logo.ph > fy;
  });
}

/* Go logo guideline checks */
function guideWarnings(res){
  const {contrast} = R;
  const w = [];

  // Clear space between the logo and the dots (GUIDE.clearSpace × logo height, rounded down to 0.1 module)
  const need = Math.floor(res.logo.lh * GUIDE.clearSpace * 10) / 10;
  const space = S.excavate ? +S.logoPad : 0;
  if (space < need) w.push(t('warn.guideSpace', {n: need.toFixed(1)}));

  // Logo color vs. what is behind it (not checked on a transparent background: the destination is unknown)
  const behind = S.plate !== 'none' && S.plateFill === 'custom' ? S.plateColor
               : S.transparent ? null : S.bg;
  if (behind && contrast(LOGO.COLORS[S.logoColor], behind) < GUIDE.minContrast) w.push(t('warn.guideContrast'));
  return w;
}
})();
