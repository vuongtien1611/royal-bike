const { spawn } = require('child_process');
const fs = require('fs');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function findBicycleBounds() {
  const port = 9568;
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

        const cvs = document.createElement('canvas');
        cvs.width = raw.width;
        cvs.height = raw.height;
        const ctx = cvs.getContext('2d');
        ctx.drawImage(raw, 0, 0);

        // Find the rightmost edge of the pink bicycle / tire in raw
        // The front tire is black rubber (r < 50, g < 50, b < 50) around y = 450 to 720
        const data = ctx.getImageData(0, 0, raw.width, raw.height).data;
        let rightmostTireX = 0;
        for (let y = 450; y < 700; y++) {
          for (let x = 1600; x < raw.width; x++) {
            const idx = (y * raw.width + x) * 4;
            const r = data[idx], g = data[idx+1], b = data[idx+2];
            // Black tire
            if (r < 60 && g < 60 && b < 60) {
              if (x > rightmostTireX) rightmostTireX = x;
            }
          }
        }

        // Also check the red wave at bottom right
        // Red color: r > 180, g < 40, b < 40
        let waveMinX = 9999, waveMaxX = 0;
        for (let y = 500; y < raw.height; y++) {
          for (let x = 1700; x < raw.width; x++) {
            const idx = (y * raw.width + x) * 4;
            const r = data[idx], g = data[idx+1], b = data[idx+2];
            if (r > 190 && g < 40 && b < 40) {
              if (x < waveMinX) waveMinX = x;
              if (x > waveMaxX) waveMaxX = x;
            }
          }
        }

        return {
          rawWidth: raw.width,
          rightmostTireX,
          waveMinX,
          waveMaxX,
          spaceAfterTire: raw.width - rightmostTireX
        };
      })()`,
      awaitPromise: true,
      returnByValue: true
    });
    console.log('Bounds:', evalRes.result.value);
    ws.close();
  } finally {
    proc.kill();
  }
}
findBicycleBounds().catch(console.error);
