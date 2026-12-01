const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function testComposite() {
  const port = 9667;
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
        const img = new Image();
        img.src = '/images/anh-thumnail/ChatGPT Image Nov 24, 2026, 03_28_39 PM-2.png';
        await new Promise(r => img.onload = r);

        const targetW = 2880;
        const targetH = 500;
        const scale = targetH / 724; // 0.6906

        const cvs = document.createElement('canvas');
        cvs.width = targetW;
        cvs.height = targetH;
        const ctx = cvs.getContext('2d');

        // Fill white
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // Approach:
        // 1. Right side: The full park photo from x = 600 to 2172
        //    Rendered width: (2172 - 600) * scale = 1572 * 0.6906 = 1086px
        //    Position on right: destX = targetW - 1086 = 1794px
        //    Wait! If we scale the photo to be larger (e.g. height 500, but from x=450 to 2172)
        //    Photo raw width: 2172 - 450 = 1722px. Rendered: 1189px -> destX = 1691px.
        
        // 2. But look at the trees between 600 and 1000 in raw:
        //    In raw image, the trees and pathway extend from x=600 to x=1100.
        //    We can draw the background trees tiling/stretching smoothly from x=700 to x=1700!
        
        // Let's create an offscreen canvas for the background park
        // Draw the park scene (x=500 to 2172)
        const photoSrcX = 550;
        const photoSrcW = img.width - photoSrcX;
        const photoDestW = photoSrcW * scale;
        const photoDestX = targetW - photoDestW;
        
        // Draw park background stretched across the middle
        // From x=800 to photoDestX + 200: sample trees from raw (x=600 to 900)
        ctx.drawImage(img, 650, 0, 300, 724, 800, 0, photoDestX - 700, targetH);
        
        // Soft white fade over the middle trees so it transitions softly into the white text area
        const midGrad = ctx.createLinearGradient(700, 0, photoDestX + 150, 0);
        midGrad.addColorStop(0, '#ffffff');
        midGrad.addColorStop(0.3, 'rgba(255,255,255,0.85)');
        midGrad.addColorStop(0.7, 'rgba(255,255,255,0.4)');
        midGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = midGrad;
        ctx.fillRect(700, 0, photoDestX - 700 + 150, targetH);

        // Draw the main photo on right
        ctx.drawImage(img, photoSrcX, 0, photoSrcW, 724, photoDestX, 0, photoDestW, targetH);
        
        // Soft gradient on left edge of main photo
        const pGrad = ctx.createLinearGradient(photoDestX, 0, photoDestX + 120, 0);
        pGrad.addColorStop(0, 'rgba(255,255,255,0.9)');
        pGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = pGrad;
        ctx.fillRect(photoDestX - 5, 0, 130, targetH);

        // Now draw the LEFT SIDE (x=0 to 1050) starting at destX = 0!
        // This ensures the red wave at x=0 is 100% ORIGINAL AND UNBROKEN!
        const textSrcW = 1050;
        const textDestW = textSrcW * scale; // ~725px
        ctx.drawImage(img, 0, 0, textSrcW, 724, 0, 0, textDestW, targetH);

        // Blend the right edge of text piece into the middle background
        const textGrad = ctx.createLinearGradient(textDestW - 140, 0, textDestW, 0);
        textGrad.addColorStop(0, 'rgba(255,255,255,0)');
        textGrad.addColorStop(1, 'rgba(255,255,255,1)');
        // Wait, instead of covering with white, let's keep the trees!

        return cvs.toDataURL('image/png');
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    const b64 = evalRes.result.value.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(artifactDir, 'test_composite_tre_em.png'), Buffer.from(b64, 'base64'));
    console.log('Saved test_composite_tre_em.png');
    ws.close();
  } finally {
    proc.kill();
  }
}

testComposite().catch(console.error);
