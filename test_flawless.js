const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testFlawless() {
  const port = 9558;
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
        const raw = new Image();
        raw.src = '/images/anh-thumnail/ChatGPT Image Nov 24, 2026, 03_28_39 PM-2.png';
        await new Promise(r => raw.onload = r);

        const targetW = 2880;
        const targetH = 500;
        const scale = targetH / 724; // 0.6906

        const cvs = document.createElement('canvas');
        cvs.width = targetW;
        cvs.height = targetH;
        const ctx = cvs.getContext('2d');

        // 1. Fill base pure white (#ffffff)
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // 2. RIGHT PHOTO PIECE:
        // Raw image is 2172 x 724.
        // We take the photo starting from x = 920 (where trees begin, well to the right of text).
        // Photo raw width = 2172 - 920 = 1252px.
        // Photo rendered width at scale 0.6906 = 1252 * 0.6906 = 864px.
        // To make the photo fill more of the right side and place the girl in a balanced position (around 68%):
        // We scale the photo slightly larger (scale = 0.82):
        // At scale 0.82, rendered height = 724 * 0.82 = 594px (only 94px taller than 500, centered vertically: y = -47px).
        // Rendered width = 1252 * 0.82 = 1026px!
        // Aligned to right: destX = targetW - 1026 = 1854px.
        // That means the photo spans from x = 1854 to x = 2880!
        const pScale = 0.80;
        const pRawX = 920;
        const pRawW = raw.width - pRawX; // 1252
        const pDestW = Math.round(pRawW * pScale); // 1001px
        const pDestH = Math.round(raw.height * pScale); // 579px
        const pDestX = targetW - pDestW; // 1879px
        const pDestY = Math.round((targetH - pDestH) / 2); // -39px

        // Draw photo onto offscreen canvas
        const pCvs = document.createElement('canvas');
        pCvs.width = pDestW;
        pCvs.height = targetH;
        const pCtx = pCvs.getContext('2d');
        pCtx.drawImage(raw, pRawX, 0, pRawW, raw.height, 0, pDestY, pDestW, pDestH);

        // Soft-fade the left 320px of the photo using a smooth cubic alpha curve
        pCtx.globalCompositeOperation = 'destination-out';
        const pFade = pCtx.createLinearGradient(0, 0, 320, 0);
        pFade.addColorStop(0, 'rgba(0,0,0,1)');
        pFade.addColorStop(0.3, 'rgba(0,0,0,0.8)');
        pFade.addColorStop(0.7, 'rgba(0,0,0,0.25)');
        pFade.addColorStop(1, 'rgba(0,0,0,0)');
        pCtx.fillStyle = pFade;
        pCtx.fillRect(0, 0, 320, targetH);

        // Draw feathered photo onto main canvas
        ctx.drawImage(pCvs, pDestX, 0);

        // 3. LEFT TEXT & ORIGINAL UNBROKEN RED WAVE:
        // In raw, x = 0 to 1000.
        // At scale = 500 / 724 = 0.6906:
        // Height is exactly 500px, aligning 100% with canvas top and bottom!
        // destX = 0! (Starts at the true left edge, so the red wave is 100% original, continuous, and sharp!)
        const tRawW = 1000;
        const tDestW = Math.round(tRawW * scale); // 690px

        const tCvs = document.createElement('canvas');
        tCvs.width = tDestW;
        tCvs.height = targetH;
        const tCtx = tCvs.getContext('2d');
        tCtx.drawImage(raw, 0, 0, tRawW, raw.height, 0, 0, tDestW, targetH);

        // Soft-fade out the right 240px of the text piece so that any road/trees behind the text
        // dissolve smoothly into the white background!
        tCtx.globalCompositeOperation = 'destination-out';
        const tFade = tCtx.createLinearGradient(tDestW - 240, 0, tDestW, 0);
        tFade.addColorStop(0, 'rgba(0,0,0,0)');
        tFade.addColorStop(0.35, 'rgba(0,0,0,0.3)');
        tFade.addColorStop(0.75, 'rgba(0,0,0,0.85)');
        tFade.addColorStop(1, 'rgba(0,0,0,1)');
        tCtx.fillStyle = tFade;
        tCtx.fillRect(tDestW - 240, 0, 240, targetH);

        // Draw text piece onto main canvas at x = 0
        ctx.drawImage(tCvs, 0, 0);

        // 4. Smooth connecting red wave at bottom:
        // Let's check the bottom of the canvas:
        // From x = 0 to ~600, the original red wave sweeps naturally down!
        // From x = 2300 to 2880, the original right red wave sweeps naturally up!
        // In the center (600 to 2300), the base is pure white, creating an ultra-clean, elegant brand look.

        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'flawless_tre_em.png'), Buffer.from(b64, 'base64'));
    console.log('Saved flawless_tre_em.png');
    ws.close();
  } finally {
    proc.kill();
  }
}

testFlawless().catch(console.error);
