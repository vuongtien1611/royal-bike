const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testContinuity() {
  const port = 9566;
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
        const scale = targetH / 724; // 0.6906

        const cvs = document.createElement('canvas');
        cvs.width = targetW;
        cvs.height = targetH;
        const ctx = cvs.getContext('2d');

        // Fill pure white
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // 1. Draw the COMPLETE, UNBROKEN raw image starting at x = 0!
        // At scale 0.6906: width = 1500px, height = 500px.
        // In this 1500px:
        // - Text, logo, badge are 100% vector-crisp and unbroken at x = 0 to 730
        // - Red wave at bottom-left starts at x = 0 perfectly smooth
        // - The middle park path and trees connect text and girl organically with ZERO gap
        // - The girl and pink bike are 100% proportional, sharp, full height at x = 800 to 1450
        const rawW = Math.round(raw.width * scale);
        ctx.drawImage(raw, 0, 0, raw.width, raw.height, 0, 0, rawW, targetH);

        // 2. NOW: From x = 1450 to 2880 (the right 1430px):
        // In the raw image, what is at x = 1800 to 2172 (the rightmost 372px)?
        // Trees, lawn, playground, and the red decorative wave!
        // Let's create an extended scenery plate for the right side:
        // To extend naturally without visible repetition:
        // We can sample the scenery from raw (x = 1800 to 2172) and tile/mirror or stretch softly:
        const scRawX = 1800;
        const scRawW = raw.width - scRawX;
        
        // Mirror horizontally to continue the trees and lawn smoothly:
        const scCvs = document.createElement('canvas');
        scCvs.width = targetW - rawW + 200; // 1580px
        scCvs.height = targetH;
        const scCtx = scCvs.getContext('2d');

        // Draw mirrored scenery tile
        scCtx.save();
        scCtx.translate(scCvs.width, 0);
        scCtx.scale(-1, 1);
        scCtx.drawImage(raw, scRawX, 0, scRawW, raw.height, 0, 0, scCvs.width, targetH);
        scCtx.restore();

        // Blend the joint at x = rawW with a 150px linear gradient
        const blendCvs = document.createElement('canvas');
        blendCvs.width = scCvs.width;
        blendCvs.height = targetH;
        const bCtx = blendCvs.getContext('2d');
        bCtx.drawImage(scCvs, 0, 0);

        bCtx.globalCompositeOperation = 'destination-in';
        const bGrad = bCtx.createLinearGradient(0, 0, 150, 0);
        bGrad.addColorStop(0, 'rgba(0,0,0,0)');
        bGrad.addColorStop(1, 'rgba(0,0,0,1)');
        bCtx.fillStyle = bGrad;
        bCtx.fillRect(0, 0, scCvs.width, targetH);

        ctx.drawImage(blendCvs, rawW - 100, 0);

        // 3. Right edge decorative red wave:
        // In raw, the red wave at bottom right (x = 1800 to 2172, y = 600 to 724)
        // Curves up to the right bottom corner!
        // Let's draw the original red wave slice pinned to the bottom-right corner of the canvas:
        const waveRawW = 350;
        const waveDestW = Math.round(waveRawW * scale);
        ctx.drawImage(raw, raw.width - waveRawW, 0, waveRawW, raw.height, targetW - waveDestW, 0, waveDestW, targetH);

        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'test_perfect_continuity.png'), Buffer.from(b64, 'base64'));
    console.log('Saved test_perfect_continuity.png');
    ws.close();
  } finally {
    proc.kill();
  }
}
testContinuity().catch(console.error);
