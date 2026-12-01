const { runChromeTest } = require('./utils/chrome-runner');

async function testCategoryBanners(targetUrl = 'http://127.0.0.1:3000/') {
  console.log(`[Test] Checking Category Banners on ${targetUrl}...`);

  return await runChromeTest(async ({ sendCdp }) => {
    await sendCdp('Page.navigate', { url: targetUrl });
    await new Promise(r => setTimeout(r, 3000));

    // Scroll down to trigger lazy loading of lower banners
    await sendCdp('Runtime.evaluate', {
      expression: `window.scrollTo(0, document.body.scrollHeight / 2);`
    });
    await new Promise(r => setTimeout(r, 1500));

    await sendCdp('Runtime.evaluate', {
      expression: `window.scrollTo(0, document.body.scrollHeight);`
    });
    await new Promise(r => setTimeout(r, 1500));

    const result = await sendCdp('Runtime.evaluate', {
      expression: `
        (() => {
          const imgs = Array.from(document.querySelectorAll('img')).filter(img => (img.alt || '').includes('Banner'));
          return imgs.map(img => ({
            alt: img.alt,
            src: img.src,
            complete: img.complete,
            naturalWidth: img.naturalWidth,
            naturalHeight: img.naturalHeight,
            hasError: img.naturalWidth === 0
          }));
        })()
      `,
      returnByValue: true
    });

    const banners = result.result.value || [];
    const passed = banners.length >= 5 && banners.every(b => !b.hasError && b.naturalWidth > 0);

    return {
      name: 'Category Banners Test',
      passed,
      count: banners.length,
      details: banners
    };
  }, { width: 1440, height: 900 });
}

if (require.main === module) {
  const target = process.argv[2] || 'http://127.0.0.1:3000/';
  testCategoryBanners(target).then(res => {
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.passed ? 0 : 1);
  }).catch(err => {
    console.error('Test failed with error:', err);
    process.exit(1);
  });
}

module.exports = { testCategoryBanners };
