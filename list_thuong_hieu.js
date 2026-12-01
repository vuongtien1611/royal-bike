const fs = require('fs');
const html = fs.readFileSync('thuong-hieu/index.html', 'utf8');

const regex = /<a class=\"group flex items-center gap-4 rounded-xl border border-border bg-white p-4[^\"]*\" href=\"(\/san-pham\?brand=[^\"]+)\"><div class=\"grid h-16 w-20 shrink-0 place-items-center rounded-lg bg-muted\"><span class=\"text-\[15px\] font-extrabold uppercase text-foreground\">([^<]+)<\/span><\/div><div class=\"min-w-0 flex-1\"><p class=\"text-\[15px\] font-extrabold uppercase tracking-wide\">([^<]+)<\/p>/g;

let m;
let count = 0;
while ((m = regex.exec(html)) !== null) {
  count++;
  console.log(`${count}. Monogram: "${m[2]}", Brand: "${m[3]}", Link: "${m[1]}"`);
}
console.log('Total brand cards found in thuong-hieu/index.html:', count);
