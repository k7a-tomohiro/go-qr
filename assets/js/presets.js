/*
 * Presets — the design presets shown under "Design presets".
 * How to add one: docs/adding-a-preset.md
 *
 * name : i18n key ("preset.*" in locales/*.js)
 * s    : settings that differ from DEFAULTS (config.js). Applying a preset first resets the style
 *        settings to DEFAULTS, then applies s.
 * Guidelines for presets:
 *   - Keep a dot / background contrast of 3:1 or more (the app warns below that).
 *   - Prefer dark dots on white or pale backgrounds. Only a few presets use a saturated background
 *     (Gopher Blue, Yellow), and only one uses inverted colors (light dots on black).
 *   - Every preset chooses its logo (logo / logoColor, or gopherFace for the gopher), since
 *     KEEP_KEYS does not keep them.
 *     Go logo colors follow the brand book (2.0.1): black / blue / aqua on white, white on blue,
 *     black on the other light backgrounds.
 *   - Go logo presets keep the DEFAULTS logo size and padding (enough clear space, see config.js
 *     GUIDE); gopher presets use logoSize 0.26 / logoPad 0.6, as the gopher has empty corners.
 */
(function(){
'use strict';
const QRG = window.QRG = window.QRG || {};
const {COLORS: C, pal} = QRG.config;

QRG.config.PRESETS = [
  /* White and pale backgrounds */
  {name: 'preset.standard', s: {
    moduleShape: 'square',
    eyeOuter: 'square', eyeInner: 'square', eyeFollow: true,
    colorMode: 'solid', fg: C.BLACK,
    bg: '#ffffff', bgRadius: 0,
    logo: 'go', logoColor: 'blue', plate: 'rounded',
  }},
  {name: 'preset.teal', s: {
    moduleShape: 'rounded', roundness: 0.5,
    eyeOuter: 'rounded', eyeInner: 'rounded', eyeFollow: false, eyeOuterColor: C.BLACK, eyeInnerColor: C.TEAL,
    colorMode: 'solid', fg: C.TEAL,
    bg: '#ffffff', bgRadius: 0.06,
    logo: 'go', logoColor: 'blue', plate: 'rounded',
  }},
  {name: 'preset.tint', s: {
    moduleShape: 'dot', dotScale: 0.9,
    eyeOuter: 'rounded', eyeInner: 'circle', eyeFollow: false, eyeOuterColor: C.BLACK, eyeInnerColor: C.TEAL,
    colorMode: 'solid', fg: C.TEAL,
    bg: C.BLUE_TINT, bgRadius: 0.08,
    logo: 'go', logoColor: 'blue', plate: 'rounded',
  }},
  {name: 'preset.colorful', s: {
    moduleShape: 'tile', dotScale: 0.84, roundness: 0.18,
    eyeOuter: 'rounded', eyeInner: 'rounded', eyeFollow: false, eyeOuterColor: C.BLACK, eyeInnerColor: C.FUCHSIA,
    colorMode: 'palette', ...pal('brand'),
    bg: '#ffffff', bgRadius: 0.06,
    logo: 'go', logoColor: 'blue', plate: 'rounded',
  }},
  {name: 'preset.fuchsia', s: {
    moduleShape: 'dot', dotScale: 0.92,
    eyeOuter: 'circle', eyeInner: 'circle', eyeFollow: false, eyeOuterColor: C.PURPLE, eyeInnerColor: C.FUCHSIA,
    colorMode: 'gradient', g1: C.PURPLE, g2: C.FUCHSIA, gradType: 'linear', gradAngle: 135,
    bg: '#ffffff', bgRadius: 0.08,
    logo: 'go', logoColor: 'fuchsia', plate: 'rounded',
  }},

  {name: 'preset.leaf', s: {
    moduleShape: 'rounded', roundness: 0.5,
    eyeOuter: 'leaf', eyeInner: 'leaf', eyeFollow: false, eyeOuterColor: C.TEAL, eyeInnerColor: C.FUCHSIA,
    colorMode: 'solid', fg: C.TEAL,
    bg: '#ffffff', bgRadius: 0.08,
    logo: 'go', logoColor: 'aqua', plate: 'rounded',
  }},

  {name: 'preset.columns', s: {
    moduleShape: 'vline', dotScale: 0.8,
    eyeOuter: 'rounded', eyeInner: 'rounded', eyeFollow: false, eyeOuterColor: C.PURPLE, eyeInnerColor: C.FUCHSIA,
    colorMode: 'gradient', g1: C.TEAL, g2: C.PURPLE, gradType: 'linear', gradAngle: 180,
    bg: '#ffffff', bgRadius: 0.06,
    logo: 'go', logoColor: 'blue', plate: 'rounded',
  }},

  {name: 'preset.lines', s: {
    moduleShape: 'hline', dotScale: 0.8,
    eyeOuter: 'rounded', eyeInner: 'rounded', eyeFollow: false, eyeOuterColor: C.PURPLE, eyeInnerColor: C.TEAL,
    colorMode: 'palette', pal0: C.TEAL, pal1: C.PURPLE, pal2: C.TEAL, pal3: C.PURPLE,
    bg: '#ffffff', bgRadius: 0.06,
    logo: 'go', logoColor: 'blue', plate: 'rounded',
  }},
  {name: 'preset.diamond', s: {
    moduleShape: 'diamond', dotScale: 1,
    eyeOuter: 'square', eyeInner: 'diamond', eyeFollow: true,
    colorMode: 'solid', fg: C.BLACK,
    bg: '#ffffff', bgRadius: 0.04,
    logo: 'go', logoColor: 'blue', plate: 'rounded',
  }},

  /* Colored backgrounds (Gopher Blue, Yellow): dark dots. Keep these few; most presets are light */
  {name: 'preset.gopherBlue', s: {
    moduleShape: 'rounded', roundness: 0.5,
    eyeOuter: 'rounded', eyeInner: 'rounded', eyeFollow: true,
    colorMode: 'solid', fg: C.BLACK,
    bg: C.BLUE, bgRadius: 0.08,
    logo: 'go', logoColor: 'white', plate: 'rounded',
  }},

  {name: 'preset.yellow', s: {
    moduleShape: 'dot', dotScale: 0.92,
    eyeOuter: 'circle', eyeInner: 'circle', eyeFollow: false, eyeOuterColor: C.FUCHSIA, eyeInnerColor: C.TEAL,
    colorMode: 'palette', pal0: C.BLACK, pal1: C.PURPLE, pal2: C.TEAL, pal3: C.FUCHSIA,
    bg: C.YELLOW, bgRadius: 0.08,
    logo: 'go', logoColor: 'black', plate: 'rounded',
  }},

  /* The gopher */
  {name: 'preset.gopher', s: {
    moduleShape: 'rounded', roundness: 0.5,
    eyeOuter: 'circle', eyeInner: 'circle', eyeFollow: true,
    colorMode: 'solid', fg: C.BLACK,
    bg: C.BLUE, bgRadius: 0.08,
    logo: 'gopher', gopherFace: 'normal', logoSize: 0.26, logoPad: 0.6, plate: 'rounded',
  }},
  {name: 'preset.gopherDots', s: {
    moduleShape: 'dot', dotScale: 0.9,
    eyeOuter: 'circle', eyeInner: 'circle', eyeFollow: false, eyeOuterColor: C.PURPLE, eyeInnerColor: C.FUCHSIA,
    colorMode: 'palette', ...pal('brand'),
    bg: '#ffffff', bgRadius: 0.08,
    logo: 'gopher', gopherFace: 'happy', logoSize: 0.26, logoPad: 0.6, plate: 'rounded',
  }},
  {name: 'preset.amoeba', s: {
    moduleShape: 'blob', dotScale: 0.95, blobNeck: 0.72, blobWobble: 0.8,
    eyeOuter: 'circle', eyeInner: 'circle', eyeFollow: true,
    colorMode: 'gradient', g1: C.TEAL, g2: C.PURPLE, gradType: 'linear', gradAngle: 135,
    bg: C.BLUE_TINT, bgRadius: 0.08,
    logo: 'gopher', gopherFace: 'think', logoSize: 0.26, logoPad: 0.6, plate: 'rounded',
  }},

  {name: 'preset.lemon', s: {
    moduleShape: 'rounded', roundness: 0.5,
    eyeOuter: 'circle', eyeInner: 'circle', eyeFollow: false, eyeOuterColor: C.PURPLE, eyeInnerColor: C.FUCHSIA,
    colorMode: 'gradient', g1: C.TEAL, g2: C.FUCHSIA, gradType: 'linear', gradAngle: 135,
    bg: C.YELLOW_TINT, bgRadius: 0.08,
    logo: 'gopher', gopherFace: 'sparkle', logoSize: 0.26, logoPad: 0.6, plate: 'rounded',
  }},

  /* Black background (light dots on dark = inverted; some older readers cannot scan this) */
  {name: 'preset.gradient', s: {
    moduleShape: 'rounded', roundness: 0.5,
    eyeOuter: 'rounded', eyeInner: 'rounded', eyeFollow: true,
    colorMode: 'gradient', g1: C.BLUE, g2: C.AQUA, gradType: 'linear', gradAngle: 180,
    bg: C.BLACK, bgRadius: 0.06,
    logo: 'go', logoColor: 'white', plate: 'rounded',
  }},

  /* Monochrome and transparent */
  {name: 'preset.mono', s: {
    moduleShape: 'square',
    eyeOuter: 'square', eyeInner: 'square', eyeFollow: true,
    colorMode: 'solid', fg: C.BLACK,
    bg: '#ffffff', bgRadius: 0,
    logo: 'go', logoColor: 'black', plate: 'square',
  }},
  {name: 'preset.transparent', s: {
    moduleShape: 'rounded', roundness: 0.5,
    eyeOuter: 'rounded', eyeInner: 'circle', eyeFollow: true,
    colorMode: 'solid', fg: C.INK,
    transparent: true, bgRadius: 0,
    logo: 'go', logoColor: 'black', plate: 'none',
  }},
];
})();
