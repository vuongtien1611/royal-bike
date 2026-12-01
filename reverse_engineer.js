const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function reverseEngineerMockup() {
  const port = 9889;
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
        const mockImg = new Image();
        mockImg.src = '/extracted_mockup_banner.png';
        await new Promise(r => mockImg.onload = r);

        const rawImg = new Image();
        rawImg.src = '/images/anh-thumnail/ChatGPT Image Nov 24, 2026, 03_28_39 PM-2.png';
        await new Promise(r => rawImg.onload = r);

        const mockCvs = document.createElement('canvas');
        mockCvs.width = mockImg.width;
        mockCvs.height = mockImg.height;
        const mockCtx = mockCvs.getContext('2d');
        mockCtx.drawImage(mockImg, 0, 0);

        const rawCvs = document.createElement('canvas');
        rawCvs.width = rawImg.width;
        rawCvs.height = rawImg.height;
        const rawCtx = rawCvs.getContext('2d');
        rawCtx.drawImage(rawImg, 0, 0);

        // Let's locate the girl's eye or pink helmet in both images!
        // In rawImg: pink helmet color is approx r: 230-255, g: 140-190, b: 170-210
        // Find center of pink helmet in rawImg
        const rawData = rawCtx.getImageData(0, 0, rawImg.width, rawImg.height).data;
        let rawHelX = 0, rawHelY = 0, rawHelCount = 0;
        for (let y = 0; y < 200; y++) {
          for (let x = 1100; x < 1600; x++) {
            const idx = (y * rawImg.width + x) * 4;
            const r = rawData[idx], g = rawData[idx+1], b = rawData[idx+2];
            if (r > 230 && g > 130 && g < 185 && b > 160 && b < 220) {
              rawHelX += x; rawHelY += y; rawHelCount++;
            }
          }
        }
        if (rawHelCount > 0) {
          rawHelX = Math.round(rawHelX / rawHelCount);
          rawHelY = Math.round(rawHelY / rawHelCount);
        }

        // In mockImg: find pink helmet
        const mockData = mockCtx.getImageData(0, 0, mockImg.width, mockImg.height).data;
        let mockHelX = 0, mockHelY = 0, mockHelCount = 0;
        for (let y = 0; y < mockImg.height; y++) {
          for (let x = 500; x < mockImg.width; x++) {
            const idx = (y * mockImg.width + x) * 4;
            const r = mockData[idx], g = mockData[idx+1], b = mockData[idx+2];
            if (r > 220 && g > 120 && g < 195 && b > 150 && b < 230) {
              mockHelX += x; mockHelY += y; mockHelCount++;
            }
          }
        }
        if (mockHelCount > 0) {
          mockHelX = Math.round(mockHelX / mockHelCount);
          mockHelY = Math.round(mockHelY / mockHelCount);
        }

        // In rawImg: find center of letter 'X' in "Xe đạp" (around x=50-200, y=200-400, dark grey/black)
        // In mockImg: find center of letter 'X'
        return {
          rawHelmet: { x: rawHelX, y: rawHelY, count: rawHelCount, pctX: (rawHelX / rawImg.width * 100).toFixed(1) + '%' },
          mockHelmet: { x: mockHelX, y: mockHelY, count: mockHelCount, pctX: (mockHelX / mockImg.width * 100).toFixed(1) + '%' }
        };
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    console.log('Helmet analysis:', evalRes.result.value);
    ws.close();
  } finally {
    proc.kill();
  }
}

reverseEngineerMockup().catch(console.error);
