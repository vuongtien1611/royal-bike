const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9567;
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

const proc = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=1440,900',
  '--remote-debugging-port=' + port,
  'http://localhost:3000/?v=18'
]);

async function verifyHome() {
  try {
    await new Promise(r => setTimeout(r, 2000));
    const res = await fetch('http://127.0.0.1:' + port + '/json');
    const pages = await res.json();
    const page = pages[0];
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

    // Find all links to brand in the whole page
    const homeBrands = await send('Runtime.evaluate', {
      expression: `(() => {
        const brandLinks = Array.from(document.querySelectorAll('a[href*=\"/san-pham?brand=\"]'));
        return brandLinks.map(a => {
          const img = a.querySelector('img');
          const span = a.querySelector('span');
          return {
            href: a.getAttribute('href'),
            hasImg: !!img,
            imgSrc: img ? img.src : null,
            imgLoaded: img ? (img.complete && img.naturalWidth > 0) : null,
            text: span ? span.textContent.trim() : null
          };
        });
      })()`,
      returnByValue: true
    });
    console.log('Homepage brand links count:', homeBrands.result.value.length);
    console.log(JSON.stringify(homeBrands.result.value, null, 2));

    // Scroll to the brand section
    await send('Runtime.evaluate', {
      expression: `(() => {
        const h2 = Array.from(document.querySelectorAll('h2')).find(el => el.textContent.includes('Bộ sưu tập theo thương hiệu') || el.textContent.includes('Thương hiệu'));
        if (h2) {
          h2.scrollIntoView({ block: 'center' });
        }
      })()`
    });
    await new Promise(r => setTimeout(r, 800));

    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'verified_homepage_brand_section.png'), Buffer.from(shot.data, 'base64'));
    console.log('Saved verified_homepage_brand_section.png');

    ws.close();
  } finally {
    proc.kill();
  }
}

verifyHome();
