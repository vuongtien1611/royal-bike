const fs = require('fs');

function updateAnimations(filePath) {
  let css = fs.readFileSync(filePath, 'utf8');

  // 1. Hero Slider transition: 1000ms
  css = css.replace(
    /transition:\s*opacity\s+700ms[^\n]+,\s*transform\s+700ms[^\n!]+!important;/g,
    'transition: opacity 1000ms cubic-bezier(0.22, 1, 0.36, 1), transform 1000ms cubic-bezier(0.22, 1, 0.36, 1) !important;'
  );

  // 2. Section Headers: 800ms
  css = css.replace(
    /html\.has-reveal\s+\[data-reveal="fade-up"\]\s*\{[\s\S]*?transition:\s*opacity\s+[0-9.]+s[^\n]+,\s*transform\s+[0-9.]+s[^\n;]+;/g,
    `html.has-reveal [data-reveal="fade-up"] {
  transform: translateY(22px);
  transition: opacity 800ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 800ms cubic-bezier(0.22, 1, 0.36, 1);`
  );

  // 3. Category Grid Cards: 900ms
  css = css.replace(
    /html\.has-reveal\s+\[data-reveal="reveal-left"\]\s*\{[\s\S]*?transition:\s*opacity\s+[0-9.]+s[^\n]+,\s*transform\s+[0-9.]+s[^\n;]+;/g,
    `html.has-reveal [data-reveal="reveal-left"] {
  transform: translateX(-24px) scale(0.98);
  transition: opacity 900ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 900ms cubic-bezier(0.22, 1, 0.36, 1);`
  );

  css = css.replace(
    /html\.has-reveal\s+\[data-reveal="reveal-right"\]\s*\{[\s\S]*?transition:\s*opacity\s+[0-9.]+s[^\n]+,\s*transform\s+[0-9.]+s[^\n;]+;/g,
    `html.has-reveal [data-reveal="reveal-right"] {
  transform: translateX(24px) scale(0.98);
  transition: opacity 900ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 900ms cubic-bezier(0.22, 1, 0.36, 1);`
  );

  // 4. Thumbnail Mask Reveal: 1100ms
  css = css.replace(
    /html\.has-reveal\s+\[data-reveal="mask-reveal-left"\]\s*\{[\s\S]*?transition:\s*clip-path\s+[0-9.]+s[^\n]+,\s*opacity\s+[0-9.]+s[^\n;]+;/g,
    `html.has-reveal [data-reveal="mask-reveal-left"] {
  clip-path: inset(0 100% 0 0);
  opacity: 0.15;
  transition: clip-path 1100ms cubic-bezier(0.16, 1, 0.3, 1),
              opacity 900ms cubic-bezier(0.22, 1, 0.36, 1);`
  );

  css = css.replace(
    /html\.has-reveal\s+\[data-reveal="mask-reveal-right"\]\s*\{[\s\S]*?transition:\s*clip-path\s+[0-9.]+s[^\n]+,\s*opacity\s+[0-9.]+s[^\n;]+;/g,
    `html.has-reveal [data-reveal="mask-reveal-right"] {
  clip-path: inset(0 0 0 100%);
  opacity: 0.15;
  transition: clip-path 1100ms cubic-bezier(0.16, 1, 0.3, 1),
              opacity 900ms cubic-bezier(0.22, 1, 0.36, 1);`
  );

  // 5. Product Cards: 750ms
  css = css.replace(
    /html\.has-reveal\s+\[data-reveal="stagger-card"\]\s*\{[\s\S]*?transition:\s*opacity\s+[0-9.]+s[^\n]+,\s*transform\s+[0-9.]+s[^\n;]+;/g,
    `html.has-reveal [data-reveal="stagger-card"] {
  transform: translateY(24px) scale(0.98);
  transition: opacity 750ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 750ms cubic-bezier(0.22, 1, 0.36, 1);`
  );

  // 6. Brand Cards: 750ms
  css = css.replace(
    /html\.has-reveal\s+\[data-reveal="brand-pop"\]\s*\{[\s\S]*?transition:\s*opacity\s+[0-9.]+s[^\n]+,\s*transform\s+[0-9.]+s[^\n;]+;/g,
    `html.has-reveal [data-reveal="brand-pop"] {
  transform: scale(0.92) translateY(14px);
  transition: opacity 750ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 750ms cubic-bezier(0.22, 1, 0.36, 1);`
  );

  // 7. Consultation: 850ms
  css = css.replace(
    /html\.has-reveal\s+\[data-reveal="consult-expand"\]\s*\{[\s\S]*?transition:\s*opacity\s+[0-9.]+s[^\n]+,\s*transform\s+[0-9.]+s[^\n;]+;/g,
    `html.has-reveal [data-reveal="consult-expand"] {
  transform: scale(0.97) translateY(18px);
  transition: opacity 850ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 850ms cubic-bezier(0.22, 1, 0.36, 1);`
  );

  // 8. News: 800ms
  css = css.replace(
    /html\.has-reveal\s+\[data-reveal="news-cascade"\]\s*\{[\s\S]*?transition:\s*opacity\s+[0-9.]+s[^\n]+,\s*transform\s+[0-9.]+s[^\n;]+;/g,
    `html.has-reveal [data-reveal="news-cascade"] {
  transform: translateY(22px);
  transition: opacity 800ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 800ms cubic-bezier(0.22, 1, 0.36, 1);`
  );

  fs.writeFileSync(filePath, css, 'utf8');
  console.log('Successfully updated timing in:', filePath);
}

updateAnimations('assets/animations.css');
updateAnimations('assets/index-CIhgvEDw.css');
