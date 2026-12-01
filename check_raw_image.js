const fs = require('fs');

// We have the raw image: ChatGPT Image Nov 24, 2026, 03_28_39 PM-2.png
// Let's inspect its width, height, and content
const rawPath = 'images/anh-thumnail/ChatGPT Image Nov 24, 2026, 03_28_39 PM-2.png';
const stats = fs.statSync(rawPath);
console.log('Raw image size:', stats.size);
