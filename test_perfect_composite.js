const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testPerfectComposite() {
  const port = 9887;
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

        // 1. Base pure white
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // 2. Continuous Scenery (Park background)
        // In raw (2172 x 724):
        // Girl + playground: x = 1100 to 2172 (width 1072)
        // Scaled to height 500: width is 1072 * scale = 740px.
        // Place on the right: destX = 2880 - 740 = 2140.
        // Now, what scenery connects from x = 700 to x = 2140?
        // In raw, at x = 1800 to 2150 (playground): green trees & lawn!
        // At x = 1100 to 1250: green trees & pavement!
        // We can create a seamless middle background using the clean trees and pavement:
        const bgCvs = document.createElement('canvas');
        bgCvs.width = targetW;
        bgCvs.height = targetH;
        const bgCtx = bgCvs.getContext('2d');

        // Sample clean trees (y=0..380) and clean pavement (y=480..724) from x=1100..1220
        // Draw across x = 800 to 2160
        bgCtx.drawImage(raw, 1100, 0, 100, 724, 800, 0, 1360, targetH);
        
        // Draw the girl and playground at 2140
        bgCtx.drawImage(raw, 1100, 0, 1072, 724, 2140, 0, 740, targetH);

        // Soft blend where the trees meet at 2140
        const blendGrad = bgCtx.createLinearGradient(2060, 0, 2200, 0);
        blendGrad.addColorStop(0, 'rgba(255,255,255,0.6)');
        blendGrad.addColorStop(0.5, 'rgba(255,255,255,0.2)');
        blendGrad.addColorStop(1, 'rgba(255,255,255,0)');
        bgCtx.fillStyle = blendGrad;
        bgCtx.fillRect(2060, 0, 140, targetH);

        // Draw bgCvs onto main canvas
        ctx.drawImage(bgCvs, 0, 0);

        // 3. Ultra-soft feather gradient connecting the white text background into the scenery
        // From x = 600 to x = 1400 (800px wide natural feather)
        const feather = ctx.createLinearGradient(600, 0, 1300, 0);
        feather.addColorStop(0, 'rgba(255, 255, 255, 1)');
        feather.addColorStop(0.4, 'rgba(255, 255, 255, 0.92)');
        feather.addColorStop(0.7, 'rgba(255, 255, 255, 0.45)');
        feather.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = feather;
        ctx.fillRect(600, 0, 700, targetH);

        // Solid white from x = 0 to 600
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 600, targetH);

        // 4. Now draw the left side with ORIGINAL UNBROKEN red wave starting from x = 0:
        // In raw, x = 0 to 1050:
        // Text + red wave at bottom + logo at top
        const textSrcW = 1050;
        const textDestW = textSrcW * scale; // ~725px

        const tCvs = document.createElement('canvas');
        tCvs.width = textDestW;
        tCvs.height = targetH;
        const tCtx = tCvs.getContext('2d');
        tCtx.drawImage(raw, 0, 0, textSrcW, 724, 0, 0, textDestW, targetH);

        // Soft-fade the right edge of tCvs (from 550 to 725)
        tCtx.globalCompositeOperation = 'destination-out';
        const tGrad = tCtx.createLinearGradient(540, 0, textDestW, 0);
        tGrad.addColorStop(0, 'rgba(0,0,0,0)');
        tGrad.addColorStop(1, 'rgba(0,0,0,1)');
        tCtx.fillStyle = tGrad;
        tCtx.fillRect(540, 0, textDestW - 540, targetH);

        // Draw tCvs onto main canvas at x = 0
        ctx.drawImage(tCvs, 0, 0);

        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'test_perfect_composite.png'), Buffer.from(b64, 'base64'));
    console.log('Saved test_perfect_composite.png');
    ws.close();
  } finally {
    proc.kill();
  }
}

testPerfectComposite().catch(console.error);
