const { runChromeTest } = require('./utils/chrome-runner');

async function testHomepageCards(targetUrl = 'http://127.0.0.1:3000/') {
  console.log(`[Test] Checking Homepage 6 Cards on ${targetUrl}...`);

  return await runChromeTest(async ({ sendCdp }) => {
    await sendCdp('Page.navigate', { url: targetUrl });
    await new Promise(r => setTimeout(r, 4500));

    const result = await sendCdp('Runtime.evaluate', {
      expression: `
        (() => {
          const cards = Array.from(document.querySelectorAll('a[href*="/xe-dap-"]'))
            .filter(a => (a.textContent || '').includes('Xem xe'));

          return cards.map(c => {
            const h3 = c.querySelector('h3');
            const img = c.querySelector('img');
            const hasBlack = !!c.querySelector('div[class*="from-black"]') || !!c.querySelector('div[class*="bg-gradient"]');
            return {
              title: h3 ? h3.textContent.trim() : '',
              hasBlackOverlay: hasBlack,
              imgSrc: img ? img.src : null,
              imgComplete: img ? img.complete : false,
              imgNaturalWidth: img ? img.naturalWidth : 0
            };
          });
        })()
      `,
      returnByValue: true
    });

    const cards = result.result.value || [];
    const passed = cards.length === 6 && cards.every(c => !c.hasBlackOverlay && c.imgNaturalWidth > 0);

    return {
      name: 'Homepage 6 Cards Test',
      passed,
      count: cards.length,
      details: cards
    };
  }, { width: 1440, height: 900 });
}

if (require.main === module) {
  const target = process.argv[2] || 'http://127.0.0.1:3000/';
  testHomepageCards(target).then(res => {
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.passed ? 0 : 1);
  }).catch(err => {
    console.error('Test failed with error:', err);
    process.exit(1);
  });
}

module.exports = { testHomepageCards };
