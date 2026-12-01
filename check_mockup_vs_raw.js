const { spawn } = require('child_process');
const fs = require('fs');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function checkMockup() {
  const port = 9563;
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
        const mock = new Image();
        mock.src = '/extracted_mockup_banner.png';
        await new Promise(r => mock.onload = r);

        const raw = new Image();
        raw.src = '/images/anh-thumnail/ChatGPT Image Nov 24, 2026, 03_28_39 PM-2.png';
        await new Promise(r => raw.onload = r);

        // Let's check:
        // In mock, helmet x = 643.
        // In mock, helmet y is where?
        // In mock, playground slide on right is where?
        // Let's measure the scale!
        // In raw, helmet height = 140px.
        // In mock, helmet height = ?
        const mCvs = document.createElement('canvas');
        mCvs.width = mock.width;
        mCvs.height = mock.height;
        const mCtx = mCvs.getContext('2d');
        mCtx.drawImage(mock, 0, 0);

        const mData = mCtx.getImageData(0, 0, mock.width, mock.height).data;
        let minY = 999, maxY = 0;
        for (let y = 0; y < mock.height; y++) {
          for (let x = 600; x < 680; x++) {
            const idx = (y * mock.width + x) * 4;
            const r = mData[idx], g = mData[idx+1], b = mData[idx+2];
            if (r > 220 && g > 120 && g < 190 && b > 150) {
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }
        const mockHelH = maxY - minY;

        return {
          mockHelH,
          scaleEstimate: (mockHelH / 140).toFixed(3),
          expectedRenderedH: Math.round(724 * (mockHelH / 140)),
          mockActualH: mock.height
        };
      })()`,
      awaitPromise: true,
      returnByValue: true
    });
    console.log('Result:', evalRes.result.value);
    ws.close();
  } finally {
    proc.kill();
  }
}
checkMockup().catch(console.error);
