const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT_DIR = __dirname;
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

const MIME_TYPES = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.htm', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.cjs', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.webmanifest', 'application/manifest+json; charset=utf-8'],
  ['.xml', 'application/xml; charset=utf-8'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
  ['.webp', 'image/webp'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.gif', 'image/gif'],
  ['.ico', 'image/x-icon'],
  ['.woff', 'font/woff'],
  ['.woff2', 'font/woff2'],
  ['.ttf', 'font/ttf'],
  ['.otf', 'font/otf'],
  ['.eot', 'application/vnd.ms-fontobject'],
  ['.htc', 'text/x-component'],
]);

const BLOCKED_PREFIXES = [
  '/.git',
  '/.github',
  '/.aistudio',
  '/.playwright-cli',
  '/node_modules',
  '/scripts',
  '/docs',
];

const BLOCKED_EXACT = new Set([
  '/package.json',
  '/package-lock.json',
  '/bun.lock',
  '/metadata.json',
  '/server.js',
  '/server.test.mjs',
  '/.gitignore',
  '/.gitlab-ci.yml',
  '/.htaccess',
  '/.nojekyll',
]);

const RETIRED_PHP_REDIRECTS = new Map([
  ['/contact.php', '/#dispatch'],
  ['/includes/contact-section.php', '/index_legacy.html#contact'],
  ['/includes/news-data.php', '/news.html'],
]);

function decodeAndNormalizePath(rawPathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(rawPathname);
  } catch {
    return null;
  }
  if (decoded.includes('\0')) return null;
  return path.posix.normalize(decoded);
}

function isBlockedPath(pathname) {
  const normalized = decodeAndNormalizePath(pathname);
  if (!normalized) return true;
  if (BLOCKED_EXACT.has(normalized)) return true;

  for (const segment of normalized.split('/')) {
    if (segment.startsWith('.')) return true;
  }

  for (const prefix of BLOCKED_PREFIXES) {
    if (normalized === prefix || normalized.startsWith(`${prefix}/`)) {
      return true;
    }
  }

  const lower = normalized.toLowerCase();
  if (lower.endsWith('.py') || lower.endsWith('.md') || lower.endsWith('.ps1') || lower.endsWith('.test.mjs')) {
    return true;
  }

  return false;
}

function send404(req, res, rootDir) {
  const notFoundPage = path.join(rootDir, '404.html');
  if (fs.existsSync(notFoundPage)) {
    const stat = fs.statSync(notFoundPage);
    res.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': stat.size,
      'Cache-Control': 'no-store',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(notFoundPage).pipe(res);
    return;
  }
  const body = 'Not Found';
  res.writeHead(404, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(req.method === 'HEAD' ? undefined : body);
}

function createStaticServer(rootDir = ROOT_DIR) {
  const resolvedRoot = path.resolve(rootDir);
  const rootPrefix = `${resolvedRoot}${path.sep}`;

  return http.createServer((req, res) => {
    const method = req.method || 'GET';
    if (method !== 'GET' && method !== 'HEAD') {
      res.writeHead(405, {
        Allow: 'GET, HEAD',
        'Content-Type': 'text/plain; charset=utf-8',
      });
      res.end('Method Not Allowed');
      return;
    }

    let url;
    try {
      url = new URL(req.url || '/', 'http://127.0.0.1');
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Bad Request');
      return;
    }

    const redirectTarget = RETIRED_PHP_REDIRECTS.get(url.pathname);
    if (redirectTarget) {
      res.writeHead(303, { Location: redirectTarget, 'Cache-Control': 'no-store' });
      res.end();
      return;
    }

    const normalized = decodeAndNormalizePath(url.pathname);
    if (!normalized || isBlockedPath(normalized)) {
      send404(req, res, resolvedRoot);
      return;
    }

    const relativeTarget = normalized.replace(/^\/+/, '');
    let candidate = path.resolve(resolvedRoot, relativeTarget);
    if (candidate !== resolvedRoot && !candidate.startsWith(rootPrefix)) {
      send404(req, res, resolvedRoot);
      return;
    }

    let stat;
    try {
      stat = fs.statSync(candidate);
    } catch {
      send404(req, res, resolvedRoot);
      return;
    }

    if (stat.isDirectory()) {
      if (!url.pathname.endsWith('/')) {
        const target = `${url.pathname}/${url.search}`;
        res.writeHead(301, { Location: target, 'Cache-Control': 'no-store' });
        res.end();
        return;
      }
      candidate = path.join(candidate, 'index.html');
      try {
        stat = fs.statSync(candidate);
      } catch {
        send404(req, res, resolvedRoot);
        return;
      }
    }

    if (!stat.isFile()) {
      send404(req, res, resolvedRoot);
      return;
    }

    const ext = path.extname(candidate).toLowerCase();
    const contentType = MIME_TYPES.get(ext) || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stat.size,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });

    if (method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(candidate);
    stream.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      }
      res.end();
    });
    stream.pipe(res);
  });
}

if (require.main === module) {
  const server = createStaticServer();

  const shutdown = () => {
    server.close(() => process.exit(0));
    if (typeof server.closeAllConnections === 'function') {
      server.closeAllConnections();
    }
    setTimeout(() => process.exit(0), 1000).unref();
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);

  server.listen(PORT, HOST, () => {
    console.log(`Corner Neighbor static server running at http://${HOST}:${PORT}`);
  });
}

module.exports = { createStaticServer, isBlockedPath };
