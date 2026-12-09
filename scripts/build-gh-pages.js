const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT_DIR, 'dist-gh-pages');
const rawBase = process.env.BASE_PATH !== undefined ? process.env.BASE_PATH : (process.argv[2] || '/royal-bike');
const BASE_PATH = rawBase === '/' ? '' : ('/' + rawBase.replace(/^\/+|\/+$/g, ''));

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDirFiltered(src, dest, skipPredicate) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (skipPredicate && skipPredicate(entry.name, path.join(src, entry.name))) continue;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirFiltered(srcPath, destPath, skipPredicate);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function prefixJsonImages(val) {
  if (typeof val === 'string') {
    if (val.startsWith('/images/') && (!BASE_PATH || !val.startsWith(BASE_PATH + '/'))) {
      return BASE_PATH + val;
    }
    return val;
  }
  if (Array.isArray(val)) return val.map(prefixJsonImages);
  if (val && typeof val === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      out[k] = prefixJsonImages(v);
    }
    return out;
  }
  return val;
}

function buildShimScript(store) {
  const storeJson = JSON.stringify(store);
  const baseJson = JSON.stringify(BASE_PATH);
  return `(function () {
  var BASE = ${baseJson};
  var STORE = ${storeJson};
  window.__ROYAL_BASE__ = BASE;
  window.__ROYAL_STORE__ = STORE;

  function handleServerFn(rawUrl, init) {
    var urlObj;
    try {
      urlObj = new URL(rawUrl, window.location.origin);
    } catch (e) {
      urlObj = new URL(window.location.href);
    }
    var pathname = urlObj.pathname;
    if (BASE && pathname.indexOf(BASE + '/') === 0) {
      pathname = pathname.slice(BASE.length);
    }
    var fnId = pathname.replace(/^\\/_serverFn\\/?/, '');
    var queryStr = '';
    try { queryStr = decodeURIComponent(urlObj.search || ''); } catch (e) { queryStr = urlObj.search || ''; }
    var reqBody = (init && typeof init.body === 'string') ? init.body : '';
    var combined = (queryStr + ' ' + reqBody).toLowerCase();

    var payload;
    if (fnId.indexOf('bac6937ae1ae6ef182174a9ed411754355ca3503bf2f46903c2068949b7e0447') === 0) {
      var data = {
        settings: STORE.settings,
        banners: STORE.banners,
        categories: STORE.categories,
        brands: STORE.brands,
        products: (STORE.products || []).map(function (p) {
          return {
            id: p.id,
            name: p.name,
            slug: p.slug,
            image: p.image,
            price: p.price,
            brand: p.brand,
            category_name: p.category_name,
            age_groups: Array.isArray(p.age_groups) ? p.age_groups : [],
            gender: p.gender || ''
          };
        })
      };
      payload = Object.assign({ result: data }, data);
    } else if (fnId.indexOf('4d461487b2814af2206916845d8ea9907342806841805d8ff54fdf431cf170cc') === 0) {
      var result = (STORE.products || []).slice();
      if (combined.indexOf('xe-dap-dia-hinh') !== -1) {
        result = result.filter(function (p) { return p.category_slug === 'xe-dap-dia-hinh'; });
      } else if (combined.indexOf('xe-dap-dua') !== -1) {
        result = result.filter(function (p) { return p.category_slug === 'xe-dap-dua'; });
      } else if (combined.indexOf('xe-dap-the-thao') !== -1) {
        result = result.filter(function (p) { return p.category_slug === 'xe-dap-dia-hinh' || p.category_slug === 'xe-dap-dua'; });
      } else if (combined.indexOf('xe-dap-hoc-sinh') !== -1) {
        result = result.filter(function (p) { return p.category_slug === 'xe-dap-hoc-sinh'; });
      } else if (combined.indexOf('xe-dap-nu') !== -1) {
        result = result.filter(function (p) { return p.category_slug === 'xe-dap-nu'; });
      } else if (combined.indexOf('xe-dap-tre-em') !== -1) {
        result = result.filter(function (p) { return p.category_slug === 'xe-dap-tre-em'; });
      } else {
        var brands = STORE.brands || [];
        for (var i = 0; i < brands.length; i++) {
          var b = brands[i];
          if (combined.indexOf(String(b.slug || '').toLowerCase()) !== -1 ||
              combined.indexOf(encodeURIComponent(String(b.name || '').toLowerCase()).toLowerCase()) !== -1) {
            result = result.filter(function (p) { return String(p.brand || '').toLowerCase() === String(b.name || '').toLowerCase(); });
            break;
          }
        }
      }

      var searchMatch = combined.match(/[?&]q=([^&]+)/) || combined.match(/"search"\\s*:\\s*"([^"]+)"/);
      if (searchMatch) {
        var q = '';
        try { q = decodeURIComponent(searchMatch[1]).trim().toLowerCase(); } catch (e) { q = String(searchMatch[1]).trim().toLowerCase(); }
        if (q) {
          result = result.filter(function (p) {
            return String(p.name || '').toLowerCase().indexOf(q) !== -1 ||
                   String(p.brand || '').toLowerCase().indexOf(q) !== -1 ||
                   String(p.category_name || '').toLowerCase().indexOf(q) !== -1;
          });
        }
      }
      payload = { result: result };
    } else if (fnId.indexOf('6be10e88636c7d6a1201d8940de7851f24c23823314d2879b54ed281645cf9cb') === 0) {
      var products = STORE.products || [];
      var matchedProduct = null;
      for (var j = 0; j < products.length; j++) {
        if (combined.indexOf(String(products[j].slug || '').toLowerCase()) !== -1) {
          matchedProduct = products[j];
          break;
        }
      }
      if (!matchedProduct && products.length > 0) {
        matchedProduct = products[0];
      }
      var related = products.filter(function (p) {
        return p.slug !== (matchedProduct && matchedProduct.slug) &&
               (p.category_slug === (matchedProduct && matchedProduct.category_slug) ||
                p.brand === (matchedProduct && matchedProduct.brand));
      }).slice(0, 4);
      var detailData = { product: matchedProduct, related: related };
      payload = Object.assign({ result: detailData }, detailData);
    } else {
      payload = { result: { success: true } };
    }

    return Promise.resolve(new Response(JSON.stringify(payload), {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8' }
    }));
  }

  var origFetch = window.fetch ? window.fetch.bind(window) : null;
  if (origFetch) {
    window.fetch = function (input, init) {
      var urlStr = typeof input === 'string' ? input : (input && input.url ? input.url : '');
      if (urlStr.indexOf('/_serverFn/') !== -1 || urlStr.indexOf('/_serverFn?') !== -1) {
        return handleServerFn(urlStr, init);
      }
      if (urlStr.indexOf('/api/') !== -1) {
        return Promise.resolve(new Response(JSON.stringify({ ok: true, success: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json; charset=utf-8' }
        }));
      }
      if (BASE && typeof input === 'string' && /^\\/(images|assets|static|data)\\//.test(input) && input.indexOf(BASE + '/') !== 0) {
        input = BASE + input;
      }
      return origFetch(input, init);
    };
  }
})();
`;
}

function prefixRootPathsInCode(code) {
  if (!BASE_PATH) return code;
  let out = code;
  // Prefix string literals starting with /images/, /assets/, /static/, /_serverFn/
  out = out.replace(/(["'`])\/(images|assets|static|_serverFn)\//g, (m, q, seg) => `${q}${BASE_PATH}/${seg}/`);
  // Patch Vite preload base & router basepath in index*.js
  out = out.replace(/pS=function\(e\)\{return`\/`\+e\}/g, `pS=function(e){return\`${BASE_PATH}/\`+e}`);
  out = out.replace(/e\.update\(\{basepath:``,/g, `e.update({basepath:\`${BASE_PATH}\`,`);
  out = out.replace(/Oc\(\{routeTree:PC,/g, `Oc({basepath:\`${BASE_PATH}\`,routeTree:PC,`);
  return out;
}

function buildAssetRenameMap(assetsDir) {
  const files = new Set(fs.readdirSync(assetsDir));
  const map = {
    'index-gSIWnYG1.js': 'index-v26.js',
    'index-v22.js': 'index-v26.js',
    'index-v25.js': 'index-v26.js',
    'index-royal-v1.js': 'index-v26.js',
    '_site-CEMpbiLP.js': '_site-layout-v26.js',
    '_site-layout-v22.js': '_site-layout-v26.js',
    '_site-layout-v25.js': '_site-layout-v26.js',
    '_site-layout-royal.js': '_site-layout-v26.js',
    '_site-CFyuay2c.js': '_site-home-v26.js',
    '_site-home-v22.js': '_site-home-v26.js',
    '_site-home-v25.js': '_site-home-v26.js',
    '_site-home-royal.js': '_site-home-v26.js',
    'categorySections-aqvG8Vzy.js': 'categorySections-v26.js',
    'categorySections-v22.js': 'categorySections-v26.js',
    'categorySections-v25.js': 'categorySections-v26.js',
    'categorySections-royal.js': 'categorySections-v26.js',
    'san-pham.index-6tmFIBNb.js': 'san-pham.index-v25-v26.js',
    'tin-tuc.index-B6ay0G95.js': 'tin-tuc.index-v25-v26.js'
  };
  for (const f of files) {
    if (f.endsWith('.js') && !f.endsWith('-v26.js')) {
      const candidate = f.replace(/\.js$/, '-v26.js');
      if (files.has(candidate) && !map[f]) {
        map[f] = candidate;
      }
    }
  }
  return map;
}

function transformHtml(html, assetRenameMap) {
  let out = html;

  // 1. Rewrite legacy asset names to unified -v26.js
  for (const [oldName, newName] of Object.entries(assetRenameMap)) {
    if (out.includes('/assets/' + oldName)) {
      out = out.split('/assets/' + oldName).join('/assets/' + newName);
    }
  }

  // 2. Fix known broken thumbnail alias
  out = out.split('/images/thumbnails/.webp').join('/images/thumbnails/thumbnail_hoc_sinh.png');

  // 3. Prefix static paths (/assets/, /images/, /static/) in attributes and serialized JSON
  if (BASE_PATH) {
    out = out.replace(/(["'=])\/(assets|images|static)\//g, (m, p, seg) => `${p}${BASE_PATH}/${seg}/`);

    // 4. Prefix root-relative anchor hrefs (href="/" or href="/route...") so static HTML matches hydrated Links
    out = out.replace(/href="\/(?!\/)([^"]*)"/g, (m, rest) => {
      if (rest.startsWith(BASE_PATH.slice(1) + '/') || rest === BASE_PATH.slice(1)) {
        return m;
      }
      return `href="${BASE_PATH}/${rest}"`;
    });
  }

  // 5. Inject gh-pages-shim.js right after <head>
  const shimTag = `<script src="${BASE_PATH}/static/js/gh-pages-shim.js"></script>`;
  if (!out.includes('gh-pages-shim.js')) {
    out = out.replace(/<head>/i, `<head>${shimTag}`);
  }

  return out;
}

function main() {
  console.log(`Building static GitHub Pages bundle in ${OUT_DIR} with BASE_PATH="${BASE_PATH}"...`);

  if (fs.existsSync(OUT_DIR)) {
    fs.rmSync(OUT_DIR, { recursive: true, force: true });
  }
  ensureDir(OUT_DIR);

  // .nojekyll for GitHub Pages (critical for _site-* assets and spaces in filenames)
  fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '');

  // Transform & write data/store.json + shim
  const rawStore = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data', 'store.json'), 'utf8'));
  const store = prefixJsonImages(rawStore);
  ensureDir(path.join(OUT_DIR, 'data'));
  fs.writeFileSync(path.join(OUT_DIR, 'data', 'store.json'), JSON.stringify(store, null, 2));

  // Copy static/ and write shim
  copyDirFiltered(path.join(ROOT_DIR, 'static'), path.join(OUT_DIR, 'static'), (name) => name.endsWith('.bak'));
  ensureDir(path.join(OUT_DIR, 'static', 'js'));
  fs.writeFileSync(path.join(OUT_DIR, 'static', 'js', 'gh-pages-shim.js'), buildShimScript(store));

  // Copy images/ excluding .bak files
  copyDirFiltered(path.join(ROOT_DIR, 'images'), path.join(OUT_DIR, 'images'), (name) => name.endsWith('.bak'));

  // Copy & transform assets/
  const srcAssets = path.join(ROOT_DIR, 'assets');
  const destAssets = path.join(OUT_DIR, 'assets');
  ensureDir(destAssets);
  for (const file of fs.readdirSync(srcAssets)) {
    if (file.endsWith('.bak')) continue;
    const srcFile = path.join(srcAssets, file);
    const destFile = path.join(destAssets, file);
    if (!fs.statSync(srcFile).isFile()) continue;
    if (file.endsWith('.js') || file.endsWith('.css')) {
      const content = fs.readFileSync(srcFile, 'utf8');
      fs.writeFileSync(destFile, prefixRootPathsInCode(content));
    } else {
      fs.copyFileSync(srcFile, destFile);
    }
  }

  // Transform & copy all HTML files
  const assetRenameMap = buildAssetRenameMap(srcAssets);
  const skipDirs = new Set(['.git', 'node_modules', 'tests', 'scripts', 'dist-gh-pages', 'assets', 'images', 'static', 'data']);
  let htmlCount = 0;

  function walkHtml(dir, rel) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (rel === '' && skipDirs.has(entry.name)) continue;
        walkHtml(path.join(dir, entry.name), path.join(rel, entry.name));
      } else if (entry.isFile() && entry.name.endsWith('.html')) {
        const srcHtml = path.join(dir, entry.name);
        const destDir = path.join(OUT_DIR, rel);
        ensureDir(destDir);
        const transformed = transformHtml(fs.readFileSync(srcHtml, 'utf8'), assetRenameMap);
        fs.writeFileSync(path.join(destDir, entry.name), transformed);
        htmlCount++;
      }
    }
  }
  walkHtml(ROOT_DIR, '');

  // Copy index.html to 404.html for SPA fallback on unknown paths
  const builtIndex = path.join(OUT_DIR, 'index.html');
  if (fs.existsSync(builtIndex)) {
    fs.copyFileSync(builtIndex, path.join(OUT_DIR, '404.html'));
  }

  console.log(`Done! Built ${htmlCount} HTML pages + assets + images + data + shim into dist-gh-pages.`);
}

main();
