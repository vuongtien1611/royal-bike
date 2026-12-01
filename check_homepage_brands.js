const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const pos = html.indexOf('Bộ sưu tập theo thương hiệu');
const end = html.indexOf('</section>', pos);
console.log(html.substring(pos - 150, end + 10));
