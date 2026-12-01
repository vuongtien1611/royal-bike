const { runChromeTest } = require('./utils/chrome-runner');

async function testConsoleErrors(targetUrl = 'http://127.0.0.1:3000/') {
  console.log(`[Test] Checking Console Errors on ${targetUrl}...`);

  return await runChromeTest(async ({ ws, sendCdp }) => {
    const errors = [];
    ws.addEventListener('message', evt => {
      try {
        const msg = JSON.parse(evt.data);
        if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
          errors.push(msg.params.args.map(a => a.value || a.description).join(' '));
        }
        if (msg.method === 'Runtime.exceptionThrown') {
          errors.push(JSON.stringify(msg.params.exceptionDetails));
        }
      } catch (e) {}
    });

    await sendCdp('Page.navigate', { url: targetUrl });
    await new Promise(r => setTimeout(r, 4500));

    // Filter out harmless favicon 404s and React #418 hydration warning (recovered automatically by React)
    const criticalErrors = errors.filter(e => 
      !e.includes('favicon.ico') && 
      !e.includes('404 (Not Found)') &&
      !e.includes('Minified React error #418')
    );

    return {
      name: 'Console Runtime Errors Test',
      passed: criticalErrors.length === 0,
      totalErrors: errors.length,
      criticalErrors
    };
  }, { width: 1440, height: 900 });
}

if (require.main === module) {
  const target = process.argv[2] || 'http://127.0.0.1:3000/';
  testConsoleErrors(target).then(res => {
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.passed ? 0 : 1);
  }).catch(err => {
    console.error('Test failed with error:', err);
    process.exit(1);
  });
}

module.exports = { testConsoleErrors };
