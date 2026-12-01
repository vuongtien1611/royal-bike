const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9568;

const proc = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=1440,900',
  '--remote-debugging-port=' + port,
  'http://localhost:3000/'
]);

async function run() {
  try {
    await new Promise(r => setTimeout(r, 2000));
    const res = await fetch('http://127.0.0.1:' + port + '/json');
    const pages = await res.json();
    const ws = new WebSocket(pages[0].webSocketDebuggerUrl);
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

    // Check console errors
    const errors = await send('Runtime.evaluate', {
      expression: `(() => {
        const allA = Array.from(document.querySelectorAll('a'));
        const brandA = allA.filter(a => a.href.includes('brand') || a.href.includes('san-pham'));
        return {
          totalLinks: allA.length,
          brandLinks: brandA.map(a => a.href)
        };
      })()`,
      returnByValue: true
    });
    console.log(errors.result.value);

    ws.close();
  } finally {
    proc.kill();
  }
}

run();
