const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

async function verifyFinal() {
  const port = 9580;
  const proc = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--window-size=1920,1080',
    '--remote-debugging-port=' + port,
    'http://localhost:3000/'
  ]);

  try {
    await new Promise(r => setTimeout(r, 2500));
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
    await send('DOM.enable');

    // Check console errors
    const logs = [];
    ws.addEventListener('message', ev => {
      const d = JSON.parse(ev.data);
      if (d.method === 'Runtime.consoleAPICalled') {
        logs.push(d.params);
      }
    });

    // Wait for initial render
    await new Promise(r => setTimeout(r, 1000));

    // Scroll down gradually to trigger all intersection observers and animations
    for (let scrollY = 0; scrollY <= 3500; scrollY += 500) {
      await send('Runtime.evaluate', { expression: `window.scrollTo({ top: ${scrollY}, behavior: 'smooth' })` });
      await new Promise(r => setTimeout(r, 300));
    }

    // Scroll to Xe đạp trẻ em thumbnail banner
    const treEmPos = await send('Runtime.evaluate', {
      expression: `(function() {
        const thumbs = Array.from(document.querySelectorAll('.category-thumbnail-link'));
        const treEm = thumbs.find(t => t.querySelector('img[src*="tre_em"]') || t.getAttribute('href')?.includes('tre-em'));
        if (treEm) {
          const rect = treEm.getBoundingClientRect();
          return { top: rect.top + window.scrollY - 80, height: rect.height, width: rect.width };
        }
        return null;
      })()`,
      returnByValue: true
    });
    console.log('Xe dap tre em position:', treEmPos.result.value);

    if (treEmPos.result.value) {
      await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${treEmPos.result.value.top})` });
      await new Promise(r => setTimeout(r, 600));

      // Capture screenshot of the banner
      const snap = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'final_verified_tre_em_section.png'), Buffer.from(snap.data, 'base64'));
      console.log('Saved final_verified_tre_em_section.png');
    }

    // Scroll to Xe đạp học sinh thumbnail banner
    const hocSinhPos = await send('Runtime.evaluate', {
      expression: `(function() {
        const thumbs = Array.from(document.querySelectorAll('.category-thumbnail-link'));
        const hs = thumbs.find(t => t.querySelector('img[src*="hoc_sinh"]') || t.getAttribute('href')?.includes('hoc-sinh'));
        if (hs) {
          const rect = hs.getBoundingClientRect();
          return { top: rect.top + window.scrollY - 80, height: rect.height, width: rect.width };
        }
        return null;
      })()`,
      returnByValue: true
    });
    console.log('Xe dap hoc sinh position:', hocSinhPos.result.value);

    if (hocSinhPos.result.value) {
      await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${hocSinhPos.result.value.top})` });
      await new Promise(r => setTimeout(r, 600));

      const snap = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifactDir, 'final_verified_hoc_sinh_section.png'), Buffer.from(snap.data, 'base64'));
      console.log('Saved final_verified_hoc_sinh_section.png');
    }

    // Check all elements with data-reveal to verify none are stuck at opacity: 0
    const checkReveals = await send('Runtime.evaluate', {
      expression: `(function() {
        const all = Array.from(document.querySelectorAll('[data-reveal]'));
        const hidden = all.filter(el => {
          const s = window.getComputedStyle(el);
          return parseFloat(s.opacity) < 0.1;
        });
        return {
          total: all.length,
          hiddenCount: hidden.length,
          isRevealedCount: document.querySelectorAll('.is-revealed').length
        };
      })()`,
      returnByValue: true
    });
    console.log('Animation status check:', checkReveals.result.value);

    ws.close();
  } finally {
    proc.kill();
  }
}

verifyFinal().catch(console.error);
