const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testEditorialBanner() {
  const port = 9571;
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

        // Retina Desktop Banner: 2400 x 312 (Exact 7.68:1 ratio matching 1920x250)
        // Or 2880 x 375 (7.68:1)
        const targetW = 2880;
        const targetH = 375;
        const cvs = document.createElement('canvas');
        cvs.width = targetW;
        cvs.height = targetH;
        const ctx = cvs.getContext('2d');

        // Fill pure white
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // The raw image is 2172 x 724.
        // Scale to fit targetH = 375 with 15px safe margin top and bottom:
        // Rendered subject height = 345px
        // scale = 345 / 724 = 0.4765 (or scale = 375 / 724 = 0.518)
        const scale = targetH / raw.height; // 375 / 724 = 0.518

        // 1. Right Photo Piece:
        // From x = 900 to 2172 in raw (width 1272px).
        // Rendered width = 1272 * scale = 659px.
        // But in 2880px width, 659px is small.
        // What if the photo scale is larger, e.g. scale = 375 / (724 * 0.9) = 0.575,
        // or what if the photo is placed at destX = targetW - destW?
        // Wait, what if targetW = 1920 and targetH = 250?
        // Let's test targetW = 2400, targetH = 350:
        // What if scale = 0.65 (height 470)?
        // Let's use targetW = 2880, targetH = 500:
        // scale = 500 / 724 = 0.6906.
        // Photo in raw from x = 850 to 2172 (width 1322px).
        // Rendered photo width = 1322 * 0.6906 = 913px.
        // Place photo at destX = targetW - 913 = 1967px.
        
        // Wait! What if photo scale is 0.85?
        // At scale 0.85: photo height = 724 * 0.85 = 615px (y = -57px).
        // Width = 1322 * 0.85 = 1124px.
        // Place at targetW - 1124 = 1756px.
        
        // Now, what connects the text at x = 0..800 to the photo at x = 1756?
        // If it's pure white, there is a 900px white space!
        // WHY NOT BRING THE PHOTO CLOSER TO THE TEXT?
        // What if photo is placed at destX = 850px?!
        // Then:
        // Text is at x = 50 to 800.
        // Photo starts at x = 850!
        // The distance between text and photo is ONLY 50px!
        // And photo spans from x = 850 to x = 850 + 913 = 1763px!
        // Then what is to the right of x = 1763 (from 1763 to 2880)?
        // On the right side:
        // The park lawn, trees, and sky extend to the right edge!
        // AND the red decorative wave sits at the bottom right corner!
        
        // Let's test this!
        return { targetW, targetH, scale };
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
testEditorialBanner().catch(console.error);
