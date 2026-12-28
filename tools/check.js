/*
 * Consistency check for maintainers (not used by the page). Run from the project folder:
 *
 *   node tools/check.js
 *
 * Checks that
 *   - every locales/*.js file has exactly the same keys as en.js, with the same {placeholders}
 *   - every locale is loaded in index.html and listed in ORDER in assets/js/i18n.js
 *   - every preset name (presets.js) and every data-i18n key in index.html exists in en.js
 *   - every preset only uses known settings (config.js DEFAULTS)
 *   - every gopher expression (gophers.js) has a name in en.js, and presets / DEFAULTS use known ones
 * Prints the problems found and exits with code 1 if there are any.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const problems = [];

// The scripts register themselves on window.QRG; run them with a minimal window object
global.window = {};
const run = f => new Function('window', 'QRG', read(f))(window, window.QRG = window.QRG || {});

const codes = fs.readdirSync(path.join(root, 'locales')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
codes.forEach(c => run(`locales/${c}.js`));
run('assets/js/gophers.js');
run('assets/js/logo.js');
run('assets/js/config.js');
run('assets/js/presets.js');
const {locales, config, logo} = window.QRG;

/* Locales */
const en = locales.en.messages;
const placeholders = s => (s.match(/\{\w+\}/g) || []).sort().join(' ');
const index = read('index.html');
const order = (read('assets/js/i18n.js').match(/const ORDER = \[([^\]]*)\]/) || [])[1] || '';

for (const c of codes){
  const loc = locales[c];
  if (!loc){ problems.push(`locales/${c}.js: does not register QRG.locales['${c}']`); continue; }
  const m = loc.messages;
  for (const k of Object.keys(en)){
    if (!(k in m)) problems.push(`${c}: missing key ${k}`);
    else if (placeholders(m[k]) !== placeholders(en[k])) problems.push(`${c}: placeholders differ in ${k}`);
  }
  for (const k of Object.keys(m)) if (!(k in en)) problems.push(`${c}: key not in en.js: ${k}`);
  if (!index.includes(`src="locales/${c}.js"`)) problems.push(`${c}: not loaded in index.html`);
  if (!order.includes(`'${c}'`)) problems.push(`${c}: not listed in ORDER in assets/js/i18n.js`);
}

/* Keys used by index.html and presets.js */
for (const [, k] of index.matchAll(/data-i18n(?:-title|-aria)?="([^"]+)"/g)){
  if (!(k in en)) problems.push(`index.html: unknown i18n key ${k}`);
}
for (const p of config.PRESETS){
  if (!(p.name in en)) problems.push(`presets.js: no text for ${p.name} in en.js`);
  for (const k of Object.keys(p.s)) if (!(k in config.DEFAULTS)) problems.push(`presets.js: ${p.name} uses unknown setting ${k}`);
}

/* Gopher expressions */
for (const f of logo.FACES) if (!(`gopher.${f}` in en)) problems.push(`en.js: no name for gopher expression ${f} (gopher.${f})`);
for (const k of Object.keys(en)){
  if (k.startsWith('gopher.') && !logo.FACES.includes(k.slice(7))) problems.push(`en.js: ${k} is not in gophers.js`);
}
for (const p of [{name: 'DEFAULTS', s: config.DEFAULTS}, ...config.PRESETS]){
  if ('gopherFace' in p.s && !logo.FACES.includes(p.s.gopherFace)) problems.push(`${p.name}: unknown gopherFace ${p.s.gopherFace}`);
}

if (problems.length){
  console.log(problems.join('\n'));
  console.log(`\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`OK: ${codes.length} locales, ${Object.keys(en).length} keys, ${config.PRESETS.length} presets, ${logo.FACES.length} gopher expressions`);
