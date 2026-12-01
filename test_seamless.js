const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testSeamless() {
  const port = 9112;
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
        const cvs = document.createElement('canvas');
        cvs.width = targetW;
        cvs.height = targetH;
        const ctx = cvs.getContext('2d');

        // 1. Fill base with pure white
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // 2. We want the photo (trees + girl + playground) to fill from x = 1100 to x = 2880
        // In raw image (2172 x 724):
        // Trees start at x = 600
        // Girl is at x = 1150 to 1750
        // Playground is at x = 1750 to 2172
        // If we draw from x = 600 to 2172 (width 1572 in raw):
        // Let's scale it so height = targetH = 500:
        // Photo width on canvas = 1572 * (500 / 724) = 1086px
        // But if destX = 2880 - 1086 = 1794, the photo only starts at 1794 (too far right!).
        // HOW to make the photo start at x = 1150 on canvas?
        // Let's scale the photo slightly larger or draw the scenery from x = 400!
        // In raw, x = 400 to 800 has trees fading into white!
        // If we draw raw from x = 500 to 2172:
        // Scale factor: if we scale proportionally to height = 500:
        // Or if we scale with height = 540 and center vertically:
        const photoScale = 500 / 724; // 0.6906
        
        // Let's draw the park scenery across the right 60% of the canvas:
        // In raw image, x = 650 to 1100 is trees and pathway.
        // We can draw a wide background of the trees:
        const destPhotoX = 1180; // Starts at 41% of canvas!
        const destPhotoW = targetW - destPhotoX; // 1700px
        
        // Draw the raw photo (x=500 to 2172) scaled to cover destPhotoW and targetH:
        // In raw, width is 2172 - 500 = 1672.
        // destPhotoW = 1700, targetH = 500. Scale = 1700 / 1672 = 1.016!
        // That means the photo is almost EXACT natural scale!
        ctx.drawImage(raw, 500, 0, 1672, 724, destPhotoX, 0, destPhotoW, targetH);

        // 3. Wide, smooth luxury gradient on the left edge of the photo:
        // Transitions from pure white at x = destPhotoX - 50 to transparent at x = destPhotoX + 380!
        const fadeGrad = ctx.createLinearGradient(destPhotoX - 20, 0, destPhotoX + 350, 0);
        fadeGrad.addColorStop(0, '#ffffff');
        fadeGrad.addColorStop(0.35, 'rgba(255, 255, 255, 0.95)');
        fadeGrad.addColorStop(0.65, 'rgba(255, 255, 255, 0.5)');
        fadeGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = fadeGrad;
        ctx.fillRect(destPhotoX - 30, 0, 390, targetH);

        // 4. Now draw the LEFT SIDE (x = 0 to 1050 in raw):
        // In raw, x = 0 to 1050 has:
        // - Royal Bike crown logo at x = 70, y = 50
        // - "Xe đạp trẻ em" at x = 70, y = 200
        // - Badge at x = 70, y = 430
        // - Red ribbon wave on bottom-left at x = 0 to 800
        // Draw it starting at x = 0!
        const textSrcW = 1050;
        const textDestW = textSrcW * photoScale; // ~725px
        
        // Draw onto a temporary canvas so we can soft-mask its right edge
        const tCvs = document.createElement('canvas');
        tCvs.width = textDestW;
        tCvs.height = targetH;
        const tCtx = tCvs.getContext('2d');
        tCtx.drawImage(raw, 0, 0, textSrcW, 724, 0, 0, textDestW, targetH);

        // Soft fade out the right edge of this text piece (from x = textDestW - 150 to textDestW)
        // so any trees behind the badge fade seamlessly into the background!
        tCtx.globalCompositeOperation = 'destination-out';
        const maskGrad = tCtx.createLinearGradient(textDestW - 160, 0, textDestW, 0);
        maskGrad.addColorStop(0, 'rgba(0,0,0,0)');
        maskGrad.addColorStop(1, 'rgba(0,0,0,1)');
        tCtx.fillStyle = maskGrad;
        tCtx.fillRect(textDestW - 160, 0, 160, targetH);

        // Draw the text piece at x = 0
        ctx.drawImage(tCvs, 0, 0);

        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'test_seamless_tre_em.png'), Buffer.from(b64, 'base64'));
    console.log('Saved test_seamless_tre_em.png');
    ws.close();
  } finally {
    proc.kill();
  }
}

testSeamless().catch(console.error);
