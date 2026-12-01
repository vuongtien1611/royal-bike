const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9566;
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\816b0e57-1a59-4eea-b47f-6e8aad4223bf';

const proc = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=1440,900',
  '--remote-debugging-port=' + port,
  'about:blank'
]);

async function verify() {
  try {
    await new Promise(r => setTimeout(r, 2000));
    const res = await fetch('http://127.0.0.1:' + port + '/json');
    const pages = await res.json();
    const page = pages[0];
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

    console.log('Connected to Chrome');

    // ==========================================
    // 1. VERIFY THƯƠNG HIỆU PAGE (/thuong-hieu)
    // ==========================================
    await send('Page.navigate', { url: 'http://localhost:3000/thuong-hieu?v=18' });
    await new Promise(r => setTimeout(r, 2000));

    const checkThRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const cards = Array.from(document.querySelectorAll('a[href*=\"brand=\"]'));
        return cards.map(c => {
          const brandName = c.querySelector('p.font-extrabold')?.textContent.trim() || '';
          const img = c.querySelector('img.brand-logo-img');
          const monogram = c.querySelector('span.uppercase')?.textContent.trim() || '';
          return {
            brand: brandName,
            hasImg: !!img,
            imgSrc: img ? img.src : null,
            imgLoaded: img ? (img.complete && img.naturalWidth > 0) : null,
            naturalSize: img ? \`\${img.naturalWidth}x\${img.naturalHeight}\` : null,
            monogram: monogram || null
          };
        });
      })()`,
      returnByValue: true
    });
    console.log('Brand Cards on /thuong-hieu:');
    console.log(JSON.stringify(checkThRes.result.value, null, 2));

    // Capture screenshot of /thuong-hieu
    const shotTh = await send('Page.captureScreenshot', {
      clip: { x: 0, y: 0, width: 1440, height: 950, scale: 1 }
    });
    fs.writeFileSync(path.join(artifactDir, 'verified_trang_thuong_hieu.png'), Buffer.from(shotTh.data, 'base64'));
    console.log('Saved verified_trang_thuong_hieu.png');

    // Test hover on Califa card in /thuong-hieu
    const hoverThRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const card = document.querySelector('a[href*=\"brand=Califa\"]');
        if (card) {
          const rect = card.getBoundingClientRect();
          return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
        }
        return null;
      })()`,
      returnByValue: true
    });

    if (hoverThRes.result.value) {
      const { x, y } = hoverThRes.result.value;
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      await new Promise(r => setTimeout(r, 400));

      const hoverStyles = await send('Runtime.evaluate', {
        expression: `(() => {
          const card = document.querySelector('a[href*=\"brand=Califa\"]');
          const img = card.querySelector('.brand-logo-img');
          const arrow = card.querySelector('svg');
          const cs = window.getComputedStyle(card);
          const is = window.getComputedStyle(img);
          const as = window.getComputedStyle(arrow);
          return {
            cardTransform: cs.transform,
            cardBorder: cs.borderColor,
            cardShadow: cs.boxShadow,
            imgTransform: is.transform,
            arrowTransform: as.transform,
            arrowColor: as.color
          };
        })()`,
        returnByValue: true
      });
      console.log('Califa Card Hover Styles:', hoverStyles.result.value);

      const shotHover = await send('Page.captureScreenshot', {
        clip: { x: 0, y: 0, width: 1440, height: 950, scale: 1 }
      });
      fs.writeFileSync(path.join(artifactDir, 'verified_hover_thuong_hieu.png'), Buffer.from(shotHover.data, 'base64'));
      console.log('Saved verified_hover_thuong_hieu.png');
    }

    // ==========================================
    // 2. VERIFY HOMEPAGE (/) BRAND SECTION
    // ==========================================
    await send('Page.navigate', { url: 'http://localhost:3000/?v=18' });
    await new Promise(r => setTimeout(r, 2000));

    // Scroll to brand section
    await send('Runtime.evaluate', {
      expression: `(() => {
        const heading = Array.from(document.querySelectorAll('h2')).find(h => h.textContent.includes('Bộ sưu tập theo thương hiệu'));
        if (heading) {
          const top = heading.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo(0, top);
        }
      })()`
    });
    await new Promise(r => setTimeout(r, 800));

    const checkHomeBrands = await send('Runtime.evaluate', {
      expression: `(() => {
        const heading = Array.from(document.querySelectorAll('h2')).find(h => h.textContent.includes('Bộ sưu tập theo thương hiệu'));
        if (!heading) return null;
        const section = heading.closest('section');
        const cards = Array.from(section.querySelectorAll('a[href*=\"brand=\"]'));
        return cards.map(c => {
          const img = c.querySelector('img.brand-logo-img');
          const span = c.querySelector('span');
          return {
            link: c.getAttribute('href'),
            hasImg: !!img,
            imgSrc: img ? img.src : null,
            imgLoaded: img ? (img.complete && img.naturalWidth > 0) : null,
            text: span ? span.textContent.trim() : null
          };
        });
      })()`,
      returnByValue: true
    });
    console.log('Homepage Brand Cards:');
    console.log(JSON.stringify(checkHomeBrands.result.value, null, 2));

    const shotHome = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'verified_homepage_brand_section.png'), Buffer.from(shotHome.data, 'base64'));
    console.log('Saved verified_homepage_brand_section.png');

    // ==========================================
    // 3. RESPONSIVE MOBILE VERIFY (/thuong-hieu)
    // ==========================================
    await send('Emulation.setDeviceMetricsOverride', {
      width: 375,
      height: 812,
      deviceScaleFactor: 2,
      mobile: true
    });
    await send('Page.navigate', { url: 'http://localhost:3000/thuong-hieu?v=18' });
    await new Promise(r => setTimeout(r, 1500));

    const shotMobile = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactDir, 'verified_mobile_thuong_hieu.png'), Buffer.from(shotMobile.data, 'base64'));
    console.log('Saved verified_mobile_thuong_hieu.png');

    ws.close();
  } catch (err) {
    console.error(err);
  } finally {
    proc.kill();
  }
}

verify();
