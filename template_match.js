const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function templateMatch() {
  const port = 9445;
  const proc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=' + port,
    'http://localhost:3000/'
  ]);

  try {
    await new Promise(r => setTimeout(r, 2000));
    const res = await fetch('http://127.0.0.1:' + port + '/json');
    const pages = await res.json();
    const page = pages.find(p => p.url.includes('localhost')) || pages[0];
    const ws = new WebSocket(page.webSocketDebuggerUrl);

    let nextId = 1;
    function send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = nextId++;
        const handler = (ev) => {
          const data = JSON.parse(ev.data);
          if (data.id === id) {
            ws.removeEventListener('message', handler);
            if (data.error) reject(new Error(data.error.message));
            else resolve(data.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    await new Promise((resolve) => ws.addEventListener('open', resolve, { once: true }));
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

        // Check the girl's face in mock vs raw
        // In raw: face width vs face height
        // In mock: face width vs face height
        // Let's measure:
        // In raw, helmet width (x=1320 to 1480 = 160px), helmet height (y=30 to 170 = 140px) -> ratio 160/140 = 1.14
        // In mock, measure the same helmet width vs height!
        const mCvs = document.createElement('canvas');
        mCvs.width = mock.width;
        mCvs.height = mock.height;
        const mCtx = mCvs.getContext('2d');
        mCtx.drawImage(mock, 0, 0);

        // Find pink helmet bounding box in mock
        const mData = mCtx.getImageData(0, 0, mock.width, mock.height).data;
        let minX = 9999, maxX = 0, minY = 9999, maxY = 0;
        for (let y = 0; y < mock.height; y++) {
          for (let x = 600; x < 850; x++) {
            const idx = (y * mock.width + x) * 4;
            const r = mData[idx], g = mData[idx+1], b = mData[idx+2];
            // Pink helmet
            if (r > 220 && g > 120 && g < 195 && b > 150 && b < 230 && r > g + 40 && b > g + 10) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        return {
          mockHelmetBox: { minX, maxX, minY, maxY, w: maxX - minX, h: maxY - minY, ratio: ((maxX - minX)/(maxY - minY)).toFixed(2) }
        };
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    console.log('Template match result:', evalRes.result.value);
    ws.close();
  } finally {
    proc.kill();
  }
}

templateMatch().catch(console.error);
