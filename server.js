const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

// Define app configuration
// Always run the production build on the server (cPanel often leaves NODE_ENV unset).
const dev = false;
const port = process.env.PORT || 3001;
const app = next({ dev });
const handle = app.getRequestHandler();



app.prepare().then(() => {
  createServer((req, res) => {
    const parsedUrl = parse(req.url, true);

    // /apanel and /apanel/ -> admin login (PHP backend), instead of the Next.js 404
    if (parsedUrl.pathname === '/apanel' || parsedUrl.pathname === '/apanel/') {
      res.writeHead(302, { Location: '/apanel/login' });
      res.end();
      return;
    }

    handle(req, res, parsedUrl);
  }).listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on port ${port}`);
  });
}).catch((ex) => {
  console.error(ex.stack);
  process.exit(1);
});