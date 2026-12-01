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
    tCutX: 1180,
    pStartX: 1180,
    skyTop: '#EFF6FF',
    skyMid: '#F8FAFC',
    groundCol: '#F1F5F9',
    topSceneryY: 0,
    topSceneryH: 220,
    topSceneryX: 1600,
    topSceneryW: 400
  },
  {
    key: 'tre_em',
    file: 'ChatGPT Image Nov 24, 2026, 03_28_39 PM-2.png',
    tCutX: 1080,
    pStartX: 1080,
    skyTop: '#E8F5E9',
    skyMid: '#F1F8E9',
    groundCol: '#E0EED0',
    topSceneryY: 0,
    topSceneryH: 220,
    topSceneryX: 1600,
    topSceneryW: 400
  },
  {
    key: 'the_thao',
    file: 'ChatGPT Image Nov 24, 2026, 03_28_40 PM-3.png',
    tCutX: 1180,
    pStartX: 1180,
    skyTop: '#F0FDF4',
    skyMid: '#F8FAFC',
    groundCol: '#E2E8F0',
    topSceneryY: 0,
    topSceneryH: 200,
    topSceneryX: 1700,
    topSceneryW: 400
  },
  {
    key: 'xe_dua',
    file: 'ChatGPT Image Nov 24, 2026, 03_28_40 PM-4.png',
    tCutX: 1020,
    pStartX: 1020,
    skyTop: '#E0F2FE',
    skyMid: '#F0F9FF',
    groundCol: '#94A3B8',
    topSceneryY: 0,
    topSceneryH: 260,
    topSceneryX: 1300,
    topSceneryW: 500
  },
  {
    key: 'xe_nu',
    file: 'ChatGPT Image Nov 24, 2026, 03_28_41 PM-5.png',
    tCutX: 980,
    pStartX: 980,
    skyTop: '#FFF1F2',
    skyMid: '#FFFBEB',
    groundCol: '#F1F5F9',
    topSceneryY: 0,
    topSceneryH: 240,
    topSceneryX: 1600,
    topSceneryW: 400
  }
];

async function generateMaster768() {
  const port = 9581;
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
      console.log('Generating master 7.68:1 for:', cfg.key);
      const evalRes = await send('Runtime.evaluate', {
        expression: `(async function() {
          const raw = new Image();
          raw.src = '/images/anh-thumnail/${cfg.file}';
          await new Promise(r => raw.onload = r);

          // === 1. DESKTOP MASTER (3840 x 500, EXACT 7.68:1 RATIO) ===
          // Matches 1920x250 with ZERO crop!
          const targetW = 3840;
          const targetH = 500;
          // Scale to fit vertically with 15px safe margin top and bottom:
          const safeH = targetH - 24; // 476px
          const scale = safeH / raw.height; // 476 / 724 = 0.6574
          const offsetY = 12; // 12px from top, 12px from bottom

          const cvs = document.createElement('canvas');
          cvs.width = targetW;
          cvs.height = targetH;
          const ctx = cvs.getContext('2d');

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, targetW, targetH);

          // Background plate
          const bgCvs = document.createElement('canvas');
          bgCvs.width = targetW;
          bgCvs.height = targetH;
          const bgCtx = bgCvs.getContext('2d');

          const grad = bgCtx.createLinearGradient(0, 0, 0, targetH);
          grad.addColorStop(0, '${cfg.skyTop}');
          grad.addColorStop(0.45, '${cfg.skyMid}');
          grad.addColorStop(1, '${cfg.groundCol}');
          bgCtx.fillStyle = grad;
          bgCtx.fillRect(700, 0, targetW - 700, targetH);

          // Top canopy blur
          bgCtx.save();
          bgCtx.filter = 'blur(16px)';
          bgCtx.drawImage(raw, ${cfg.topSceneryX}, ${cfg.topSceneryY}, ${cfg.topSceneryW}, ${cfg.topSceneryH}, 700, -20, targetW - 700, Math.round(${cfg.topSceneryH} * scale) + 40);
          bgCtx.restore();

          // Main Photo
          const pRawX = ${cfg.pStartX};
          const pRawW = raw.width - pRawX;
          const pDestW = Math.round(pRawW * scale);
          const pDestX = targetW - pDestW;

          const pCvs = document.createElement('canvas');
          pCvs.width = pDestW;
          pCvs.height = targetH;
          const pCtx = pCvs.getContext('2d');
          pCtx.drawImage(raw, pRawX, 0, pRawW, raw.height, 0, offsetY, pDestW, safeH);

          // Feather left 300px of photo with smooth cubic curve
          pCtx.globalCompositeOperation = 'destination-out';
          const pFade = pCtx.createLinearGradient(0, 0, 300, 0);
          pFade.addColorStop(0, 'rgba(0,0,0,1)');
          pFade.addColorStop(0.3, 'rgba(0,0,0,0.7)');
          pFade.addColorStop(0.7, 'rgba(0,0,0,0.18)');
          pFade.addColorStop(1, 'rgba(0,0,0,0)');
          pCtx.fillStyle = pFade;
          pCtx.fillRect(0, 0, 300, targetH);

          bgCtx.drawImage(pCvs, pDestX, 0);

          // Transition from white text into scenery (x = 750 to 1450)
          const transFade = bgCtx.createLinearGradient(750, 0, 1450, 0);
          transFade.addColorStop(0, 'rgba(255,255,255,1)');
          transFade.addColorStop(0.35, 'rgba(255,255,255,0.9)');
          transFade.addColorStop(0.7, 'rgba(255,255,255,0.3)');
          transFade.addColorStop(1, 'rgba(255,255,255,0)');
          bgCtx.fillStyle = transFade;
          bgCtx.fillRect(750, 0, 700, targetH);

          bgCtx.fillStyle = '#ffffff';
          bgCtx.fillRect(0, 0, 750, targetH);

          ctx.drawImage(bgCvs, 0, 0);

          // Draw Text & Unbroken Left Red Wave
          const tRawW = ${cfg.tCutX};
          const tDestW = Math.round(tRawW * scale);
          const tCvs = document.createElement('canvas');
          tCvs.width = tDestW;
          tCvs.height = targetH;
          const tCtx = tCvs.getContext('2d');
          tCtx.drawImage(raw, 0, 0, tRawW, raw.height, 0, offsetY, tDestW, safeH);

          // Only feather extreme right 20px
          tCtx.globalCompositeOperation = 'destination-out';
          const tFade = tCtx.createLinearGradient(tDestW - 20, 0, tDestW, 0);
          tFade.addColorStop(0, 'rgba(0,0,0,0)');
          tFade.addColorStop(1, 'rgba(0,0,0,1)');
          tCtx.fillStyle = tFade;
          tCtx.fillRect(tDestW - 20, 0, 20, targetH);

          ctx.drawImage(tCvs, 0, 0);

          // Make sure bottom wave is filled to bottom edge:
          // Draw bottom-left red curve anchored to y = targetH
          ctx.drawImage(raw, 0, raw.height - 40, tRawW, 40, 0, targetH - 24, tDestW, 24);
          // And bottom-right red wave anchored to y = targetH
          ctx.drawImage(raw, raw.width - 350, raw.height - 50, 350, 50, targetW - Math.round(350 * scale), targetH - 30, Math.round(350 * scale), 30);

          const deskB64 = cvs.toDataURL('image/png');

          // === 2. TABLET MASTER (1536 x 360, ratio 4.26:1) ===
          const tabW = 1536;
          const tabH = 360;
          const tabSafeH = tabH - 16;
          const tabScale = tabSafeH / raw.height;
          const tabOffsetY = 8;

          const tabCvs = document.createElement('canvas');
          tabCvs.width = tabW;
          tabCvs.height = tabH;
          const tabCtx = tabCvs.getContext('2d');
          tabCtx.fillStyle = '#ffffff';
          tabCtx.fillRect(0, 0, tabW, tabH);

          const tabPhotoW = Math.round(pRawW * tabScale);
          const tabPhotoX = tabW - tabPhotoW;
          const tabTextW = Math.round(tRawW * tabScale);

          const tabBg = tabCtx.createLinearGradient(0, 0, 0, tabH);
          tabBg.addColorStop(0, '${cfg.skyTop}');
          tabBg.addColorStop(1, '${cfg.groundCol}');
          tabCtx.fillStyle = tabBg;
          tabCtx.fillRect(tabTextW - 50, 0, tabW - tabTextW + 50, tabH);

          tabCtx.drawImage(raw, pRawX, 0, pRawW, raw.height, tabPhotoX, tabOffsetY, tabPhotoW, tabSafeH);
          const tabPFade = tabCtx.createLinearGradient(tabPhotoX, 0, tabPhotoX + 90, 0);
          tabPFade.addColorStop(0, 'rgba(255,255,255,0.8)');
          tabPFade.addColorStop(1, 'rgba(255,255,255,0)');
          tabCtx.fillStyle = tabPFade;
          tabCtx.fillRect(tabPhotoX, 0, 90, tabH);

          tabCtx.drawImage(raw, 0, 0, tRawW, raw.height, 0, tabOffsetY, tabTextW, tabSafeH);
          const tabB64 = tabCvs.toDataURL('image/png');

          // === 3. MOBILE MASTER (1170 x 390, ratio 3:1) ===
          const mobW = 1170;
          const mobH = 390;
          const mobCvs = document.createElement('canvas');
          mobCvs.width = mobW;
          mobCvs.height = mobH;
          const mobCtx = mobCvs.getContext('2d');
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

      fs.writeFileSync(path.join(outDir, `desktop_${cfg.key}.png`), deskBuf);
      fs.writeFileSync(path.join(outDir, `thumbnail_${cfg.key}.png`), deskBuf);
      fs.writeFileSync(path.join(outDir, `tablet_${cfg.key}.png`), tabBuf);
      fs.writeFileSync(path.join(outDir, `mobile_${cfg.key}.png`), mobBuf);

      fs.writeFileSync(path.join(artifactDir, `master_768_${cfg.key}.png`), deskBuf);
      console.log('Saved 7.68 master:', cfg.key);
    }

    ws.close();
  } finally {
    proc.kill();
  }
}

generateMaster768().catch(console.error);
