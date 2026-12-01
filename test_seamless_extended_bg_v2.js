const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testExtendedBgV2() {
  const port = 9573;
  const proc = spawn(chromePath, ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + port, 'http://localhost:3000/']);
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

    const evalRes = await send('Runtime.evaluate', {
      expression: `(async function() {
        const raw = new Image();
        raw.src = '/images/anh-thumnail/ChatGPT Image Nov 24, 2026, 03_28_39 PM-2.png';
        await new Promise(r => raw.onload = r);

        const targetW = 2880;
        const targetH = 500;
        const scale = targetH / raw.height; // 0.6906

        const cvs = document.createElement('canvas');
        cvs.width = targetW;
        cvs.height = targetH;
        const ctx = cvs.getContext('2d');

        // Base white
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // 1. EXTENDED BACKGROUND PLATE:
        const bgCvs = document.createElement('canvas');
        bgCvs.width = targetW;
        bgCvs.height = targetH;
        const bgCtx = bgCvs.getContext('2d');

        // Fill background with park sky/trees gradient
        const skyGrad = bgCtx.createLinearGradient(0, 0, 0, targetH);
        skyGrad.addColorStop(0, '#E8F5E9');
        skyGrad.addColorStop(0.35, '#F1F8E9');
        skyGrad.addColorStop(0.7, '#E0EED0');
        skyGrad.addColorStop(1, '#C5DFA0');
        bgCtx.fillStyle = skyGrad;
        bgCtx.fillRect(700, 0, targetW - 700, targetH);

        // Sample clean trees & sky from x = 1070 to 1250 (upper 350px - zero tire, zero bike!)
        bgCtx.save();
        bgCtx.filter = 'blur(16px)';
        bgCtx.drawImage(raw, 1070, 0, 180, 350, 700, -20, targetW - 700, Math.round(350 * scale) + 40);
        // Clean path and grass (y = 520 to 724, x = 1070 to 1250 - zero bike!)
        bgCtx.drawImage(raw, 1070, 520, 180, 204, 700, Math.round(520 * scale) - 20, targetW - 700, Math.round(204 * scale) + 40);
        bgCtx.restore();

        // 2. MAIN PHOTO PIECE (Start strictly at pRawX = 1070 to avoid ghost letters!):
        const pRawX = 1070;
        const pRawW = raw.width - pRawX; // 1102px
        const pDestW = Math.round(pRawW * scale); // 761px
        const pDestX = targetW - pDestW; // 2119px

        const pCvs = document.createElement('canvas');
        pCvs.width = pDestW;
        pCvs.height = targetH;
        const pCtx = pCvs.getContext('2d');
        pCtx.drawImage(raw, pRawX, 0, pRawW, raw.height, 0, 0, pDestW, targetH);

        // Feather left 220px of pCvs:
        pCtx.globalCompositeOperation = 'destination-out';
        const pFade = pCtx.createLinearGradient(0, 0, 220, 0);
        pFade.addColorStop(0, 'rgba(0,0,0,1)');
        pFade.addColorStop(0.4, 'rgba(0,0,0,0.6)');
        pFade.addColorStop(0.8, 'rgba(0,0,0,0.15)');
        pFade.addColorStop(1, 'rgba(0,0,0,0)');
        pCtx.fillStyle = pFade;
        pCtx.fillRect(0, 0, 220, targetH);

        // Draw crisp photo over background
        bgCtx.drawImage(pCvs, pDestX, 0);

        // 3. Luxurious fade from white text area into background scenery:
        // From x = 700 to x = 1200
        const transFade = bgCtx.createLinearGradient(700, 0, 1200, 0);
        transFade.addColorStop(0, 'rgba(255,255,255,1)');
        transFade.addColorStop(0.4, 'rgba(255,255,255,0.85)');
        transFade.addColorStop(0.75, 'rgba(255,255,255,0.3)');
        transFade.addColorStop(1, 'rgba(255,255,255,0)');
        bgCtx.fillStyle = transFade;
        bgCtx.fillRect(700, 0, 500, targetH);

        // Pure white behind text
        bgCtx.fillStyle = '#ffffff';
        bgCtx.fillRect(0, 0, 700, targetH);

        // Draw bgCvs onto main canvas
        ctx.drawImage(bgCvs, 0, 0);

        // 4. DRAW CRISP TEXT & UNBROKEN RED WAVE:
        // In raw, x = 0 to 1065 (100% of "Xe đạp trẻ em" and badge!):
        const tRawW = 1065;
        const tDestW = Math.round(tRawW * scale); // 736px
        const tCvs = document.createElement('canvas');
        tCvs.width = tDestW;
        tCvs.height = targetH;
        const tCtx = tCvs.getContext('2d');
        tCtx.drawImage(raw, 0, 0, tRawW, raw.height, 0, 0, tDestW, targetH);

        // Feather only rightmost 80px (from x = 656 to 736):
        // Note: all text and badges end before x = 650 at scale 0.6906!
        // In raw, "em" ends at x = 1055px -> at scale 0.6906: x = 728px.
        // So we feather from 710 to 736 only, OR feather the background without touching text!
        tCtx.globalCompositeOperation = 'destination-out';
        const tFade = tCtx.createLinearGradient(tDestW - 40, 0, tDestW, 0);
        tFade.addColorStop(0, 'rgba(0,0,0,0)');
        tFade.addColorStop(1, 'rgba(0,0,0,1)');
        tCtx.fillStyle = tFade;
        tCtx.fillRect(tDestW - 40, 0, 40, targetH);

        // Draw text piece onto main canvas at x = 0
        ctx.drawImage(tCvs, 0, 0);

        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'test_extended_bg_v2.png'), Buffer.from(b64, 'base64'));
    console.log('Saved test_extended_bg_v2.png');
    ws.close();
  } finally {
    proc.kill();
  }
}
testExtendedBgV2().catch(console.error);
