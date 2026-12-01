const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testUnifiedPerfection() {
  const port = 9576;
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
        // Let's test on raw_2 (Trẻ em) and raw_4 (Xe đua)
        const raw = new Image();
        raw.src = '/images/anh-thumnail/ChatGPT Image Nov 24, 2026, 03_28_39 PM-2.png';
        await new Promise(r => raw.onload = r);

        // We want a banner that is:
        // Desktop: 250px height in browser
        // For Retina 2x: Canvas size 2400 x 312 (ratio 7.69:1) or 2880 x 375 (ratio 7.68:1)
        const targetW = 2880;
        const targetH = 375;
        
        const cvs = document.createElement('canvas');
        cvs.width = targetW;
        cvs.height = targetH;
        const ctx = cvs.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // At targetH = 375:
        // If we draw the raw image at full height 375:
        // scale = 375 / 724 = 0.518
        // rawW = 2172 * 0.518 = 1125px.
        // What if we draw the text on the left at scale 0.518:
        // Text width in raw = 1060px -> 549px.
        // What if we draw the photo on the right at scale 0.518:
        // Photo width in raw = 1112px -> 576px.
        // 549 + 576 = 1125px.
        
        // Notice: at scale 0.518, the elements are small!
        // WHY? Because targetH is 375 (which is 187px at 2x).
        // BUT at targetH = 500 (250px @2x):
        // scale = 500 / 724 = 0.6906!
        // At scale 0.6906, the elements are big, bold, vibrant, and easily readable!
        
        return { scale: 500 / 724 };
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    console.log(evalRes.result.value);
    ws.close();
  } finally {
    proc.kill();
  }
}
testUnifiedPerfection().catch(console.error);
