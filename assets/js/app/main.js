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

/* Start */
$('#text').placeholder = t('content.placeholder');
A.updateLogoUI();
A.syncControls();
A.renderPreview();
A.renderPresets();

// For debugging from the browser console
window.qrApp = {buildSVG: A.build, makeQR: R.makeQR, PRESETS: config.PRESETS, DEFAULTS: config.DEFAULTS};
})();
