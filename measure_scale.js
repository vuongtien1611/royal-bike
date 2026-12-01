const { spawn } = require('child_process');
const fs = require('fs');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function measureScale() {
  const port = 9561;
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

        // Find distance between Royal Bike logo and girl's helmet in mock vs raw
        // In raw:
        // Logo is at x = 135, y = 100
        // Helmet is at x = 1400, y = 100
        // Distance in raw = 1400 - 135 = 1265px
        // In mock:
        // What is the distance between Logo and Helmet?
        const mCvs = document.createElement('canvas');
        mCvs.width = mock.width;
        mCvs.height = mock.height;
        const mCtx = mCvs.getContext('2d');
        mCtx.drawImage(mock, 0, 0);

        // Let's find logo red pixel in mock (around x = 50-150)
        const mData = mCtx.getImageData(0, 0, mock.width, mock.height).data;
        let logoX = 0, count = 0;
        for (let y = 10; y < 50; y++) {
          for (let x = 40; x < 150; x++) {
            const idx = (y * mock.width + x) * 4;
            if (mData[idx] > 200 && mData[idx+1] < 40 && mData[idx+2] < 40) {
              logoX += x; count++;
            }
          }
        }
        logoX = count ? Math.round(logoX / count) : 0;

        // Helmet in mock
        let helX = 0, hCount = 0;
        for (let y = 5; y < 45; y++) {
          for (let x = 550; x < 750; x++) {
            const idx = (y * mock.width + x) * 4;
            if (mData[idx] > 220 && mData[idx+1] > 120 && mData[idx+1] < 190 && mData[idx+2] > 150) {
              helX += x; hCount++;
            }
          }
        }
        helX = hCount ? Math.round(helX / hCount) : 0;

        return {
          logoX,
          helX,
          mockDistance: helX - logoX,
          mockWidth: mock.width,
          mockHeight: mock.height,
          mockLogoPct: (logoX / mock.width * 100).toFixed(1) + '%',
          mockHelPct: (helX / mock.width * 100).toFixed(1) + '%'
        };
      })()`,
      awaitPromise: true,
      returnByValue: true
    });
    console.log('Measurement:', evalRes.result.value);
    ws.close();
  } finally {
    proc.kill();
  }
}
measureScale().catch(console.error);
