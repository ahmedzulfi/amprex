/* Local preview. Uses the real contact handler with a simulated mail transport. */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const previewPort = Number(process.env.AMPREX_PREVIEW_PORT || 4173);
process.env.SMTP_HOST = 'smtp.example.com';
process.env.SMTP_USER = 'local-test@example.com';
process.env.SMTP_PASS = 'local-test';
delete process.env.META_CAPI_ENABLED;
require('nodemailer').createTransport = () => ({
  sendMail: async mail => {
    if (mail.replyTo === 'fail@example.com') throw new Error('Local test: SMTP unavailable');
  }
});
const handler = require('../api/contact');
const { redirects } = require('../vercel.json');
const instrumentation = '<script>window.localTrackingCalls=[];window.fbq=(...args)=>window.localTrackingCalls.push(args);</script>';
const types = {
  '.html':'text/html; charset=utf-8', '.js':'application/javascript', '.css':'text/css',
  '.svg':'image/svg+xml', '.json':'application/json', '.xml':'application/xml', '.txt':'text/plain',
  '.webp':'image/webp', '.png':'image/png', '.woff2':'font/woff2'
};
http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');
  if (url.pathname === '/api/contact') {
    let data = '';
    for await (const chunk of req) {
      data += chunk;
      if (data.length > 24000) { res.writeHead(413); return res.end(); }
    }
    try {
      req.body = req.headers['content-type']?.includes('form-urlencoded')
        ? Object.fromEntries(new URLSearchParams(data)) : JSON.parse(data);
    } catch (_) { req.body = {}; }
    res.status = code => { res.statusCode = code; return res; };
    res.json = value => { res.setHeader('Content-Type','application/json'); res.end(JSON.stringify(value)); return res; };
    return handler(req, res);
  }
  const redirect = redirects.find(item => item.source.replace(/\/$/, '') === url.pathname.replace(/\/$/, ''));
  if (redirect) { res.writeHead(308, {Location: redirect.destination + url.search}); return res.end(); }
  let pathname;
  try { pathname = decodeURIComponent(url.pathname); }
  catch (_) { res.writeHead(400); return res.end(); }
  let file = path.resolve(root, '.' + pathname);
  if (!file.startsWith(root + path.sep) && file !== root) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.statusCode = 404;
    file = path.join(root, '404.html');
  }
  res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.setHeader('Content-Security-Policy', "script-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data:");
  if (file.endsWith('.html')) return res.end(fs.readFileSync(file,'utf8').replace('<head>','<head>' + instrumentation));
  fs.createReadStream(file).pipe(res);
}).listen(previewPort, '127.0.0.1', () => console.log('AMPREX local preview (simulated submissions): http://127.0.0.1:' + previewPort));
