const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function captureRealResult() {
  const port = 9585;
  const proc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--window-size=1920,1080',
    '--remote-debugging-port=' + port,
    'http://localhost:3000/'
  ]);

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

    await new Promise(r => setTimeout(r, 1000));

    // Scroll to first thumbnail (Xe đạp học sinh)
    const hs = await send('Runtime.evaluate', {
      expression: `(function() {
        const t = document.querySelector('a[href*="hoc-sinh"].category-thumbnail-link') || document.querySelector('.category-thumbnail-link');
        if (t) {
          const r = t.getBoundingClientRect();
          return { top: r.top + window.scrollY - 100 };
        }
        return { top: 2200 };
      })()`,
      returnByValue: true
    });
    await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${hs.result.value.top})` });
    await new Promise(r => setTimeout(r, 800));

    let snap = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'real_hoc_sinh_thumbnail.png'), Buffer.from(snap.data, 'base64'));
    console.log('Saved real_hoc_sinh_thumbnail.png');

    // Scroll to second thumbnail (Xe đạp trẻ em)
    const te = await send('Runtime.evaluate', {
      expression: `(function() {
        const t = document.querySelector('a[href*="tre-em"].category-thumbnail-link');
        if (t) {
          const r = t.getBoundingClientRect();
          return { top: r.top + window.scrollY - 100 };
        }
        return { top: 3500 };
      })()`,
      returnByValue: true
    });
    await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${te.result.value.top})` });
    await new Promise(r => setTimeout(r, 800));

    snap = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'real_tre_em_thumbnail.png'), Buffer.from(snap.data, 'base64'));
    console.log('Saved real_tre_em_thumbnail.png');

    // Scroll to third thumbnail (Xe đạp thể thao)
    const tt = await send('Runtime.evaluate', {
      expression: `(function() {
        const t = document.querySelector('a[href*="the-thao"].category-thumbnail-link');
        if (t) {
          const r = t.getBoundingClientRect();
          return { top: r.top + window.scrollY - 100 };
        }
        return null;
      })()`,
      returnByValue: true
    });
    if (tt.result.value) {
      await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${tt.result.value.top})` });
      await new Promise(r => setTimeout(r, 800));

      snap = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'real_the_thao_thumbnail.png'), Buffer.from(snap.data, 'base64'));
      console.log('Saved real_the_thao_thumbnail.png');
    }

    ws.close();
  } finally {
    proc.kill();
  }
}

captureRealResult().catch(console.error);
