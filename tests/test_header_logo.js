const { runChromeTest } = require('./utils/chrome-runner');

async function testHeaderLogo(targetUrl = 'http://127.0.0.1:3000/') {
  console.log(`[Test] Checking Header Logo on ${targetUrl}...`);

  // 1. Desktop Test
  const desktop = await runChromeTest(async ({ sendCdp }) => {
    await sendCdp('Page.navigate', { url: targetUrl });
    await new Promise(r => setTimeout(r, 4000));

    const result = await sendCdp('Runtime.evaluate', {
      expression: `
        (() => {
          const img = document.querySelector('header a[href="/"] img') || document.querySelector('header img');
          return {
            src: img ? img.src : null,
            complete: img ? img.complete : null,
            naturalWidth: img ? img.naturalWidth : null,
            naturalHeight: img ? img.naturalHeight : null,
            renderedWidth: img ? img.offsetWidth : null,
            renderedHeight: img ? img.offsetHeight : null
          };
        })()
      `,
      returnByValue: true
    });
    return result.result.value || {};
  }, { width: 1440, height: 900, mobile: false });

  // 2. Mobile Test
  const mobile = await runChromeTest(async ({ sendCdp }) => {
    await sendCdp('Page.navigate', { url: targetUrl });
    await new Promise(r => setTimeout(r, 4000));

    const result = await sendCdp('Runtime.evaluate', {
      expression: `
        (() => {
          const img = document.querySelector('header a[href="/"] img') || document.querySelector('header img');
          return {
            src: img ? img.src : null,
            complete: img ? img.complete : null,
            naturalWidth: img ? img.naturalWidth : null,
            naturalHeight: img ? img.naturalHeight : null,
            renderedWidth: img ? img.offsetWidth : null,
            renderedHeight: img ? img.offsetHeight : null
          };
        })()
      `,
      returnByValue: true
    });
    return result.result.value || {};
  }, { width: 390, height: 844, mobile: true, deviceScaleFactor: 2 });

  const passed =
    desktop.complete &&
    desktop.renderedHeight >= 36 &&
    desktop.renderedWidth >= 160 &&
    mobile.complete &&
    mobile.renderedHeight >= 28 &&
    mobile.renderedWidth >= 120;

  return {
    name: 'Header Logo Test',
    passed,
    desktop,
    mobile
  };
}

if (require.main === module) {
  const target = process.argv[2] || 'http://127.0.0.1:3000/';
  testHeaderLogo(target).then(res => {
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.passed ? 0 : 1);
  }).catch(err => {
    console.error('Test failed with error:', err);
    process.exit(1);
  });
}

module.exports = { testHeaderLogo };
