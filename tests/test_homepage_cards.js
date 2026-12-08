const { runChromeTest } = require('./utils/chrome-runner');

async function testHomepageCards(targetUrl = 'http://127.0.0.1:3000/') {
  console.log(`[Test] Checking Homepage 4 Category Cards on ${targetUrl}...`);

  return await runChromeTest(async ({ sendCdp }) => {
    await sendCdp('Page.navigate', { url: targetUrl });
    await new Promise(r => setTimeout(r, 4500));

    const result = await sendCdp('Runtime.evaluate', {
      expression: `
        (() => {
          const cards = Array.from(document.querySelectorAll('.cat-showcase-card'));
          const expectedTitles = ['XE ĐẠP TRẺ EM', 'XE ĐẠP HỌC SINH', 'XE ĐẠP NGƯỜI LỚN', 'XE ĐẠP ĐUA'];

          const details = cards.map(c => {
            const h3 = c.querySelector('h3');
            const l1 = h3 ? (h3.querySelector('.cat-showcase-line1')?.textContent || '').trim() : '';
            const l2 = h3 ? (h3.querySelector('.cat-showcase-line2')?.textContent || '').trim() : '';
            const img = c.querySelector('img');
            const rect = c.getBoundingClientRect();
            return {
              title: (l1 + ' ' + l2).trim(),
              href: c.getAttribute('href'),
              width: Math.round(rect.width),
              height: Math.round(rect.height),
              imgSrc: img ? img.src : null,
              imgComplete: img ? img.complete : false,
              imgNaturalWidth: img ? img.naturalWidth : 0
            };
          });

          const orderMatches = details.length === 4 && details.every((d, idx) => d.title === expectedTitles[idx]);
          return { orderMatches, details };
        })()
      `,
      returnByValue: true
    });

    const { orderMatches, details = [] } = result.result.value || {};
    const passed = orderMatches && details.every(c => c.imgComplete && c.imgNaturalWidth > 0);

    return {
      name: 'Homepage 4 Category Cards Test',
      passed,
      count: details.length,
      details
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
