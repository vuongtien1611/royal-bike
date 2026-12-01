const fs = require('fs');
const path = require('path');

const artDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';
const p = path.join(artDir, 'extracted_mockup_banner.png');
const buf = fs.readFileSync(p);
const w = buf.readUInt32BE(16);
const h = buf.readUInt32BE(20);
console.log('extracted_mockup_banner.png dimensions:', w, 'x', h, 'ratio:', (w/h).toFixed(2));
