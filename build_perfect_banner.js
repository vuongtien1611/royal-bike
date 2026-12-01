const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function buildPerfectBanner() {
  const port = 9557;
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

        // 1. Fill base white
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // 2. We want the full photo scene (from x = 1060 to 2172):
        // Raw photo width = 2172 - 1060 = 1112px.
        // At scale 0.6906: width = 768px.
        // If placed at right: x = 2880 - 768 = 2112px.
        // BUT to make the scenery continuous across the middle:
        // What scenery is in raw image?
        // - At x = 1060 to 1250: green trees, pathway, park grass.
        // We can draw a wide background extension of these trees!
        // To extend trees from x = 900 to x = 2200 on canvas:
        // We can sample a slice of trees/pathway from raw (e.g. x = 1060 to 1200, width 140px in raw)
        // and draw it smoothly across the middle!
        
        // Let's create an offscreen canvas for the background scenery:
        const bgCvs = document.createElement('canvas');
        bgCvs.width = targetW;
        bgCvs.height = targetH;
        const bgCtx = bgCvs.getContext('2d');

        // Draw the background trees sampled from x = 1060 to 1200, stretched gently across x = 800 to 2200
        bgCtx.drawImage(raw, 1060, 0, 160, 724, 800, 0, 1400, targetH);

        // Soften and blur the stretched background trees slightly with overlay
        bgCtx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        bgCtx.fillRect(800, 0, 1400, targetH);

        // Draw main photo on the right:
        // Position: destX = targetW - 768 = 2112px.
        // And smooth fade on its left edge:
        bgCtx.drawImage(raw, 1060, 0, 1112, 724, 2112, 0, 768, targetH);

        // Blend the joint at x = 2112:
        const jointGrad = bgCtx.createLinearGradient(2000, 0, 2220, 0);
        jointGrad.addColorStop(0, 'rgba(255,255,255,0.7)');
        jointGrad.addColorStop(0.5, 'rgba(255,255,255,0.3)');
        jointGrad.addColorStop(1, 'rgba(255,255,255,0)');
        bgCtx.fillStyle = jointGrad;
        bgCtx.fillRect(2000, 0, 220, targetH);

        // Now draw bgCvs onto main canvas
        ctx.drawImage(bgCvs, 0, 0);

        // 3. Wide luxury fade from white on the left into the scenery:
        // From x = 600 to x = 1400 (800px wide soft gradient)
        const leftFade = ctx.createLinearGradient(600, 0, 1400, 0);
        leftFade.addColorStop(0, 'rgba(255, 255, 255, 1)');
        leftFade.addColorStop(0.3, 'rgba(255, 255, 255, 0.9)');
        leftFade.addColorStop(0.65, 'rgba(255, 255, 255, 0.5)');
        leftFade.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = leftFade;
        ctx.fillRect(600, 0, 800, targetH);

        // Also fill pure white from 0 to 600
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 600, targetH);

        // 4. Now draw the LEFT TEXT & ORIGINAL RED WAVE starting at x = 0:
        // Text piece in raw: x = 0 to 1060.
        // Rendered width: 1060 * scale = 732px.
        // We draw it directly onto an offscreen canvas
        const tCvs = document.createElement('canvas');
        tCvs.width = 740;
        tCvs.height = targetH;
        const tCtx = tCvs.getContext('2d');
        tCtx.drawImage(raw, 0, 0, 1060, 724, 0, 0, 732, targetH);

        // Soft-fade out the right edge of the text piece (from x = 580 to 732)
        // so any remnant road/tree behind the text fades seamlessly into pure white!
        tCtx.globalCompositeOperation = 'destination-out';
        const maskGrad = tCtx.createLinearGradient(560, 0, 732, 0);
        maskGrad.addColorStop(0, 'rgba(0,0,0,0)');
        maskGrad.addColorStop(1, 'rgba(0,0,0,1)');
        tCtx.fillStyle = maskGrad;
        tCtx.fillRect(560, 0, 172, targetH);

        // Draw text piece onto main canvas at x = 0
        ctx.drawImage(tCvs, 0, 0);

        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'perfect_tre_em_v1.png'), Buffer.from(b64, 'base64'));
    console.log('Saved perfect_tre_em_v1.png');
    ws.close();
  } finally {
    proc.kill();
  }
}

buildPerfectBanner().catch(console.error);
