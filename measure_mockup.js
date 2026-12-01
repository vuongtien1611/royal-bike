const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function measureMockupPercentages() {
  const port = 9556;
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
        const img = new Image();
        img.src = '/extracted_mockup_banner.png';
        await new Promise(r => img.onload = r);

        const cvs = document.createElement('canvas');
        cvs.width = img.width;
        cvs.height = img.height;
        const ctx = cvs.getContext('2d');
        ctx.drawImage(img, 0, 0);

        // Let's scan along y = 0.5 * height for red, green, white
        // and find the key transitions
        const midY = Math.round(img.height * 0.45);
        const data = ctx.getImageData(0, 0, img.width, img.height).data;

        // Scan columns: find where text is, where green tree is, where girl is
        const colStats = [];
        for (let x = 0; x < img.width; x += 10) {
          let hasGreen = 0;
          let hasRed = 0;
          let isWhite = 0;
          for (let y = 10; y < img.height - 10; y += 5) {
            const idx = (y * img.width + x) * 4;
            const r = data[idx], g = data[idx+1], b = data[idx+2];
            if (g > 100 && g > r * 1.1 && g > b * 1.1) hasGreen++;
            if (r > 160 && g < 80 && b < 80) hasRed++;
            if (r > 240 && g > 240 && b > 240) isWhite++;
          }
          colStats.push({ x, pct: (x / img.width * 100).toFixed(1) + '%', hasGreen, hasRed, isWhite });
        }
        return { totalW: img.width, totalH: img.height, ratio: (img.width / img.height).toFixed(2), colStats };
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    console.log('Mockup banner stats:', evalRes.result.value.ratio, evalRes.result.value.totalW, evalRes.result.value.totalH);
    // Find where green starts in mockup
    const greenStart = evalRes.result.value.colStats.find(c => c.hasGreen > 2);
    console.log('Green background starts at:', greenStart);

    ws.close();
  } finally {
    proc.kill();
  }
}

measureMockupPercentages().catch(console.error);
