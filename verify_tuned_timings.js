const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9597;
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';
const tempDir = path.join(__dirname, 'temp_tuned_frames');
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);

const proc = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=1280,800',
  '--remote-debugging-port=' + port,
  'http://localhost:3000/'
]);

async function run() {
  await new Promise(r => setTimeout(r, 2000));
  const res = await fetch('http://127.0.0.1:' + port + '/json');
  const pages = await res.json();
  const page = pages.find(p => p.url.includes('localhost')) || pages[0];
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 1;
  const send = (method, params = {}) => new Promise((resolve) => {
    const curId = id++;
    const h = ev => {
      const d = JSON.parse(ev.data);
      if (d.id === curId) {
        ws.removeEventListener('message', h);
        resolve(d.result);
      }
    };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: curId, method, params }));
  });

  ws.onopen = async () => {
    await send('Runtime.enable');
    await send('Page.enable');

    console.log('--- 1. Checking Computed Durations & Staggers ---');
    const timingsRes = await send('Runtime.evaluate', {
      expression: `(() => {
        // Section Header
        const h2 = document.querySelector('h2[data-reveal="fade-up"]');
        const h2Style = h2 ? window.getComputedStyle(h2) : null;

        // Description
        const desc = document.querySelector('.max-w-2xl[data-reveal="fade-up"]');
        const descStyle = desc ? window.getComputedStyle(desc) : null;

        // Category Grid Card
        const catCard = document.querySelector('[data-reveal="reveal-left"], [data-reveal="reveal-right"]');
        const catStyle = catCard ? window.getComputedStyle(catCard) : null;

        // Category Thumbnail Banner
        const thumb = document.querySelector('.category-thumbnail-link');
        const thumbStyle = thumb ? window.getComputedStyle(thumb) : null;

        // Product Card
        const prodCards = Array.from(document.querySelectorAll('article[data-reveal="stagger-card"]'));
        const prodStyle0 = prodCards[0] ? window.getComputedStyle(prodCards[0]) : null;
        const prodStyle1 = prodCards[1] ? window.getComputedStyle(prodCards[1]) : null;
        const prodStyle2 = prodCards[2] ? window.getComputedStyle(prodCards[2]) : null;

        // Hero Slide
        const heroSlide = document.querySelector('.homepage-banner-slide');
        const heroStyle = heroSlide ? window.getComputedStyle(heroSlide) : null;

        return JSON.stringify({
          h2Duration: h2Style ? h2Style.transitionDuration : 'N/A',
          descDelay: descStyle ? descStyle.transitionDelay : 'N/A',
          catDuration: catStyle ? catStyle.transitionDuration : 'N/A',
          thumbDuration: thumbStyle ? thumbStyle.transitionDuration : 'N/A',
          thumbRevealType: thumb ? thumb.getAttribute('data-reveal') : 'N/A',
          prodCardDuration: prodStyle0 ? prodStyle0.transitionDuration : 'N/A',
          prodCard0Delay: prodStyle0 ? prodStyle0.transitionDelay : 'N/A',
          prodCard1Delay: prodStyle1 ? prodStyle1.transitionDelay : 'N/A',
          prodCard2Delay: prodStyle2 ? prodStyle2.transitionDelay : 'N/A',
          heroSlideDuration: heroStyle ? heroStyle.transitionDuration : 'N/A'
        });
      })()`
    });
    console.log('Computed Timing Values:', timingsRes.result.value);

    // Capture sequence of scroll frames to prove deliberate, luxurious pacing
    console.log('--- 2. Recording smooth scroll sequence ---');
    let fCount = 0;
    async function captureFrame(lbl) {
      const snap = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(tempDir, `f_${String(fCount++).padStart(3, '0')}.png`), Buffer.from(snap.data, 'base64'));
      console.log(`Captured frame ${fCount-1}: ${lbl}`);
    }

    await captureFrame('Top Viewport');

    // Smooth scroll down to first category at natural human scroll velocity
    const scrollPositions = [300, 600, 900, 1200, 1500, 1700, 2000, 2400, 2800, 3200];
    for (const y of scrollPositions) {
      await send('Runtime.evaluate', { expression: `window.scrollTo({ top: ${y}, behavior: 'smooth' });` });
      await new Promise(r => setTimeout(r, 220)); // capture during motion
      await captureFrame(`Scroll pos y=${y}`);
    }

    // Hover product card
    await send('Runtime.evaluate', {
      expression: `(() => {
        const card = document.querySelector('article.group');
        if (card) card.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
      })()`
    });
    await new Promise(r => setTimeout(r, 200));
    await captureFrame('Product card hover');

    console.log(`Captured total ${fCount} frames.`);
    proc.kill();
    process.exit(0);
  };
}

run().catch(e => { console.error(e); proc.kill(); process.exit(1); });
