const { spawn } = require('child_process');
const fs = require('fs');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function analyzeMockupLandmarks() {
  const port = 9569;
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

        const mCvs = document.createElement('canvas');
        mCvs.width = mock.width;
        mCvs.height = mock.height;
        const mCtx = mCvs.getContext('2d');
        mCtx.drawImage(mock, 0, 0);

        // Find:
        // 1. Where does the red wave on the left end?
        // 2. Where does the Royal Bike logo start and end?
        // 3. Where does "Xe đạp trẻ em" end?
        // 4. Where does the girl start?
        // 5. Where does the bike front wheel end?
        // 6. Where does the red wave on the right start?
        const mData = mCtx.getImageData(0, 0, mock.width, mock.height).data;

        // Check columns across mock.width:
        // For each column, check if it contains red (wave), dark (text), green (trees), pink (girl/bike)
        const profile = [];
        for (let x = 0; x < mock.width; x += 10) {
          let hasRed = false, hasGreen = false, hasPink = false, hasDark = false, isWhite = true;
          for (let y = 0; y < mock.height; y++) {
            const idx = (y * mock.width + x) * 4;
            const r = mData[idx], g = mData[idx+1], b = mData[idx+2];
            if (r < 245 || g < 245 || b < 245) isWhite = false;
            if (r > 190 && g < 50 && b < 50) hasRed = true;
            if (g > r + 20 && g > b + 10) hasGreen = true;
            if (r > 200 && g > 120 && b > 140 && r > g + 40) hasPink = true;
            if (r < 70 && g < 70 && b < 70) hasDark = true;
          }
          profile.push({ x, isWhite, hasRed, hasGreen, hasPink, hasDark });
        }

        return {
          width: mock.width,
          height: mock.height,
          sample: profile.filter((p, i) => i % 3 === 0)
        };
      })()`,
      awaitPromise: true,
      returnByValue: true
    });
    console.log(JSON.stringify(evalRes.result.value, null, 2));
    ws.close();
  } finally {
    proc.kill();
  }
}
analyzeMockupLandmarks().catch(console.error);
