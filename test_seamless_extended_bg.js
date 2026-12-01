const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testExtendedBg() {
  const port = 9572;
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
        // What scenery pixels are in raw?
        // Upper background (trees, sky, soft sunlight):
        // Sample trees from x = 1800 to 2100 (upper 450px):
        // We stretch this softly across x = 800 to targetW to form a continuous sunlit park atmosphere:
        const bgCvs = document.createElement('canvas');
        bgCvs.width = targetW;
        bgCvs.height = targetH;
        const bgCtx = bgCvs.getContext('2d');

        // Fill background with soft sky/trees gradient:
        const skyGrad = bgCtx.createLinearGradient(0, 0, 0, targetH);
        skyGrad.addColorStop(0, '#E8F5E9');
        skyGrad.addColorStop(0.3, '#F1F8E9');
        skyGrad.addColorStop(0.7, '#DCEDC8');
        skyGrad.addColorStop(1, '#C5E1A5');
        bgCtx.fillStyle = skyGrad;
        bgCtx.fillRect(800, 0, targetW - 800, targetH);

        // Draw blurred background trees from raw across the right side:
        bgCtx.save();
        bgCtx.filter = 'blur(12px)';
        bgCtx.drawImage(raw, 1800, 0, 350, 450, 800, -20, targetW - 800, Math.round(450 * scale) + 40);
        // Pathway and lawn at bottom:
        bgCtx.drawImage(raw, 1800, 450, 350, 274, 800, Math.round(450 * scale) - 10, targetW - 800, Math.round(274 * scale) + 20);
        bgCtx.restore();

        // 2. MAIN PHOTO (Intact, crisp, unblurred):
        // In raw, girl + bike + playground is x = 950 to 2172 (width 1222px).
        // At scale 0.6906: width = 844px.
        // Place her at destX = targetW - 844 (or destX = 1750, leaving right margin for playground):
        const pRawX = 950;
        const pRawW = raw.width - pRawX;
        const pDestW = Math.round(pRawW * scale); // 844px
        const pDestX = targetW - pDestW; // 2036px

        // Draw photo onto bgCvs with smooth alpha dissolve on left 200px:
        const pCvs = document.createElement('canvas');
        pCvs.width = pDestW;
        pCvs.height = targetH;
        const pCtx = pCvs.getContext('2d');
        pCtx.drawImage(raw, pRawX, 0, pRawW, raw.height, 0, 0, pDestW, targetH);

        // Feather left 180px of pCvs:
        pCtx.globalCompositeOperation = 'destination-out';
        const pFade = pCtx.createLinearGradient(0, 0, 180, 0);
        pFade.addColorStop(0, 'rgba(0,0,0,1)');
        pFade.addColorStop(0.5, 'rgba(0,0,0,0.5)');
        pFade.addColorStop(1, 'rgba(0,0,0,0)');
        pCtx.fillStyle = pFade;
        pCtx.fillRect(0, 0, 180, targetH);

        // Draw crisp photo over blurred background
        bgCtx.drawImage(pCvs, pDestX, 0);

        // 3. Luxurious fade from white text area into background scenery:
        // From x = 700 to x = 1200 (500px ultra-smooth transition from white to park)
        const transFade = bgCtx.createLinearGradient(700, 0, 1200, 0);
        transFade.addColorStop(0, 'rgba(255,255,255,1)');
        transFade.addColorStop(0.4, 'rgba(255,255,255,0.85)');
        transFade.addColorStop(0.7, 'rgba(255,255,255,0.4)');
        transFade.addColorStop(1, 'rgba(255,255,255,0)');
        bgCtx.fillStyle = transFade;
        bgCtx.fillRect(700, 0, 500, targetH);

        // Also fill pure white from 0 to 700 on bgCvs
        bgCtx.fillStyle = '#ffffff';
        bgCtx.fillRect(0, 0, 700, targetH);

        // Draw bgCvs onto main canvas
        ctx.drawImage(bgCvs, 0, 0);

        // 4. DRAW CRISP TEXT & UNBROKEN RED WAVE:
        // In raw, x = 0 to 1000 has 100% of text and left wave:
        const tRawW = 1000;
        const tDestW = Math.round(tRawW * scale); // 690px
        const tCvs = document.createElement('canvas');
        tCvs.width = tDestW;
        tCvs.height = targetH;
        const tCtx = tCvs.getContext('2d');
        tCtx.drawImage(raw, 0, 0, tRawW, raw.height, 0, 0, tDestW, targetH);

        // Feather only rightmost 80px of text piece:
        tCtx.globalCompositeOperation = 'destination-out';
        const tFade = tCtx.createLinearGradient(tDestW - 80, 0, tDestW, 0);
        tFade.addColorStop(0, 'rgba(0,0,0,0)');
        tFade.addColorStop(1, 'rgba(0,0,0,1)');
        tCtx.fillStyle = tFade;
        tCtx.fillRect(tDestW - 80, 0, 80, targetH);

        // Draw text piece onto main canvas at x = 0
        ctx.drawImage(tCvs, 0, 0);

        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'test_extended_bg.png'), Buffer.from(b64, 'base64'));
    console.log('Saved test_extended_bg.png');
    ws.close();
  } finally {
    proc.kill();
  }
}
testExtendedBg().catch(console.error);
