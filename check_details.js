const { spawn } = require('child_process');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9570;

const proc = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=1440,900',
  '--remote-debugging-port=' + port,
  'http://localhost:3000/'
]);

async function checkDetails() {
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
    const errors = [];
    ws.addEventListener('message', ev => {
      const d = JSON.parse(ev.data);
      if (d.method === 'Runtime.consoleAPICalled') {
        errors.push({ type: d.params.type, args: d.params.args });
      }
    });

    await new Promise(r => ws.addEventListener('open', r, { once: true }));
    await send('Page.enable');
    await send('Runtime.enable');

    await send('Page.reload');
    await new Promise(r => setTimeout(r, 2000));

    console.log('Console API Calls:', JSON.stringify(errors, null, 2));

    ws.close();
  } finally {
    proc.kill();
  }
}

checkDetails();
