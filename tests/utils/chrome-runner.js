const http = require('http');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

/**
 * Robust Headless Chrome Runner with guaranteed process exit and profile cleanup.
 *
 * @param {Function} testFn Async callback: (session) => Promise<any>
 *   session contains: { ws, sendCdp, profileDir }
 * @param {Object} options Options: { width, height, mobile, deviceScaleFactor }
 * @returns {Promise<any>} Result of testFn
 */
async function runChromeTest(testFn, options = {}) {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const profileDir = path.join(os.tmpdir(), 'royal_chrome_' + Date.now() + '_' + Math.random().toString(36).slice(2));
  const port = 9300 + Math.floor(Math.random() * 500);

  fs.mkdirSync(profileDir, { recursive: true });

  const args = [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    '--no-sandbox',
    '--disable-gpu',
    '--disable-extensions',
    `--user-data-dir=${profileDir}`
  ];

  const cp = spawn(chromePath, args);
  let ws = null;

  function sendCdp(method, params = {}) {
    return new Promise((resolve, reject) => {
      if (!ws || ws.readyState !== 1) {
        return reject(new Error('WebSocket not connected'));
      }
      const id = Math.floor(Math.random() * 1000000);
      const handler = (evt) => {
        try {
          const msg = JSON.parse(evt.data);
          if (msg.id === id) {
            ws.removeEventListener('message', handler);
            if (msg.error) reject(msg.error);
            else resolve(msg.result);
          }
        } catch (e) {
          reject(e);
        }
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  try {
    // Wait for Chrome remote debugging port to open
    let wsDebuggerUrl = null;
    for (let i = 0; i < 20; i++) {
      await new Promise(r => setTimeout(r, 150));
      try {
        const list = await new Promise((resolve, reject) => {
          const req = http.request(
            { hostname: '127.0.0.1', port, path: '/json/new', method: 'PUT' },
            res => {
              let d = '';
              res.on('data', c => (d += c));
              res.on('end', () => {
                try { resolve(JSON.parse(d)); } catch (e) { reject(e); }
              });
            }
          );
          req.on('error', reject);
          req.end();
        });
        if (list && list.webSocketDebuggerUrl) {
          wsDebuggerUrl = list.webSocketDebuggerUrl;
          break;
        }
      } catch (err) {
        // Port not ready yet, retry
      }
    }

    if (!wsDebuggerUrl) {
      throw new Error(`Failed to connect to Chrome remote debugging port ${port}`);
    }

    ws = new WebSocket(wsDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    await sendCdp('Runtime.enable');
    await sendCdp('Page.enable');
    await sendCdp('Network.enable');
    await sendCdp('Network.setCacheDisabled', { cacheDisabled: true });

    if (options.width || options.height) {
      await sendCdp('Emulation.setDeviceMetricsOverride', {
        width: options.width || 1280,
        height: options.height || 800,
        deviceScaleFactor: options.deviceScaleFactor || 1,
        mobile: !!options.mobile
      });
    }

    // Execute user test logic
    return await testFn({ ws, sendCdp, profileDir });

  } finally {
    // 1. Cleanly close WebSocket
    if (ws) {
      try { ws.close(); } catch (e) {}
    }

    // 2. Terminate Chrome process and wait for full exit
    if (cp && !cp.killed) {
      try {
        const exitPromise = new Promise(resolve => {
          cp.once('exit', resolve);
          setTimeout(resolve, 3000); // 3-second timeout fallback
        });
        cp.kill('SIGKILL');
        await exitPromise;
      } catch (e) {
        console.warn('Warning terminating Chrome process:', e.message);
      }
    }

    // 3. Retry cleanup of temporary profile directory
    await cleanupDirWithRetry(profileDir, 5, 250);
  }
}

/**
 * Helper to delete temporary profile directory with exponential backoff / retry.
 */
async function cleanupDirWithRetry(dir, maxRetries = 5, delayMs = 250) {
  if (!fs.existsSync(dir)) return;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      fs.rmSync(dir, { recursive: true, force: true });
      return; // Success
    } catch (err) {
      if (attempt === maxRetries) {
        console.warn(`[Cleanup Warning] Could not delete temp profile "${dir}": ${err.message}`);
      } else {
        await new Promise(r => setTimeout(r, delayMs * attempt));
      }
    }
  }
}

module.exports = { runChromeTest, cleanupDirWithRetry };
