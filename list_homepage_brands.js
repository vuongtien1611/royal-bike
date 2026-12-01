const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const pos = html.indexOf('Bộ sưu tập theo thương hiệu');
const end = html.indexOf('</section>', pos);
const section = html.substring(pos, end);

const regex = /<a [^>]*href=\"(\/san-pham\?brand=[^\"]+)\"[^>]*>[\s\S]*?<span[^>]*>([^<]+)<\/span><\/a>/g;
let m;
let count = 0;
while ((m = regex.exec(section)) !== null) {
  count++;
  console.log(`${count}. Brand: "${m[2]}", Link: "${m[1]}"`);
}
console.log('Total brands in index.html:', count);
