const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testMockupLayout() {
  const port = 9567;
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

        // Desktop Master Canvas: 2880 x 500 (Aspect ratio: 5.76:1)
        const targetW = 2880;
        const targetH = 500;
        const cvs = document.createElement('canvas');
        cvs.width = targetW;
        cvs.height = targetH;
        const ctx = cvs.getContext('2d');

        // Fill base pure white
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // In extracted_mockup_banner:
        // logoX is at ~9% of width (9% of 2880 = 260px)
        // helX is at ~63% of width (63% of 2880 = 1814px)
        // In raw image: logo is at x = 135, helmet is at x = 1400.
        // Distance in raw = 1265px.
        // If rendered distance = 1814 - 260 = 1554px:
        // Scale = 1554 / 1265 = 1.22... BUT wait!
        // The raw height is 724. If scale is 0.6906, rendered height is 500px!
        // At scale 0.6906:
        // Logo is at 135 * 0.6906 = 93px relative to raw origin.
        // Helmet is at 1400 * 0.6906 = 967px relative to raw origin.
        // Raw image width = 2172 * 0.6906 = 1500px.
        
        // If we place the raw image at rawDestX = 220px:
        // Logo is at 220 + 93 = 313px (10.8% of width - matches mockup perfectly!)
        // Helmet is at 220 + 967 = 1187px (41% of width).
        // Right edge of raw is at 220 + 1500 = 1720px.
        
        // NOW, to fill from x = 1720 to 2880 (the right 1160px):
        // What is at the right of raw?
        // Trees, lawn, playground, and the red decorative wave at bottom-right!
        // Let's sample the background scenery from raw:
        // Between x = 1800 and 2150 (width 350px): green trees at top, green lawn in middle.
        // We can draw a clean, seamless extension of these trees and lawn all the way to targetW!
        // And at targetW, draw the red wave from the bottom right!

        // Let's create the right scenery extension:
        const scCvs = document.createElement('canvas');
        scCvs.width = targetW - 1650; // 1230px
        scCvs.height = targetH;
        const scCtx = scCvs.getContext('2d');

        // Sample raw trees and lawn (x = 1850 to 2150 in raw, y = 0 to 600)
        // Draw across scCvs with horizontal repeat or soft stretch:
        scCtx.drawImage(raw, 1850, 0, 300, 600, 0, 0, scCvs.width, Math.round(600 * 0.6906));
        
        // Bottom lawn
        scCtx.drawImage(raw, 1850, 400, 300, 250, 0, Math.round(400 * 0.6906), scCvs.width, Math.round(250 * 0.6906));

        // Draw scCvs onto main canvas at x = 1650
        ctx.drawImage(scCvs, 1650, 0);

        // Draw main raw image at rawDestX = 220
        ctx.drawImage(raw, 0, 0, raw.width, raw.height, 220, 0, 1500, targetH);

        // Extend bottom-left red wave from x = 220 down to x = 0:
        // In raw, at x = 0, y = 500 to 724: the red wave begins.
        // We can draw a smooth red wave curve to x = 0:
        const waveCtx = ctx;
        waveCtx.fillStyle = '#E11D2A';
        waveCtx.beginPath();
        waveCtx.moveTo(0, targetH);
        waveCtx.lineTo(0, targetH - 30);
        waveCtx.quadraticCurveTo(110, targetH - 35, 220, targetH - 45);
        waveCtx.lineTo(220, targetH);
        waveCtx.closePath();
        waveCtx.fill();

        // Darker red bottom accent line
        waveCtx.fillStyle = '#B91C1C';
        waveCtx.beginPath();
        waveCtx.moveTo(0, targetH);
        waveCtx.lineTo(0, targetH - 12);
        waveCtx.quadraticCurveTo(110, targetH - 15, 220, targetH - 20);
        waveCtx.lineTo(220, targetH);
        waveCtx.closePath();
        waveCtx.fill();

        // Red wave at bottom right:
        // Draw pinned to right bottom corner:
        ctx.drawImage(raw, raw.width - 350, 0, 350, raw.height, targetW - 240, 0, 240, targetH);

        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'test_mockup_layout.png'), Buffer.from(b64, 'base64'));
    console.log('Saved test_mockup_layout.png');
    ws.close();
  } finally {
    proc.kill();
  }
}
testMockupLayout().catch(console.error);
