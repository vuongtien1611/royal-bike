const fs = require('fs');

function bump(filePath) {
  let html = fs.readFileSync(filePath, 'utf8');
  html = html.replace(/\/assets\/animations\.css\?v=\d+/g, '/assets/animations.css?v=18');
  html = html.replace(/\/assets\/motion\.js\?v=\d+/g, '/assets/motion.js?v=18');
  html = html.replace(/\/assets\/index-CIhgvEDw\.css\?v=\d+/g, '/assets/index-CIhgvEDw.css?v=18');
  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Bumped ${filePath} to v=18`);
}

bump('index.html');
bump('thuong-hieu/index.html');
