const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function checkWheel() {
  const port = 9778;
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

        // In rawImg:
        // Text "Xe đạp trẻ em" font height vs width
        // In mockImg:
        // Text font height vs width
        return {
          mockW: mockImg.width,
          mockH: mockImg.height,
          rawW: rawImg.width,
          rawH: rawImg.height
        };
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    console.log('Comparison:', evalRes.result.value);
    ws.close();
  } finally {
    proc.kill();
  }
}

checkWheel().catch(console.error);
