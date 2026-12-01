const fs = require('fs');

const brandMap = {
  'Califa': 'ChatGPT Image Nov 25, 2026, 12_55_16 PM-1.png',
  'Thống Nhất': 'ChatGPT Image Nov 25, 2026, 12_55_18 PM-2.png',
  'Life': 'ChatGPT Image Nov 25, 2026, 12_55_19 PM-3.png',
  'Hector': 'ChatGPT Image Nov 25, 2026, 12_55_20 PM-4.png',
  'Calli': 'ChatGPT Image Nov 25, 2026, 12_55_21 PM-5.png',
  'Fornix': 'ChatGPT Image Nov 25, 2026, 12_55_22 PM-6.png',
  'Miamor': 'ChatGPT Image Nov 25, 2026, 12_55_23 PM-7.png',
  'QT': 'ChatGPT Image Nov 25, 2026, 12_55_24 PM-8.png',
  'Royalbaby': 'ChatGPT Image Nov 25, 2026, 12_55_25 PM-9.png',
  'Cavanio': 'ChatGPT Image Nov 25, 2026, 12_55_26 PM-10.png'
};

// 1. Process thuong-hieu/index.html
const thuongHieuPath = 'thuong-hieu/index.html';
let thHtml = fs.readFileSync(thuongHieuPath, 'utf8');

for (const [brand, file] of Object.entries(brandMap)) {
  // Find the card for this brand
  // Pattern: href="/san-pham?brand=..." ... <span ...>{monogram}</span></div><div class="min-w-0 flex-1"><p class="text-[15px] font-extrabold uppercase tracking-wide">{brand}</p>
  const escapedBrand = brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cardRegex = new RegExp(
    `(<div class="grid h-16 w-20 shrink-0 place-items-center rounded-lg bg-muted">\\s*<span class="text-\\[15px\\] font-extrabold uppercase text-foreground">[^<]+<\\/span>\\s*<\\/div>\\s*<div class="min-w-0 flex-1">\\s*<p class="text-\\[15px\\] font-extrabold uppercase tracking-wide">${escapedBrand}<\\/p>)`,
    'g'
  );

  const encodedFile = encodeURI(file);
  const replacement = `<div class="brand-logo-box flex h-16 w-20 shrink-0 items-center justify-center rounded-lg bg-muted/30 p-2 overflow-hidden"><img src="/images/anh-thuong-hieu/${encodedFile}" alt="Logo ${brand}" class="brand-logo-img max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105" loading="lazy" /></div><div class="min-w-0 flex-1"><p class="text-[15px] font-extrabold uppercase tracking-wide">${brand}</p>`;

  if (cardRegex.test(thHtml)) {
    thHtml = thHtml.replace(cardRegex, replacement);
    console.log(`Replaced logo for ${brand} in ${thuongHieuPath}`);
  } else {
    console.warn(`Could not match card for ${brand} in ${thuongHieuPath}`);
  }
}

fs.writeFileSync(thuongHieuPath, thHtml, 'utf8');

// 2. Process index.html (Homepage brand section)
const homePath = 'index.html';
let homeHtml = fs.readFileSync(homePath, 'utf8');

const brandSectionStart = homeHtml.indexOf('Bộ sưu tập theo thương hiệu');
const brandSectionEnd = homeHtml.indexOf('</section>', brandSectionStart);

if (brandSectionStart !== -1 && brandSectionEnd !== -1) {
  let sectionContent = homeHtml.substring(brandSectionStart, brandSectionEnd);

  for (const [brand, file] of Object.entries(brandMap)) {
    const escapedBrand = brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const spanRegex = new RegExp(
      `<span class="text-\\[15px\\] font-extrabold uppercase tracking-\\[0\\.04em\\] text-muted-foreground transition-colors group-hover:text-primary">${escapedBrand}<\\/span>`,
      'g'
    );

    const encodedFile = encodeURI(file);
    const imgTag = `<img src="/images/anh-thuong-hieu/${encodedFile}" alt="Logo ${brand}" class="brand-logo-img h-9 sm:h-10 w-auto max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-105" loading="lazy" />`;

    if (spanRegex.test(sectionContent)) {
      sectionContent = sectionContent.replace(spanRegex, imgTag);
      console.log(`Replaced logo for ${brand} in homepage section`);
    } else {
      console.warn(`Could not match span for ${brand} on homepage`);
    }
  }

  homeHtml = homeHtml.substring(0, brandSectionStart) + sectionContent + homeHtml.substring(brandSectionEnd);
  fs.writeFileSync(homePath, homeHtml, 'utf8');
} else {
  console.warn('Brand section not found on homepage');
}

// 3. Update animations.css with hover styling
const animPath = 'assets/animations.css';
let animCss = fs.readFileSync(animPath, 'utf8');

const brandRuleRegex = /\/\* ==========================================================================\s+8\.\s+BRAND CARDS[\s\S]*?a\[href\*=\"brand=\"\]:hover\s*\{[^}]*?\}\s*\}/;

const newBrandCss = `/* ==========================================================================
   8. BRAND CARDS (ROYAL BIKE)
   Lift 3px, light red border, logo zoom 1.05, arrow translate 4px.
   ========================================================================== */
a[href*="brand="] {
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
              box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1),
              border-color 250ms ease,
              background-color 250ms ease !important;
}

a[href*="brand="] .brand-logo-img {
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1) !important;
  will-change: transform;
}

a[href*="brand="] svg {
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1), color 250ms ease !important;
}

@media (hover: hover) {
  a[href*="brand="]:hover {
    transform: translateY(-3px) !important;
    border-color: rgba(225, 29, 72, 0.45) !important;
    box-shadow: 0 10px 24px -4px rgba(16, 17, 20, 0.08) !important;
  }

  a[href*="brand="]:hover .brand-logo-img {
    transform: scale(1.05) !important;
  }

  a[href*="brand="]:hover svg {
    transform: translateX(4px) !important;
    color: #e11d48 !important;
  }
}`;

if (brandRuleRegex.test(animCss)) {
  animCss = animCss.replace(brandRuleRegex, newBrandCss);
  fs.writeFileSync(animPath, animCss, 'utf8');
  console.log('Updated brand rule in animations.css');
} else {
  animCss += '\n\n' + newBrandCss;
  fs.writeFileSync(animPath, animCss, 'utf8');
  console.log('Appended brand rule to animations.css');
}

// 4. Also update index-CIhgvEDw.css
const mainCssPath = 'assets/index-CIhgvEDw.css';
let mainCss = fs.readFileSync(mainCssPath, 'utf8');
if (brandRuleRegex.test(mainCss)) {
  mainCss = mainCss.replace(brandRuleRegex, newBrandCss);
  fs.writeFileSync(mainCssPath, mainCss, 'utf8');
  console.log('Updated brand rule in index-CIhgvEDw.css');
} else {
  mainCss += '\n\n' + newBrandCss;
  fs.writeFileSync(mainCssPath, mainCss, 'utf8');
  console.log('Appended brand rule to index-CIhgvEDw.css');
}

console.log('Finished updating brand logos and interactions.');
