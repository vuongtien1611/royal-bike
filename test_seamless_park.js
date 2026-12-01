const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testSeamlessPark() {
  const port = 9335;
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

        // 2. Continuous Background:
        // In raw (2172 x 724):
        // Playground slice: x = 1800 to 2100 (width 300px) has clean trees at top (y=0..350) and green grass at bottom (y=350..724).
        // Let's create an environmental background canvas:
        const envCvs = document.createElement('canvas');
        envCvs.width = targetW;
        envCvs.height = targetH;
        const envCtx = envCvs.getContext('2d');

        // Draw clean park trees (from playground x=1850..2150, y=0..350) across middle (x=700..2200, y=0..250)
        envCtx.drawImage(raw, 1850, 0, 280, 350, 700, 0, 1500, 260);

        // Draw clean park grass/pavement (from playground x=1850..2150, y=350..724) across middle (x=700..2200, y=250..500)
        envCtx.drawImage(raw, 1850, 350, 280, 374, 700, 250, 1500, 250);

        // Apply a gentle blur / soft focus to the middle background
        envCtx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        envCtx.fillRect(700, 0, 1500, targetH);

        // Draw main photo on the right:
        // In raw, photo is x = 1100 to 2172 (width 1072).
        // At scale 0.6906: width = 740px.
        // Place at destX = targetW - 740 = 2140px.
        envCtx.drawImage(raw, 1100, 0, 1072, 724, 2140, 0, 740, targetH);

        // Soft linear gradient blend between middle environmental background and main photo (at x = 2140)
        const photoBlend = envCtx.createLinearGradient(2020, 0, 2180, 0);
        photoBlend.addColorStop(0, 'rgba(255,255,255,0.4)');
        photoBlend.addColorStop(1, 'rgba(255,255,255,0)');
        envCtx.fillStyle = photoBlend;
        envCtx.fillRect(2020, 0, 160, targetH);

        // Draw envCvs onto main canvas
        ctx.drawImage(envCvs, 0, 0);

        // 3. Ultra-soft feather from white text area into the park background:
        // Transition smoothly from x = 600 to x = 1200 (600px wide natural soft glow)
        const whiteFeather = ctx.createLinearGradient(600, 0, 1200, 0);
        whiteFeather.addColorStop(0, 'rgba(255, 255, 255, 1)');
        whiteFeather.addColorStop(0.35, 'rgba(255, 255, 255, 0.95)');
        whiteFeather.addColorStop(0.65, 'rgba(255, 255, 255, 0.5)');
        whiteFeather.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = whiteFeather;
        ctx.fillRect(600, 0, 600, targetH);

        // Solid pure white from x = 0 to 600
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 600, targetH);

        // 4. Draw the left text piece and original red ribbon starting at x = 0:
        // In raw, x = 0 to 1050.
        // Rendered width: 1050 * scale = 725px.
        const tCvs = document.createElement('canvas');
        tCvs.width = 725;
        tCvs.height = targetH;
        const tCtx = tCvs.getContext('2d');
        tCtx.drawImage(raw, 0, 0, 1050, 724, 0, 0, 725, targetH);

        // Soft-fade the right edge of tCvs (from x = 520 to 725)
        tCtx.globalCompositeOperation = 'destination-out';
        const tGrad = tCtx.createLinearGradient(500, 0, 725, 0);
        tGrad.addColorStop(0, 'rgba(0,0,0,0)');
        tGrad.addColorStop(0.5, 'rgba(0,0,0,0.5)');
        tGrad.addColorStop(1, 'rgba(0,0,0,1)');
        tCtx.fillStyle = tGrad;
        tCtx.fillRect(500, 0, 225, targetH);

        // Draw tCvs onto main canvas at x = 0
        ctx.drawImage(tCvs, 0, 0);

        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'test_seamless_park.png'), Buffer.from(b64, 'base64'));
    console.log('Saved test_seamless_park.png');
    ws.close();
  } finally {
    proc.kill();
  }
}

testSeamlessPark().catch(console.error);
