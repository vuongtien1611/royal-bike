const fs = require('fs');
let siteJs = fs.readFileSync('assets/_site-CFyuay2c.js', 'utf8');

const brandLogosDef = `var BRAND_LOGOS={"califa":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_16%20PM-1.png","thống nhất":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_18%20PM-2.png","life":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_19%20PM-3.png","hector":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_20%20PM-4.png","calli":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_21%20PM-5.png","fornix":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_22%20PM-6.png","miamor":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_23%20PM-7.png","qt":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_24%20PM-8.png","royalbaby":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_25%20PM-9.png","cavanio":"/images/anh-thuong-hieu/ChatGPT%20Image%20Nov%2025%2C%202026%2C%2012_55_26%20PM-10.png"};`;

const startG = siteJs.indexOf('function G()');
const endG = siteJs.indexOf('}', siteJs.indexOf('Hiển thị theo tên thương hiệu', startG)) + 2;

console.log('Original function G:');
console.log(siteJs.substring(startG, endG));

const newG = `function G() { let { brands: e } = _(), t = e?.length ? e.map(e => e.name) : m; return (0, N.jsxs)(\`div\`, { className: \`rounded-2xl border border-border bg-white p-4 sm:p-6\`, children: [(0, N.jsx)(\`div\`, { className: \`grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5\`, children: t.map(e => { let logo = BRAND_LOGOS[e.toLowerCase().trim()]; return (0, N.jsx)(r, { to: \`/san-pham\`, search: { brand: e }, className: \`group flex h-16 sm:h-20 items-center justify-center rounded-xl border border-border bg-white px-3 text-center transition-all duration-250 hover:border-primary/40 hover:shadow-[0_8px_20px_rgba(16,17,20,0.06)]\`, children: logo ? (0, N.jsx)(\`img\`, { src: logo, alt: \`Logo \${e}\`, className: \`brand-logo-img h-9 sm:h-11 w-auto max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-105\`, loading: \`lazy\` }) : (0, N.jsx)(\`span\`, { className: \`text-[15px] font-extrabold uppercase tracking-[0.04em] text-muted-foreground transition-colors group-hover:text-primary\`, children: e }) }, e); }) }), (0, N.jsx)(\`p\`, { className: \`mt-3 text-center text-[12px] text-muted-foreground\`, children: \`Hiển thị theo tên thương hiệu có trong dữ liệu demo. Logo chính hãng sẽ được cập nhật khi có quyền sử dụng.\` })] }); }`;

siteJs = brandLogosDef + siteJs.substring(0, startG) + newG + siteJs.substring(endG);
fs.writeFileSync('assets/_site-CFyuay2c.js', siteJs, 'utf8');
console.log('Successfully updated function G in _site-CFyuay2c.js');
