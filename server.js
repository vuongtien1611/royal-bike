const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const PORT = process.env.PORT || 3000;
const BASE_DIR = __dirname;

// Load store data
let store = { settings: {}, banners: [], categories: [], brands: [], products: [] };
try {
  const storePath = path.join(BASE_DIR, 'data', 'store.json');
  if (fs.existsSync(storePath)) {
    store = JSON.parse(fs.readFileSync(storePath, 'utf-8'));
    console.log(`Loaded store data: ${store.products.length} products, ${store.categories.length} categories, ${store.brands.length} brands.`);
  }
} catch (e) {
  console.error('Error loading store.json:', e);
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

const COMPRESSIBLE_TYPES = new Set([
  'text/html; charset=utf-8',
  'text/css; charset=utf-8',
  'text/javascript; charset=utf-8',
  'application/json; charset=utf-8',
  'image/svg+xml'
]);

// Handle TanStack Start Server Functions (_serverFn)
function handleServerFn(req, res, reqBody = '') {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;
  const fnId = pathname.replace(/^\/_serverFn\/?/, '');
  const queryStr = decodeURIComponent(urlObj.search || '');
  const combined = (queryStr + ' ' + reqBody).toLowerCase();

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('x-tsr-serverfn', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  // 1. Root /_site loader: gS (fnId starts with bac6937)
  if (fnId.startsWith('bac6937ae1ae6ef182174a9ed411754355ca3503bf2f46903c2068949b7e0447')) {
    const data = {
      settings: store.settings,
      banners: store.banners,
      categories: store.categories,
      brands: store.brands,
      products: store.products.map(p => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        image: p.image,
        price: p.price,
        brand: p.brand,
        category_name: p.category_name,
        age_groups: Array.isArray(p.age_groups) ? p.age_groups : [],
        gender: p.gender || ''
      }))
    };
    sendJson(req, res, { result: data, ...data });
    return;
  }

  // 2. Product list loader: _S (fnId starts with 4d46148)
  if (fnId.startsWith('4d461487b2814af2206916845d8ea9907342806841805d8ff54fdf431cf170cc')) {
    let result = [...store.products];

    if (combined.includes('xe-dap-dia-hinh')) {
      result = result.filter(p => p.category_slug === 'xe-dap-dia-hinh');
    } else if (combined.includes('xe-dap-dua')) {
      result = result.filter(p => p.category_slug === 'xe-dap-dua');
    } else if (combined.includes('xe-dap-the-thao')) {
      result = result.filter(p => p.category_slug === 'xe-dap-dia-hinh' || p.category_slug === 'xe-dap-dua');
    } else if (combined.includes('xe-dap-hoc-sinh')) {
      result = result.filter(p => p.category_slug === 'xe-dap-hoc-sinh');
    } else if (combined.includes('xe-dap-nu')) {
      result = result.filter(p => p.category_slug === 'xe-dap-nu');
    } else if (combined.includes('xe-dap-tre-em')) {
      result = result.filter(p => p.category_slug === 'xe-dap-tre-em');
    } else {
      for (const b of store.brands) {
        if (combined.includes(b.slug) || combined.includes(encodeURIComponent(b.name.toLowerCase()))) {
          result = result.filter(p => p.brand.toLowerCase() === b.name.toLowerCase());
          break;
        }
      }
    }

    const searchMatch = combined.match(/[?&]q=([^&]+)/) || combined.match(/"search"\s*:\s*"([^"]+)"/);
    if (searchMatch) {
      const q = decodeURIComponent(searchMatch[1]).trim().toLowerCase();
      if (q) {
        result = result.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category_name.toLowerCase().includes(q));
      }
    }

    sendJson(req, res, { result });
    return;
  }

  // 3. Product detail loader: vS (fnId starts with 6be10e8)
  if (fnId.startsWith('6be10e88636c7d6a1201d8940de7851f24c23823314d2879b54ed281645cf9cb')) {
    let matchedProduct = null;
    for (const p of store.products) {
      if (combined.includes(p.slug)) {
        matchedProduct = p;
        break;
      }
    }
    if (!matchedProduct && store.products.length > 0) {
      matchedProduct = store.products[0];
    }

    const related = store.products.filter(p => p.slug !== matchedProduct?.slug && (p.category_slug === matchedProduct?.category_slug || p.brand === matchedProduct?.brand)).slice(0, 4);

    const detailData = { product: matchedProduct, related };
    sendJson(req, res, { result: detailData, ...detailData });
    return;
  }

  sendJson(req, res, { result: { success: true } });
}

function sendJson(req, res, obj) {
  const jsonStr = JSON.stringify(obj);
  const acceptEncoding = req.headers['accept-encoding'] || '';

  if (acceptEncoding.includes('gzip')) {
    zlib.gzip(Buffer.from(jsonStr, 'utf-8'), (err, zipped) => {
      if (err) {
        res.writeHead(200);
        res.end(jsonStr);
      } else {
        res.setHeader('Content-Encoding', 'gzip');
        res.setHeader('Vary', 'Accept-Encoding');
        res.writeHead(200);
        res.end(zipped);
      }
    });
  } else {
    res.writeHead(200);
    res.end(jsonStr);
  }
}

// Serve static file with intelligent WebP content negotiation, HTTP caching, and Gzip
function serveStaticFile(req, res, filePath, contentType) {
  const accept = req.headers['accept'] || '';
  const acceptEncoding = req.headers['accept-encoding'] || '';
  let finalPath = filePath;
  let finalType = contentType;

  // Auto WebP Negotiation for PNG / JPG
  if (/\.(png|jpg|jpeg|webp)$/i.test(filePath)) {
    res.setHeader('Vary', 'Accept');
  }
  if (accept.includes('image/webp')) {
    const webpCandidate = filePath.replace(/\.(png|jpg|jpeg)$/i, '.webp');
    if (webpCandidate !== filePath && fs.existsSync(webpCandidate)) {
      finalPath = webpCandidate;
      finalType = 'image/webp';
    }
  }

  // HTTP Caching
  // Prevent caching of HTML, CSS, JS during active development/preview so Cloudflare never serves stale code
  if (finalPath.endsWith('.html') || finalPath.endsWith('.js') || finalPath.endsWith('.css')) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.setHeader('Surrogate-Control', 'no-store');
  } else if (finalPath.includes(path.sep + 'images' + path.sep)) {
    // Images: cache for 1 day with revalidation
    res.setHeader('Cache-Control', 'public, max-age=86400, must-revalidate');
  } else {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  }

  res.setHeader('Content-Type', finalType);

  // Gzip compression for text assets
  if (COMPRESSIBLE_TYPES.has(finalType) && acceptEncoding.includes('gzip')) {
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Vary', 'Accept-Encoding');
    res.writeHead(200);
    const raw = fs.createReadStream(finalPath);
    const gzip = zlib.createGzip({ level: 6 });
    raw.pipe(gzip).pipe(res);
  } else {
    res.writeHead(200);
    fs.createReadStream(finalPath).pipe(res);
  }
}

const server = http.createServer((req, res) => {
  // Handle CORS Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': '*'
    });
    res.end();
    return;
  }

  // Handle _serverFn API calls
  if (req.url.startsWith('/_serverFn')) {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      handleServerFn(req, res, body);
    });
    return;
  }

  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  let filePath = path.join(BASE_DIR, urlPath === '/' ? 'index.html' : urlPath);

  // If direct file exists on disk, serve it immediately
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    serveStaticFile(req, res, filePath, MIME_TYPES[ext] || 'application/octet-stream');
    return;
  }

  // Legacy alias redirects/rewrites to guarantee 100% clean assets even if old URL requested
  if (urlPath.startsWith('/assets/index-')) {
    filePath = path.join(BASE_DIR, 'assets', 'index-v26.js');
  } else if (urlPath.startsWith('/assets/categorySections-')) {
    filePath = path.join(BASE_DIR, 'assets', 'categorySections-v26.js');
  } else if (urlPath.startsWith('/assets/_site-CFyuay2c') || urlPath.startsWith('/assets/_site-home')) {
    filePath = path.join(BASE_DIR, 'assets', '_site-home-v26.js');
  } else if (urlPath.startsWith('/assets/_site-CEMpbiLP') || urlPath.startsWith('/assets/_site-layout')) {
    filePath = path.join(BASE_DIR, 'assets', '_site-layout-v26.js');
  } else if (urlPath === '/images/thumbnails/.webp') {
    filePath = path.join(BASE_DIR, 'images', 'thumbnails', 'thumbnail_hoc_sinh.png');
  }

  // Check if direct file exists (e.g. assets/..., images/..., static/...)
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    serveStaticFile(req, res, filePath, MIME_TYPES[ext] || 'application/octet-stream');
    return;
  }

  // Never fall back to index.html for missing static assets or images
  if (urlPath.startsWith('/images/') || urlPath.startsWith('/assets/') || urlPath.startsWith('/static/')) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
    return;
  }

  // Check if directory has index.html
  const dirIndex = path.join(filePath, 'index.html');
  if (fs.existsSync(dirIndex) && fs.statSync(dirIndex).isFile()) {
    serveStaticFile(req, res, dirIndex, 'text/html; charset=utf-8');
    return;
  }

  // Check if path.html exists
  const htmlFile = filePath + '.html';
  if (fs.existsSync(htmlFile) && fs.statSync(htmlFile).isFile()) {
    serveStaticFile(req, res, htmlFile, 'text/html; charset=utf-8');
    return;
  }

  // Fallback to index.html for SPA client-side routing
  const rootIndex = path.join(BASE_DIR, 'index.html');
  if (fs.existsSync(rootIndex)) {
    serveStaticFile(req, res, rootIndex, 'text/html; charset=utf-8');
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('404 Not Found');
});

server.listen(PORT, () => {
  console.log(`ROYAL BIKE Server đang chạy tại: http://localhost:${PORT}`);
  console.log('Tối ưu hóa: Gzip Compression, Auto-WebP Negotiation & Fast HTTP Caching Enabled.');
});
