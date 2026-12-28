/*
 * Config — brand colors, color palettes, default settings and logo guideline values.
 * Design presets are in presets.js; the built-in logos are in logo.js.
 * Brand colors: section 2.1 of the Go brand book (https://go.dev/brand).
 */
(function(){
'use strict';
const QRG = window.QRG = window.QRG || {};

/* Named colors used by DEFAULTS, the palettes and the presets (written as C.<NAME>) */
const COLORS = {
  /* Go brand palette (brand book 2.1), complete for reference: GRAY and COOL_GRAY are not used yet */
  BLUE:       '#00ADD8',   // Gopher Blue (primary)
  LIGHT_BLUE: '#5DC9E2',   // Light Blue (primary)
  AQUA:       '#00A29C',   // Aqua (primary)
  BLACK:      '#000000',   // Black (primary)
  FUCHSIA:    '#CE3262',   // Fuchsia (secondary)
  YELLOW:     '#FDDD00',   // Yellow (secondary)
  TEAL:       '#00758D',   // "more colors"
  GRAY:       '#555759',   // "more colors"
  PURPLE:     '#402B56',   // "more colors"
  COOL_GRAY:  '#DBD9D6',   // "more colors"

  /* Readability: QR dots need a contrast of 3:1 or more with the background (app/warnings.js).
     On white, Gopher Blue (2.6:1) and Light Blue (1.9:1) are too light for dots, so they are used as
     backgrounds (with black dots), as dots on black, or in the darker variants below. */
  INK: '#202224',      // near-black for the default dots and finder patterns

  /* Not in the brand book: brighter dot colors for the "brand" palette, derived from brand colors
     just enough to stay at 3:1 or more on white */
  BLUE_M: '#0090BA',   // Gopher Blue, slightly deepened (3.7:1)
  VIOLET: '#9466C2',   // Purple, lightened (4.3:1)

  /* Light background tints */
  BLUE_TINT:   '#E8F7FB',
  YELLOW_TINT: '#FFF8CC',
};
const C = COLORS;

/* Palettes for the "Palette (random)" fill. Each has exactly 4 colors (pal0–pal3). */
const PALETTES = {
  brand:      [C.BLUE_M, C.FUCHSIA, C.VIOLET, C.AQUA],   // for white backgrounds: four bright, distinct hues
  brandLight: [C.BLUE, C.LIGHT_BLUE, C.YELLOW, C.AQUA],   // for dark backgrounds
  mono:       ['#111111', '#3a3a3a', '#555555', '#262626'],
};
const pal = key => ({pal0: PALETTES[key][0], pal1: PALETTES[key][1], pal2: PALETTES[key][2], pal3: PALETTES[key][3]});

/* Every setting and its initial value. The settings file (export / import) uses the same keys. */
const DEFAULTS = {
  // Content
  text: 'https://go.dev/',
  ecc: 'H',                     // error correction: L / M / Q / H
  // Dots
  moduleShape: 'square',        // square / rounded / dot / tile / diamond / hline / vline / blob
  roundness: 0.5,
  dotScale: 0.86,
  blobNeck: 0.7,
  blobWobble: 0.6,
  // Finder patterns
  eyeOuter: 'square',           // square / rounded / circle / leaf
  eyeInner: 'square',           // square / rounded / circle / leaf / diamond
  eyeFollow: false,             // true = same fill as the dots
  eyeOuterColor: C.INK,
  eyeInnerColor: C.INK,
  // Color
  colorMode: 'solid',           // solid / gradient / palette
  fg: C.INK,
  g1: C.TEAL,
  g2: C.PURPLE,
  gradType: 'linear',           // linear / radial
  gradAngle: 135,
  ...pal('brand'),
  seed: 1,                      // palette shuffle
  bg: '#ffffff',
  transparent: false,
  bgRadius: 0,
  margin: 4,                    // quiet zone, in modules
  // Logo
  logo: 'go',                   // go / gopher (logo.js), custom (uploaded image), none
  logoColor: 'blue',            // Go logo color: blue / lightBlue / aqua / black / white / yellow / fuchsia
  gopherFace: 'normal',         // gopher expression: a key of gophers.js faces (logo.js FACES)
  showZone: false,
  logoSize: 0.28,               // longer side of the logo, as a share of the code width
  plate: 'rounded',             // none / square / rounded / circle
  plateFill: 'none',            // none / bg / custom
  plateColor: '#ffffff',
  logoPad: 1,
  excavate: true,               // remove dots behind the logo
  // Frame (only when the user picks one; presets never set these)
  frame: 'none',                // none, or a style in render/frame.js STYLES
  frameText: '',                // empty = the translated "Scan me" (frame.defaultText)
  frameColor: C.INK,
  frameTextColor: '#ffffff',
  frameIcon: true,              // small scan icon next to the text (some styles never show it)
  frameFont: 'sans',            // a key of render/frame.js FONTS
  // Export
  exportSize: 1024,
  exportFormat: 'png',          // png / jpeg / webp / svg
  filename: 'go-qr',
};

/* Settings that presets leave untouched ("Reset" keeps only the content).
   "logo", "logoColor" and "gopherFace" are not listed: presets choose the logo that suits them. */
const KEEP_KEYS = ['text', 'ecc', 'exportSize', 'exportFormat', 'filename', 'seed', 'showZone',
  'frame', 'frameText', 'frameColor', 'frameTextColor', 'frameIcon', 'frameFont'];

/* Go logo guideline values (brand book 2.0 / 2.0.2) used for warnings in app/warnings.js */
const GUIDE = {
  // Clear space, as a share of the logo height. The brand book asks for the size of the "O"
  // (about the logo height) around the logo on a page; inside a QR code that leaves a large empty
  // hole, so only a smaller gap from the dots is required here (1 module for a typical URL).
  clearSpace: 0.25,
  // "Do not choose a color that would render it difficult to read": minimum logo / background contrast.
  // 2:1 still allows the brand book's own examples (Gopher Blue on white is 2.6:1).
  minContrast: 2,
};

QRG.config = {
  id: 'go-qr',             // localStorage prefix and settings-file signature
  overlayColor: C.FUCHSIA, // preview-only guides
  COLORS, PALETTES, DEFAULTS, KEEP_KEYS, GUIDE, pal,
  PRESETS: [],             // filled by presets.js
};
})();
