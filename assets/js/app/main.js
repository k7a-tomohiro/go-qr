/*
 * Main — language switching and start-up. Loaded last of the app/*.js files.
 */
(function(){
'use strict';
const QRG = window.QRG;
const {t, i18n, config, render: R} = QRG;
const A = QRG.app, {$} = A;

/* Language: texts in index.html are filled by i18n.js; texts built here are redrawn on change */
i18n.mountSwitcher($('#lang'));
document.addEventListener('qrg:langchange', () => {
  $('#lang').value = i18n.lang;
  $('#text').placeholder = t('content.placeholder');
  $('#frameText').placeholder = t('frame.defaultText');
  nameFaces();
  A.updateFormatUI();
  A.updateLogoUI();
  A.renderPreview();
  A.renderPresets();
});

/* Go logo color chips: fill each chip with its color from logo.js */
A.$$('[data-seg="logoColor"] button').forEach(b => {
  b.querySelector('.swatch').style.setProperty('--sw', QRG.logo.COLORS[b.dataset.v]);
});

/* Gopher expression picker: one button per expression, showing the drawing. The names are
   gopher.<name> in the locales and are shown as the tooltip. */
const faceSeg = $('[data-seg="gopherFace"]');
const {box} = QRG.gophers;
for (const face of QRG.logo.FACES){
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.v = face;
  b.innerHTML = `<svg viewBox="${box.x} ${box.y} ${box.w} ${box.h}" aria-hidden="true">${QRG.gophers.faces[face]}</svg>`;
  faceSeg.append(b);
}
const nameFaces = () => faceSeg.querySelectorAll('button').forEach(b => {
  b.title = t('gopher.' + b.dataset.v);
  b.setAttribute('aria-label', b.title);
});
nameFaces();

/* Frame style buttons: "none" plus one per frame.js style, each with a small drawing */
const frameSeg = $('[data-seg="frame"]');
const frameThumb = style => {
  const o = {frame: style, frameColor: '#374151', frameTextColor: '#ffffff', bg: '#ffffff', transparent: false, frameIcon: true};
  const L = QRG.frame.layout(o, 100);
  return `<svg viewBox="0 0 ${L.W} ${L.H}" aria-hidden="true">${QRG.frame.markup(L, o, 'SCAN', 0, A.measureText)}` +
    `<rect x="${L.qx}" y="${L.qy}" width="100" height="100" fill="#d1d5db"/></svg>`;
};
for (const style of ['none', ...QRG.frame.styles]){
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.v = style;
  b.innerHTML = (style === 'none' ? '' : frameThumb(style)) + `<span data-i18n="frame.${style}"></span>`;
  frameSeg.append(b);
}
i18n.apply(frameSeg);

/* Frame font buttons, each shown in its own font */
const fontSeg = $('[data-seg="frameFont"]');
for (const [key, family] of Object.entries(QRG.frame.fonts)){
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.v = key;
  b.style.fontFamily = family;
  b.style.fontWeight = '700';
  b.innerHTML = `<span data-i18n="font.${key}"></span>`;
  fontSeg.append(b);
}
i18n.apply(fontSeg);

/* Start */
$('#text').placeholder = t('content.placeholder');
$('#frameText').placeholder = t('frame.defaultText');
A.updateLogoUI();
A.syncControls();
A.renderPreview();
A.renderPresets();

// For debugging from the browser console
window.qrApp = {buildSVG: A.build, makeQR: R.makeQR, PRESETS: config.PRESETS, DEFAULTS: config.DEFAULTS};
})();
