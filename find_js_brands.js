const fs = require('fs');
const files = fs.readdirSync('assets');

for (const f of files) {
  if (f.endsWith('.js')) {
    const content = fs.readFileSync('assets/' + f, 'utf8');
    if (content.includes('thuong-hieu') || content.includes('mẫu xe') || content.includes('Bộ sưu tập theo thương hiệu')) {
      console.log('Match in assets/' + f);
      // find snippet
      const idx = content.indexOf('mẫu xe');
      if (idx !== -1) {
        console.log('mẫu xe snippet:', content.substring(idx - 200, idx + 200));
      }
      const idx2 = content.indexOf('Bộ sưu tập theo thương hiệu');
      if (idx2 !== -1) {
        console.log('Homepage brands snippet:', content.substring(idx2 - 100, idx2 + 400));
      }
    }
  }
}
