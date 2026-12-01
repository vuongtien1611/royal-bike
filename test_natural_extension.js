const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testNatural() {
  const port = 9565;
  const proc = spawn(chromePath, ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + port, 'http://localhost:3000/']);
  try {
    await new Promise(r => setTimeout(r, 2000));
    const res = await fetch('http://127.0.0.1:' + port + '/json');
    const pages = await res.json();
    const page = pages.find(p => p.url.includes('localhost')) || pages[0];
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    let id = 1;
    const send = (m, p = {}) => new Promise((resolve, reject) => {
      const curId = id++;
      const h = ev => {
        const d = JSON.parse(ev.data);
        if (d.id === curId) { ws.removeEventListener('message', h); if (d.error) reject(new Error(d.error.message)); else resolve(d.result); }
      };
      ws.addEventListener('message', h);
      ws.send(JSON.stringify({ id: curId, method: m, params: p }));
    });
    await new Promise(r => ws.addEventListener('open', r, { once: true }));
    await send('Page.enable');
    await send('Runtime.enable');

    const evalRes = await send('Runtime.evaluate', {
      expression: `(async function() {
        const raw = new Image();
        raw.src = '/images/anh-thumnail/ChatGPT Image Nov 24, 2026, 03_28_39 PM-2.png';
        await new Promise(r => raw.onload = r);

        // Target: 2880 x 500 (Desktop ultra-wide, 5.76:1)
        const targetW = 2880;
        const targetH = 500;
        const scale = targetH / raw.height; // 500 / 724 = 0.6906
        const scaledW = Math.round(raw.width * scale); // 1500px

        const cvs = document.createElement('canvas');
        cvs.width = targetW;
        cvs.height = targetH;
        const ctx = cvs.getContext('2d');

        // 1. Fill base pure white (#ffffff)
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // Let's place the raw scaled image on the right:
        // rawRightX = targetW (2880px)
        // rawLeftX = targetW - scaledW = 2880 - 1500 = 1380px.
        // BUT wait: in a 1920px screen at 250px height:
        // If rawLeftX is 1380, on a 1920px screen the text would be from (1380 * 1920/2880) = 920px,
        // which might be too far right!
        // What if the raw image is positioned at:
        // rawLeftX = 500px?
        // Then raw right edge is at 500 + 1500 = 2000px.
        // Then what is at 2000 to 2880 (the right 880px)?
        // What if we test both:
        // Variant 1: raw placed at right: rawX = targetW - scaledW = 1380px.
        // Smoothly extend the red wave to the left from x = 1380 down to x = 0!
        
        // Let's draw the scaled raw image at rawX = 1380:
        const rawX = targetW - scaledW;
        ctx.drawImage(raw, 0, 0, raw.width, raw.height, rawX, 0, scaledW, targetH);

        // In raw, at x = 0, y = 350 to 500 (in scaled coords), the red wave starts!
        // To extend the red wave smoothly to x = 0:
        // The red wave in raw at x = 0 has a height of about 80px from bottom (y = 420 to 500).
        // We can draw a beautiful bezier curve matching the red wave!
        // Or sample the red wave color (#D31920 / #B81319) and draw a smooth wave curve to x = 0!
        
        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'test_natural_extension.png'), Buffer.from(b64, 'base64'));
    console.log('Saved test_natural_extension.png');
    ws.close();
  } finally {
    proc.kill();
  }
}
testNatural().catch(console.error);
