const fs = require('fs');

const brandLogosDef = `var BRAND_LOGOS={"califa":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_16%20PM-1.png","thống nhất":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_18%20PM-2.png","life":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_19%20PM-3.png","hector":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_20%20PM-4.png","calli":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_21%20PM-5.png","fornix":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_22%20PM-6.png","miamor":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_23%20PM-7.png","qt":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_24%20PM-8.png","royalbaby":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_25%20PM-9.png","cavanio":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_26%20PM-10.png"};`;

// 1. Update thuong-hieu-BRF7YoYF.js
const thJsPath = 'assets/thuong-hieu-BRF7YoYF.js';
let thJs = fs.readFileSync(thJsPath, 'utf8');

const oldThDiv = `(0,a.jsx)(\`div\`,{className:\`grid h-16 w-20 shrink-0 place-items-center rounded-lg bg-muted\`,children:(0,a.jsx)(\`span\`,{className:\`text-[15px] font-extrabold uppercase text-foreground\`,children:e.name.slice(0,2)})})`;

const newThDiv = `(BRAND_LOGOS[e.name.toLowerCase().trim()]?(0,a.jsx)(\`div\`,{className:\`brand-logo-box flex h-16 w-20 shrink-0 items-center justify-center rounded-lg bg-muted/30 p-2 overflow-hidden\`,children:(0,a.jsx)(\`img\`,{src:BRAND_LOGOS[e.name.toLowerCase().trim()],alt:\`Logo \${e.name}\`,className:\`brand-logo-img max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105\`,loading:\`lazy\`})}):(0,a.jsx)(\`div\`,{className:\`grid h-16 w-20 shrink-0 place-items-center rounded-lg bg-muted\`,children:(0,a.jsx)(\`span\`,{className:\`text-[15px] font-extrabold uppercase text-foreground\`,children:e.name.slice(0,2)})}))`;

if (thJs.includes(oldThDiv)) {
  thJs = brandLogosDef + thJs.replace(oldThDiv, newThDiv);
  fs.writeFileSync(thJsPath, thJs, 'utf8');
  console.log('Updated thuong-hieu-BRF7YoYF.js');
} else {
  console.log('oldThDiv not found in thuong-hieu-BRF7YoYF.js');
}

// 2. Update _site-CFyuay2c.js
const siteJsPath = 'assets/_site-CFyuay2c.js';
let siteJs = fs.readFileSync(siteJsPath, 'utf8');

const oldGMap = `children:t.map(e=>(0,N.jsx)(r,{to:\`/san-pham\`,search:{brand:e},className:\`group flex h-16 items-center justify-center rounded-lg border border-transparent bg-muted/60 px-3 text-center transition-all duration-200 hover:border-primary/30 hover:bg-white\`,children:(0,N.jsx)(\`span\`,{className:\`text-[15px] font-extrabold uppercase tracking-[0.04em] text-muted-foreground transition-colors group-hover:text-primary\`,children:e})},e))`;

const newGMap = `children:t.map(e=>{let logo=BRAND_LOGOS[e.toLowerCase().trim()];return(0,N.jsx)(r,{to:\`/san-pham\`,search:{brand:e},className:\`group flex h-16 items-center justify-center rounded-xl border border-border bg-white px-3 text-center transition-all duration-250 hover:border-primary/40 hover:shadow-[0_8px_20px_rgba(16,17,20,0.06)]\`,children:logo?(0,N.jsx)(\`img\`,{src:logo,alt:\`Logo \${e}\`,className:\`brand-logo-img h-10 w-auto max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-105\`,loading:\`lazy\`}):(0,N.jsx)(\`span\`,{className:\`text-[15px] font-extrabold uppercase tracking-[0.04em] text-muted-foreground transition-colors group-hover:text-primary\`,children:e})},e)})`;

if (siteJs.includes(oldGMap)) {
  siteJs = brandLogosDef + siteJs.replace(oldGMap, newGMap);
  fs.writeFileSync(siteJsPath, siteJs, 'utf8');
  console.log('Updated _site-CFyuay2c.js');
} else {
  console.log('oldGMap not found in _site-CFyuay2c.js');
}
