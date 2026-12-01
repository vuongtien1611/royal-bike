const fs = require('fs');

function inspectSection4(file) {
  const css = fs.readFileSync(file, 'utf8');
  const p = css.indexOf('/* ==========================================================================\n   4. DIVERSE SCROLL REVEAL SYSTEM (V3)');
  const end = css.indexOf('/* ==========================================================================\n   5. PRODUCT CARDS & MICRO-INTERACTIONS', p);
  console.log('--- ' + file + ' Section 4: ---');
  console.log(css.slice(p, end));
}

inspectSection4('assets/animations.css');
