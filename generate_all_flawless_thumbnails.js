const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';
const outDir = 'c:\\Users\\Admin\\Documents\\web-ban-xe-dap\\images\\thumbnails';

const configs = [
  {
    key: 'hoc_sinh',
    file: 'ChatGPT Image Nov 24, 2026, 03_28_38 PM-1.png',
    tCutX: 1140,
    pStartX: 1140,
    skyTop: '#EFF6FF',
    skyMid: '#F8FAFC',
    groundCol: '#CBD5E1',
    cleanBgX: 1140,
    cleanBgW: 160
  },
  {
    key: 'tre_em',
    file: 'ChatGPT Image Nov 24, 2026, 03_28_39 PM-2.png',
    tCutX: 1070,
    pStartX: 1070,
    skyTop: '#E8F5E9',
    skyMid: '#F1F8E9',
    groundCol: '#C5DFA0',
    cleanBgX: 1070,
    cleanBgW: 160
  },
  {
    key: 'the_thao',
    file: 'ChatGPT Image Nov 24, 2026, 03_28_40 PM-3.png',
    tCutX: 1140,
    pStartX: 1140,
    skyTop: '#F0FDF4',
    skyMid: '#F8FAFC',
    groundCol: '#CBD5E1',
    cleanBgX: 1140,
    cleanBgW: 160
  },
  {
    key: 'xe_dua',
    file: 'ChatGPT Image Nov 24, 2026, 03_28_40 PM-4.png',
    tCutX: 990,
    pStartX: 990,
    skyTop: '#E0F2FE',
    skyMid: '#F0F9FF',
    groundCol: '#94A3B8',
    cleanBgX: 990,
    cleanBgW: 180
  },
  {
    key: 'xe_nu',
    file: 'ChatGPT Image Nov 24, 2026, 03_28_41 PM-5.png',
    tCutX: 990,
    pStartX: 990,
    skyTop: '#FFF1F2',
    skyMid: '#FFFBEB',
    groundCol: '#E2E8F0',
    cleanBgX: 990,
    cleanBgW: 180
  }
];

async function generateAll() {
  const port = 9575;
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

    for (const cfg of configs) {
      console.log('Generating for:', cfg.key);
      const evalRes = await send('Runtime.evaluate', {
        expression: `(async function() {
          const raw = new Image();
          raw.src = '/images/anh-thumnail/${cfg.file}';
          await new Promise(r => raw.onload = r);

          // === 1. DESKTOP MASTER (2880 x 500, ratio 5.76:1) ===
          const targetW = 2880;
          const targetH = 500;
          const scale = targetH / raw.height; // 0.6906

          const cvs = document.createElement('canvas');
          cvs.width = targetW;
          cvs.height = targetH;
          const ctx = cvs.getContext('2d');

          // Base pure white
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, targetW, targetH);

          // Scenery background plate
          const bgCvs = document.createElement('canvas');
          bgCvs.width = targetW;
          bgCvs.height = targetH;
          const bgCtx = bgCvs.getContext('2d');

          // Gradient atmosphere
          const grad = bgCtx.createLinearGradient(0, 0, 0, targetH);
          grad.addColorStop(0, '${cfg.skyTop}');
          grad.addColorStop(0.4, '${cfg.skyMid}');
          grad.addColorStop(1, '${cfg.groundCol}');
          bgCtx.fillStyle = grad;
          bgCtx.fillRect(700, 0, targetW - 700, targetH);

          // Sample clean upper scenery & sky (zero bike, zero text)
          bgCtx.save();
          bgCtx.filter = 'blur(16px)';
          bgCtx.drawImage(raw, ${cfg.cleanBgX}, 0, ${cfg.cleanBgW}, 350, 700, -20, targetW - 700, Math.round(350 * scale) + 40);
          // Sample clean lower pavement/ground
          bgCtx.drawImage(raw, ${cfg.cleanBgX}, 500, ${cfg.cleanBgW}, 224, 700, Math.round(500 * scale) - 20, targetW - 700, Math.round(224 * scale) + 40);
          bgCtx.restore();

          // Main Photo (Intact, crisp, proportional)
          const pRawX = ${cfg.pStartX};
          const pRawW = raw.width - pRawX;
          const pDestW = Math.round(pRawW * scale);
          const pDestX = targetW - pDestW;

          const pCvs = document.createElement('canvas');
          pCvs.width = pDestW;
          pCvs.height = targetH;
          const pCtx = pCvs.getContext('2d');
          pCtx.drawImage(raw, pRawX, 0, pRawW, raw.height, 0, 0, pDestW, targetH);

          // Feather left 220px of pCvs
          pCtx.globalCompositeOperation = 'destination-out';
          const pFade = pCtx.createLinearGradient(0, 0, 220, 0);
          pFade.addColorStop(0, 'rgba(0,0,0,1)');
          pFade.addColorStop(0.4, 'rgba(0,0,0,0.6)');
          pFade.addColorStop(0.8, 'rgba(0,0,0,0.15)');
          pFade.addColorStop(1, 'rgba(0,0,0,0)');
          pCtx.fillStyle = pFade;
          pCtx.fillRect(0, 0, 220, targetH);

          bgCtx.drawImage(pCvs, pDestX, 0);

          // Soft transition from white text area into scenery
          const transFade = bgCtx.createLinearGradient(700, 0, 1200, 0);
          transFade.addColorStop(0, 'rgba(255,255,255,1)');
          transFade.addColorStop(0.4, 'rgba(255,255,255,0.85)');
          transFade.addColorStop(0.75, 'rgba(255,255,255,0.3)');
          transFade.addColorStop(1, 'rgba(255,255,255,0)');
          bgCtx.fillStyle = transFade;
          bgCtx.fillRect(700, 0, 500, targetH);

          bgCtx.fillStyle = '#ffffff';
          bgCtx.fillRect(0, 0, 700, targetH);

          ctx.drawImage(bgCvs, 0, 0);

          // Text & unbroken left red wave
          const tRawW = ${cfg.tCutX};
          const tDestW = Math.round(tRawW * scale);
          const tCvs = document.createElement('canvas');
          tCvs.width = tDestW;
          tCvs.height = targetH;
          const tCtx = tCvs.getContext('2d');
          tCtx.drawImage(raw, 0, 0, tRawW, raw.height, 0, 0, tDestW, targetH);

          tCtx.globalCompositeOperation = 'destination-out';
          const tFade = tCtx.createLinearGradient(tDestW - 30, 0, tDestW, 0);
          tFade.addColorStop(0, 'rgba(0,0,0,0)');
          tFade.addColorStop(1, 'rgba(0,0,0,1)');
          tCtx.fillStyle = tFade;
          tCtx.fillRect(tDestW - 30, 0, 30, targetH);

          ctx.drawImage(tCvs, 0, 0);
          const deskB64 = cvs.toDataURL('image/png');

          // === 2. TABLET MASTER (1536 x 360, ratio 4.26:1) ===
          const tabW = 1536;
          const tabH = 360;
          const tabScale = tabH / raw.height; // 0.4972
          const tabCvs = document.createElement('canvas');
          tabCvs.width = tabW;
          tabCvs.height = tabH;
          const tabCtx = tabCvs.getContext('2d');
          tabCtx.fillStyle = '#ffffff';
          tabCtx.fillRect(0, 0, tabW, tabH);

          // On tablet, scale raw image directly to height 360 (width = 2172 * 0.4972 = 1080px)
          // Text on left, photo on right, seamlessly adapted
          const tabPhotoW = Math.round(pRawW * tabScale);
          const tabPhotoX = tabW - tabPhotoW;
          const tabTextW = Math.round(tRawW * tabScale);

          // Scenery background between text and photo on tablet
          const tabBg = tabCtx.createLinearGradient(0, 0, 0, tabH);
          tabBg.addColorStop(0, '${cfg.skyTop}');
          tabBg.addColorStop(1, '${cfg.groundCol}');
          tabCtx.fillStyle = tabBg;
          tabCtx.fillRect(tabTextW - 50, 0, tabW - tabTextW + 50, tabH);

          // Draw right photo
          tabCtx.drawImage(raw, pRawX, 0, pRawW, raw.height, tabPhotoX, 0, tabPhotoW, tabH);
          // Soft fade on photo left edge
          const tabPFade = tabCtx.createLinearGradient(tabPhotoX, 0, tabPhotoX + 80, 0);
          tabPFade.addColorStop(0, 'rgba(255,255,255,0.7)');
          tabPFade.addColorStop(1, 'rgba(255,255,255,0)');
          tabCtx.fillStyle = tabPFade;
          tabCtx.fillRect(tabPhotoX, 0, 80, tabH);

          // Draw left text
          tabCtx.drawImage(raw, 0, 0, tRawW, raw.height, 0, 0, tabTextW, tabH);
          const tabB64 = tabCvs.toDataURL('image/png');

          // === 3. MOBILE MASTER (1170 x 390, ratio 3:1) ===
          const mobW = 1170;
          const mobH = 390;
          const mobCvs = document.createElement('canvas');
          mobCvs.width = mobW;
          mobCvs.height = mobH;
          const mobCtx = mobCvs.getContext('2d');
          // Pure 3:1 natural direct scale (zero modification needed!)
          mobCtx.drawImage(raw, 0, 0, raw.width, raw.height, 0, 0, mobW, mobH);
          const mobB64 = mobCvs.toDataURL('image/png');

          return { deskB64, tabB64, mobB64 };
        })()`,
        awaitPromise: true,
        returnByValue: true
      });

      const { deskB64, tabB64, mobB64 } = evalRes.result.value;
      const deskBuf = Buffer.from(deskB64.replace(/^data:image\/png;base64,/, ''), 'base64');
      const tabBuf = Buffer.from(tabB64.replace(/^data:image\/png;base64,/, ''), 'base64');
      const mobBuf = Buffer.from(mobB64.replace(/^data:image\/png;base64,/, ''), 'base64');

      // Write to images/thumbnails/
      fs.writeFileSync(path.join(outDir, `desktop_${cfg.key}.png`), deskBuf);
      fs.writeFileSync(path.join(outDir, `thumbnail_${cfg.key}.png`), deskBuf);
      fs.writeFileSync(path.join(outDir, `tablet_${cfg.key}.png`), tabBuf);
      fs.writeFileSync(path.join(outDir, `mobile_${cfg.key}.png`), mobBuf);

      // Copy desktop to artifacts for visual verification
      fs.writeFileSync(path.join(artifactDir, `flawless_desktop_${cfg.key}.png`), deskBuf);
      console.log('Saved:', cfg.key);
    }

    ws.close();
  } finally {
    proc.kill();
  }
}

generateAll().catch(console.error);
