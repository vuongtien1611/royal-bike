const { testCategoryBanners } = require('./test_category_banners');
const { testHomepageCards } = require('./test_homepage_cards');
const { testHeaderLogo } = require('./test_header_logo');
const { testConsoleErrors } = require('./test_console_errors');

const targetUrl = process.argv[2] || 'http://127.0.0.1:3000/';

(async () => {
  console.log('====================================================');
  console.log(`  ROYAL BIKE TEST SUITE`);
  console.log(`  Target: ${targetUrl}`);
  console.log('====================================================\n');

  const startTime = Date.now();
  const results = [];

  try {
    results.push(await testCategoryBanners(targetUrl));
    results.push(await testHomepageCards(targetUrl));
    results.push(await testHeaderLogo(targetUrl));
    results.push(await testConsoleErrors(targetUrl));
  } catch (err) {
    console.error('Fatal test runner error:', err);
  }

  const durationSec = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('\n====================================================');
  console.log(`  TEST RESULTS SUMMARY (${durationSec}s)`);
  console.log('====================================================');

  let allPassed = true;
  for (const r of results) {
    const status = r.passed ? '✓ PASSED' : '✗ FAILED';
    if (!r.passed) allPassed = false;
    console.log(`  [${status}] ${r.name}`);
  }

  console.log('====================================================');
  process.exit(allPassed ? 0 : 1);
})();
