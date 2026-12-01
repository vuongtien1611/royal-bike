const fs = require('fs');
const html = fs.readFileSync('thuong-hieu/index.html', 'utf8');

const regex = /<script[\s\S]*?<\/script>/g;
let m;
while ((m = regex.exec(html)) !== null) {
  if (m[0].includes('src=')) {
    console.log(m[0]);
  }
}
