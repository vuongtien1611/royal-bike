const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testPerfectBlend() {
  const port = 9570;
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

        // Fill base pure white
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // 1. Draw the text piece starting at x = 0:
        // Text piece in raw: x = 0 to 1060.
        // Rendered width: 1060 * scale = 732px.
        const tRawW = 1060;
        const tDestW = Math.round(tRawW * scale); // 732px
        
        // 2. Where is the girl and the scenery?
        // In raw, the girl and bike are at x = 1050 to 1950.
        // The playground and right edge are at x = 1950 to 2172.
        // The red wave at right is at x = 1755 to 2172.
        // What if we draw the photo (x = 800 to 2172) starting at x = 700?
        // Raw photo: x = 800 to 2172 (width 1372px).
        // At scale 0.6906: width = 947px.
        // If drawn starting at x = 650:
        // Photo spans from x = 650 to x = 1597!
        // At x = 650: Soft alpha fade blending with the white text area!
        // At x = 1597: The photo ends.
        // What fills from x = 1597 to 2880?
        // In the park, the playground and trees can be extended to the right!
        // OR: What if the photo is scaled to fill the right half?
        // E.g. raw photo (x = 900 to 2172) scaled with scale = 0.85 (or higher):
        // Height = 724 * 0.85 = 615px (centered vertically, y = -57px).
        // Width = (2172 - 900) * 0.85 = 1081px.
        // Positioned at x = targetW - 1081 = 1799px... BUT that creates a gap in the middle!
        
        // WHAT IF WE FILL THE BACKGROUND SCENERY ACROSS THE ENTIRE RIGHT SIDE (from x = 700 to 2880)?
        // How?
        // Let's create an offscreen scenery plate:
        const bgCvs = document.createElement('canvas');
        bgCvs.width = targetW - 700; // 2180px
        bgCvs.height = targetH;
        const bgCtx = bgCvs.getContext('2d');

        // Draw the right edge scenery (trees, sky, lawn from x = 1750 to 2150 in raw)
        // tiled/stretched across bgCvs:
        // Top 70% is trees and sky:
        bgCtx.drawImage(raw, 1800, 0, 350, 480, 0, 0, bgCvs.width, Math.round(480 * scale));
        // Bottom 30% is lawn and path:
        bgCtx.drawImage(raw, 1800, 480, 350, 244, 0, Math.round(480 * scale), bgCvs.width, Math.round(244 * scale));

        // Draw the scenery onto main canvas from x = 700 to targetW
        ctx.drawImage(bgCvs, 700, 0);

        // Draw the girl and pink bike naturally in the scene:
        // In raw, girl is at x = 950 to 2000.
        // Width = 1050px. At scale 0.6906: width = 725px.
        // Place her at x = 1200:
        // Spans x = 1200 to 1925!
        // Let's draw the girl slice with feathered edges on left and right:
        const gCvs = document.createElement('canvas');
        gCvs.width = 725;
        gCvs.height = targetH;
        const gCtx = gCvs.getContext('2d');
        gCtx.drawImage(raw, 950, 0, 1050, raw.height, 0, 0, 725, targetH);

        // Feather left 120px of gCvs:
        gCtx.globalCompositeOperation = 'destination-out';
        const gLeftFade = gCtx.createLinearGradient(0, 0, 120, 0);
        gLeftFade.addColorStop(0, 'rgba(0,0,0,1)');
        gLeftFade.addColorStop(1, 'rgba(0,0,0,0)');
        gCtx.fillStyle = gLeftFade;
        gCtx.fillRect(0, 0, 120, targetH);

        // Feather right 120px of gCvs:
        const gRightFade = gCtx.createLinearGradient(725 - 120, 0, 725, 0);
        gRightFade.addColorStop(0, 'rgba(0,0,0,0)');
        gRightFade.addColorStop(1, 'rgba(0,0,0,1)');
        gCtx.fillStyle = gRightFade;
        gCtx.fillRect(725 - 120, 0, 120, targetH);

        // Draw feathered girl onto main canvas at x = 1200:
        ctx.drawImage(gCvs, 1200, 0);

        // Now draw the text piece at x = 0:
        const tCvs = document.createElement('canvas');
        tCvs.width = tDestW;
        tCvs.height = targetH;
        const tCtx = tCvs.getContext('2d');
        tCtx.drawImage(raw, 0, 0, tRawW, raw.height, 0, 0, tDestW, targetH);

        // Feather ONLY the rightmost 100px of text piece:
        tCtx.globalCompositeOperation = 'destination-out';
        const tFade = tCtx.createLinearGradient(tDestW - 100, 0, tDestW, 0);
        tFade.addColorStop(0, 'rgba(0,0,0,0)');
        tFade.addColorStop(1, 'rgba(0,0,0,1)');
        tCtx.fillStyle = tFade;
        tCtx.fillRect(tDestW - 100, 0, 100, targetH);

        // Draw text piece onto main canvas
        ctx.drawImage(tCvs, 0, 0);

        // Draw red wave pinned to bottom right:
        const rwW = Math.round(350 * scale);
        ctx.drawImage(raw, raw.width - 350, 0, 350, raw.height, targetW - rwW, 0, rwW, targetH);

        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'test_perfect_blend.png'), Buffer.from(b64, 'base64'));
    console.log('Saved test_perfect_blend.png');
    ws.close();
  } finally {
    proc.kill();
  }
}
testPerfectBlend().catch(console.error);
