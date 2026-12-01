const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testFlawlessV2() {
  const port = 9559;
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
        // Start strictly at pRawX = 1070 (after "trẻ em" ends at 1055px!)
        // In raw, photo is from 1070 to 2172 (width 1102).
        // With scale = 0.82:
        const pScale = 0.80;
        const pRawX = 1070;
        const pRawW = raw.width - pRawX; // 1102px
        const pDestW = Math.round(pRawW * pScale); // 882px
        const pDestH = Math.round(raw.height * pScale); // 579px
        const pDestX = targetW - pDestW; // 1998px
        const pDestY = Math.round((targetH - pDestH) / 2); // -39px

        const pCvs = document.createElement('canvas');
        pCvs.width = pDestW;
        pCvs.height = targetH;
        const pCtx = pCvs.getContext('2d');
        pCtx.drawImage(raw, pRawX, 0, pRawW, raw.height, 0, pDestY, pDestW, pDestH);

        // Soft-fade the left 240px of the photo (smooth cubic alpha gradient)
        pCtx.globalCompositeOperation = 'destination-out';
        const pFade = pCtx.createLinearGradient(0, 0, 240, 0);
        pFade.addColorStop(0, 'rgba(0,0,0,1)');
        pFade.addColorStop(0.3, 'rgba(0,0,0,0.7)');
        pFade.addColorStop(0.7, 'rgba(0,0,0,0.2)');
        pFade.addColorStop(1, 'rgba(0,0,0,0)');
        pCtx.fillStyle = pFade;
        pCtx.fillRect(0, 0, 240, targetH);

        // Draw feathered photo onto main canvas
        ctx.drawImage(pCvs, pDestX, 0);

        // 3. LEFT TEXT & ORIGINAL UNBROKEN RED WAVE:
        // In raw, x = 0 to 1060 contains 100% of the text and badge.
        // At scale 0.6906: rendered width = 732px.
        // destX = 0! (Starts at the true left edge)
        const tRawW = 1060;
        const tDestW = Math.round(tRawW * scale); // 732px

        const tCvs = document.createElement('canvas');
        tCvs.width = tDestW;
        tCvs.height = targetH;
        const tCtx = tCvs.getContext('2d');
        tCtx.drawImage(raw, 0, 0, tRawW, raw.height, 0, 0, tDestW, targetH);

        // Soft-fade ONLY the rightmost 110px of tCvs (from x = 622 to 732)
        // All text and badges are before x = 620, so 100% of text remains crisp and opaque!
        tCtx.globalCompositeOperation = 'destination-out';
        const tFade = tCtx.createLinearGradient(tDestW - 110, 0, tDestW, 0);
        tFade.addColorStop(0, 'rgba(0,0,0,0)');
        tFade.addColorStop(0.4, 'rgba(0,0,0,0.4)');
        tFade.addColorStop(1, 'rgba(0,0,0,1)');
        tCtx.fillStyle = tFade;
        tCtx.fillRect(tDestW - 110, 0, 110, targetH);

        // Draw text piece onto main canvas at x = 0
        ctx.drawImage(tCvs, 0, 0);

        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'flawless_tre_em_v2.png'), Buffer.from(b64, 'base64'));
    console.log('Saved flawless_tre_em_v2.png');
    ws.close();
  } finally {
    proc.kill();
  }
}

testFlawlessV2().catch(console.error);
