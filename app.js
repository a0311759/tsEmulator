// Express playground: your files are compiled in the browser and run in a Web Worker by a small Express implementation (express.js).
const $ = id => document.getElementById(id), code = $('code'), out = $('out'), hlc = $('hlc');
const CFG = {"title": "Express Playground", "key": "ex-project", "pending": "ex-pending", "exts": ["js", "json"], "newDefault": "routes/users.js", "zipName": "express-project.zip", "jsxInJs": false, "lang": {"js": {"kw": ["const", "let", "var", "function", "return", "if", "else", "for", "while", "do", "switch", "case", "break", "continue", "new", "this", "class", "extends", "async", "await", "try", "catch", "finally", "throw", "typeof", "instanceof", "of", "in", "import", "export", "from", "default", "null", "undefined", "true", "false", "require", "module", "exports"], "lib": ["express()", "express.json()", "express.urlencoded()", "express.Router()", "express.static()", "app.use()", "app.get()", "app.post()", "app.put()", "app.patch()", "app.delete()", "app.listen()", "app.set()", "router.get()", "router.post()", "require('express')", "require('path')", "require('fs')", "console.log()", "JSON.stringify()", "JSON.parse()", "fetch()", "setTimeout()", "Math.random()", "Object.entries()", "Array.from()", "Date.now()", "crypto.randomUUID()"], "mem": ["status()", "json()", "send()", "sendStatus()", "set()", "redirect()", "cookie()", "end()", "type()", "req.params", "req.query", "req.body", "req.headers", "req.method", "req.path", "req.get()", "res.locals", "map()", "filter()", "find()", "findIndex()", "push()", "splice()", "some()", "includes()", "join()", "then()"], "snip": {"get": "app.get(\"/$0\", (req, res) => {\n  res.json({});\n});", "post": "app.post(\"/$0\", (req, res) => {\n  res.status(201).json(req.body);\n});", "put": "app.put(\"/$0/:id\", (req, res) => {\n  res.json({});\n});", "delete": "app.delete(\"/$0/:id\", (req, res) => {\n  res.sendStatus(204);\n});", "mw": "app.use((req, res, next) => {\n  $0\n  next();\n});", "err": "app.use((err, req, res, next) => {\n  console.error(err);\n  res.status(500).json({ error: err.message });\n});", "router": "const router = express.Router();\n\n$0\n\nmodule.exports = router;", "listen": "app.listen(3000, () => {\n  console.log(\"Listening on port 3000\");\n});", "async": "app.get(\"/$0\", async (req, res) => {\n  res.json({});\n});", "for": "for (let i = 0; i < $0; i++) {\n  \n}", "if": "if ($0) {\n  \n}", "try": "try {\n  $0\n} catch (err) {\n  next(err);\n}", "log": "console.log($0);"}, "colon": false}, "jsx": {"kw": ["const", "let", "var", "function", "return", "if", "else", "for", "while", "do", "switch", "case", "break", "continue", "new", "this", "class", "extends", "async", "await", "try", "catch", "finally", "throw", "typeof", "instanceof", "of", "in", "import", "export", "from", "default", "null", "undefined", "true", "false", "require", "module", "exports"], "lib": ["express()", "express.json()", "express.urlencoded()", "express.Router()", "express.static()", "app.use()", "app.get()", "app.post()", "app.put()", "app.patch()", "app.delete()", "app.listen()", "app.set()", "router.get()", "router.post()", "require('express')", "require('path')", "require('fs')", "console.log()", "JSON.stringify()", "JSON.parse()", "fetch()", "setTimeout()", "Math.random()", "Object.entries()", "Array.from()", "Date.now()", "crypto.randomUUID()"], "mem": ["status()", "json()", "send()", "sendStatus()", "set()", "redirect()", "cookie()", "end()", "type()", "req.params", "req.query", "req.body", "req.headers", "req.method", "req.path", "req.get()", "res.locals", "map()", "filter()", "find()", "findIndex()", "push()", "splice()", "some()", "includes()", "join()", "then()"], "snip": {"get": "app.get(\"/$0\", (req, res) => {\n  res.json({});\n});", "post": "app.post(\"/$0\", (req, res) => {\n  res.status(201).json(req.body);\n});", "put": "app.put(\"/$0/:id\", (req, res) => {\n  res.json({});\n});", "delete": "app.delete(\"/$0/:id\", (req, res) => {\n  res.sendStatus(204);\n});", "mw": "app.use((req, res, next) => {\n  $0\n  next();\n});", "err": "app.use((err, req, res, next) => {\n  console.error(err);\n  res.status(500).json({ error: err.message });\n});", "router": "const router = express.Router();\n\n$0\n\nmodule.exports = router;", "listen": "app.listen(3000, () => {\n  console.log(\"Listening on port 3000\");\n});", "async": "app.get(\"/$0\", async (req, res) => {\n  res.json({});\n});", "for": "for (let i = 0; i < $0; i++) {\n  \n}", "if": "if ($0) {\n  \n}", "try": "try {\n  $0\n} catch (err) {\n  next(err);\n}", "log": "console.log($0);"}, "colon": false}, "json": {"kw": ["true", "false", "null"], "lib": [], "mem": [], "snip": {}, "colon": false}, "css": {"kw": ["display", "flex", "grid", "block", "inline", "none", "position", "absolute", "relative", "fixed", "sticky", "color", "background", "border", "margin", "padding", "width", "height", "max-width", "min-width", "font-size", "font-family", "font-weight", "line-height", "text-align", "text-decoration", "transition", "transform", "animation", "opacity", "overflow", "gap", "align-items", "justify-content", "flex-direction", "flex-wrap", "grid-template-columns", "box-shadow", "border-radius", "cursor", "content", "z-index", "top", "left", "right", "bottom", "center", "solid", "important", "var", "calc", "rgb", "rgba", "hsl"], "lib": ["@media", "@keyframes", ":root", ":hover", ":focus", ":nth-child()", ":not()", "::before", "::after", "linear-gradient()", "repeat()", "minmax()", "clamp()"], "mem": [], "snip": {"flex": "display: flex;\nalign-items: center;\njustify-content: center;\ngap: 8px;", "grid": "display: grid;\ngrid-template-columns: repeat(3, 1fr);\ngap: 12px;", "media": "@media (max-width: 600px) {\n  $0\n}", "rule": ".name {\n  $0\n}"}, "colon": false}}, "template": function(n, base, k){
    if(k === 'json') return '{\n  \n}\n';
    return 'const express = require("express");\nconst router = express.Router();\n\nrouter.get("/", (req, res) => {\n  res.json({ from: "' + n + '" });\n});\n\nmodule.exports = router;\n';
  }};
const EX = [{"name": "Hello Express", "files": {"index.js": "const express = require('express');\nconst app = express();\n\napp.get('/', (req, res) => {\n  res.send('<h1>Hello from Express!</h1><p>Try /about, /hello/Ada and /search?q=cats</p>');\n});\n\napp.get('/about', (req, res) => {\n  res.json({ name: 'My first API', version: 1 });\n});\n\n// :name is a route parameter\napp.get('/hello/:name', (req, res) => {\n  res.send('Hello, ' + req.params.name + '!');\n});\n\n// query string: /search?q=cats\napp.get('/search', (req, res) => {\n  console.log('searching for', req.query.q);\n  res.json({ query: req.query.q, results: [] });\n});\n\napp.listen(3000, () => {\n  console.log('Server listening on http://localhost:3000');\n  console.log('Open the Request tab below and press Send.');\n});\n"}, "active": "index.js"}, {"name": "REST API: todos (2 files)", "files": {"index.js": "const express = require('express');\nconst todosRouter = require('./routes/todos');\n\nconst app = express();\napp.use(express.json());                 // parse JSON request bodies\n\napp.use((req, res, next) => {            // a tiny logger\n  console.log(req.method, req.url);\n  next();\n});\n\napp.use('/api/todos', todosRouter);\n\napp.get('/', (req, res) => res.send('Todo API. Try GET /api/todos'));\n\napp.use((req, res) => {                  // runs only if no route matched\n  res.status(404).json({ error: 'Not found: ' + req.method + ' ' + req.path });\n});\n\napp.listen(3000, () => console.log('Todo API on http://localhost:3000'));\n", "routes/todos.js": "const express = require('express');\nconst router = express.Router();\n\nlet nextId = 3;\nconst todos = [\n  { id: 1, title: 'Learn Express', done: true },\n  { id: 2, title: 'Build an API', done: false },\n];\n\nrouter.get('/', (req, res) => {\n  const { done } = req.query;            // /api/todos?done=true\n  const list = done === undefined ? todos : todos.filter(t => String(t.done) === done);\n  res.json(list);\n});\n\nrouter.get('/:id', (req, res) => {\n  const todo = todos.find(t => t.id === Number(req.params.id));\n  if (!todo) return res.status(404).json({ error: 'Todo not found' });\n  res.json(todo);\n});\n\nrouter.post('/', (req, res) => {\n  const title = req.body && req.body.title;\n  if (!title) return res.status(400).json({ error: 'title is required' });\n  const todo = { id: nextId++, title, done: false };\n  todos.push(todo);\n  res.status(201).json(todo);\n});\n\nrouter.patch('/:id', (req, res) => {\n  const todo = todos.find(t => t.id === Number(req.params.id));\n  if (!todo) return res.status(404).json({ error: 'Todo not found' });\n  Object.assign(todo, req.body);\n  res.json(todo);\n});\n\nrouter.delete('/:id', (req, res) => {\n  const i = todos.findIndex(t => t.id === Number(req.params.id));\n  if (i < 0) return res.status(404).json({ error: 'Todo not found' });\n  todos.splice(i, 1);\n  res.sendStatus(204);\n});\n\nmodule.exports = router;\n"}, "active": "index.js"}, {"name": "Middleware and errors", "files": {"index.js": "const express = require('express');\nconst app = express();\n\n// 1. application-level middleware: runs for every request, in order\napp.use((req, res, next) => {\n  req.startedAt = Date.now();\n  res.on('finish', () => console.log(req.method, req.originalUrl, res.statusCode, (Date.now() - req.startedAt) + 'ms'));\n  next();                                  // without next() the request would hang\n});\n\n// 2. middleware for a path only\nfunction requireKey(req, res, next) {\n  if (req.get('x-api-key') !== 'secret') {\n    return res.status(401).json({ error: 'Send the header  x-api-key: secret' });\n  }\n  next();\n}\napp.use('/admin', requireKey);\n\napp.get('/', (req, res) => res.send('Public page'));\napp.get('/admin', (req, res) => res.json({ secret: 42 }));\n\n// 3. errors: throw, or call next(err)\napp.get('/boom', () => {\n  throw new Error('Something exploded');\n});\napp.get('/async-boom', async () => {\n  await new Promise(r => setTimeout(r, 50));\n  throw new Error('Async failure');        // Express 5 passes rejected promises to the error handler\n});\napp.get('/teapot', (req, res, next) => {\n  const err = new Error('I am a teapot');\n  err.status = 418;\n  next(err);\n});\n\n// 4. error-handling middleware has FOUR parameters and goes last\napp.use((err, req, res, next) => {\n  console.error('Error handler caught:', err.message);\n  res.status(err.status || 500).json({ error: err.message });\n});\n\napp.listen(3000, () => console.log('Listening on http://localhost:3000'));\n"}, "active": "index.js"}, {"name": "Call your own API with fetch", "files": {"index.js": "const express = require('express');\nconst app = express();\napp.use(express.json());\n\nconst users = [{ id: 1, name: 'Ada' }, { id: 2, name: 'Alan' }];\n\napp.get('/users', (req, res) => res.json(users));\napp.post('/users', (req, res) => {\n  const user = { id: users.length + 1, name: req.body.name };\n  users.push(user);\n  res.status(201).json(user);\n});\n\napp.listen(3000, async () => {\n  console.log('Server is up. Now calling it with fetch()...');\n\n  // fetch to localhost reaches the app above (no real network involved)\n  let res = await fetch('http://localhost:3000/users');\n  console.log('GET /users ->', res.status, await res.json());\n\n  res = await fetch('http://localhost:3000/users', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ name: 'Grace' }),\n  });\n  console.log('POST /users ->', res.status, await res.json());\n\n  res = await fetch('/users');            // a relative URL works too\n  console.table(await res.json());\n});\n"}, "active": "index.js"}, {"name": "Headers, cookies, redirects", "files": {"index.js": "const express = require('express');\nconst cookieParser = require('cookie-parser');\nconst app = express();\napp.use(cookieParser());\n\napp.get('/', (req, res) => {\n  const visits = Number(req.cookies.visits || 0) + 1;\n  res.cookie('visits', visits, { httpOnly: true });\n  res.set('X-Visit-Count', String(visits));\n  res.send('You have visited ' + visits + ' time(s). (cookies you send are read from the Cookie header)');\n});\n\napp.get('/old-page', (req, res) => res.redirect(301, '/new-page'));\napp.get('/new-page', (req, res) => res.type('text/plain').send('You are on the new page'));\n\napp.get('/whoami', (req, res) => {\n  res.json({ method: req.method, path: req.path, ip: req.ip, userAgent: req.get('user-agent') || null, headers: req.headers });\n});\n\napp.get('/status/:code', (req, res) => res.sendStatus(Number(req.params.code)));\n\napp.listen(3000, () => console.log('http://localhost:3000'));\n"}, "active": "index.js"}, {"name": "Debug me (find the bugs)", "files": {"index.js": "const express = require('express');\nconst app = express();\n\n// This server has bugs. Run it, open the Request tab, try the routes and read the console.\n// Fix them one by one.\n\nconst products = [{ id: 1, name: 'Pen' }, { id: 2, name: 'Book' }];\n\napp.get('/products/:id', (req, res) => {\n  const p = products.find(p => p.id === req.params.id);   // bug 1: params are strings\n  res.json({ name: p.name });                              // TypeError when p is undefined\n});\n\napp.post('/products', (req, res) => {\n  products.push({ id: products.length + 1, name: req.body.name });  // bug 2: no body parser\n  res.status(201).json(products);\n});\n\napp.get('/slow', (req, res) => {\n  setTimeout(() => console.log('done'), 100);              // bug 3: never responds\n});\n\napp.listen(3000, () => console.log('Listening on 3000'));\n"}, "active": "index.js"}];
const cmd = $('cmd');
let worker = null, alive = false, started = false, ports = [], routes = [], reqId = 0, pending = {};
const isAlive = () => alive, NOT_RUNNING = 'The server is not running. Press Run first.';
function evalInPage(c, id){ worker.postMessage({web: 1, eval: c, id: id}); }
function setCmdState(){ cmd.placeholder = alive ? 'Type JavaScript and press Enter, e.g.  await fetch("/").then(r => r.text())' : 'Press Run first, then type JavaScript here'; }
let rows = [], seq = 0;
function clearConsole(){ out.textContent = ''; rows = []; count(); }
function count(){
  const n = {error: 0, warn: 0};
  rows.forEach(r => { if(r.lv === 'error') n.error++; else if(r.lv === 'warn') n.warn++; });
  $('cnt').textContent = (n.error ? n.error + ' error' + (n.error > 1 ? 's' : '') + ' ' : '') + (n.warn ? n.warn + ' warning' + (n.warn > 1 ? 's' : '') : '');
}
const el = (tag, cls, text) => { const e = document.createElement(tag); if(cls) e.className = cls; if(text !== undefined) e.textContent = text; return e; };
function short(s){
  switch(s.t){
    case 'str': return JSON.stringify(s.v.length > 40 ? s.v.slice(0, 40) + '\u2026' : s.v);
    case 'arr': return s.cls === 'Array' ? 'Array(' + s.n + ')' : s.cls + '(' + s.n + ')';
    case 'map': return 'Map(' + s.n + ')';
    case 'obj': return '{\u2026}';
    case 'fn': return '\u0192';
    case 'err': return s.v.split('\n')[0];
    case 'undef': return 'undefined'; case 'null': return 'null'; case 'circ': return '[Circular]';
    default: return s.v;
  }
}
function preview(s){
  if(s.t === 'arr'){ const p = s.items.slice(0, 6).map(short).join(', '); return (s.cls === 'Array' ? '' : s.cls) + '(' + s.n + ') [' + p + (s.n > 6 ? ', \u2026' : '') + ']'; }
  if(s.t === 'map') return 'Map(' + s.n + ') {' + s.items.slice(0, 4).map(p => short(p[0]) + ' => ' + short(p[1])).join(', ') + (s.n > 4 ? ', \u2026' : '') + '}';
  const p = s.props.slice(0, 5).map(q => q[0] + ': ' + short(q[1])).join(', ');
  return (s.cls && s.cls !== 'Object' ? s.cls + ' ' : '') + '{' + p + (s.props.length > 5 || s.more ? ', \u2026' : '') + '}';
}
function node(s, top){
  switch(s.t){
    case 'str': return top ? document.createTextNode(s.v) : el('span', 'cs', JSON.stringify(s.v));
    case 'num': return el('span', 'cn', s.v);
    case 'bool': return el('span', 'cb', s.v);
    case 'null': return el('span', 'cz', 'null');
    case 'undef': return el('span', 'cz', 'undefined');
    case 'sym': return el('span', 'ce', s.v);
    case 'circ': return el('span', 'cz', '[Circular]');
    case 'fn': { const e = el('span', 'cf', '\u0192 ' + s.v + '()'); e.title = s.src; return e; }
    case 'el': return el('span', 'ce', '<' + s.v + '>');
    case 'date': return el('span', 'ce', s.v);
    case 're': return el('span', 'cs', s.v);
    case 'err': {
      const ls = s.v.split('\n'); let k = 1; while(k < ls.length && !/^\s+at /.test(ls[k])) k++;
      const msg = ls.slice(0, k).join('\n'), st = ls.slice(k).join('\n');
      const b = el('span'); b.append(document.createTextNode(msg));
      if(st){ const t = el('span', 'tg', ' \u25b8 stack'); t.style.width = 'auto'; const d = el('div', 'kids cz', st); d.hidden = true; t.onclick = () => { d.hidden = !d.hidden; t.textContent = d.hidden ? ' \u25b8 stack' : ' \u25be stack'; }; b.append(t, d); }
      return b;
    }
  }
  const box = el('span'), tg = el('span', 'tg', '\u25b8'), head = el('span', '', preview(s));
  let kids = null;
  tg.onclick = head.onclick = () => {
    if(!kids){
      kids = el('div', 'kids');
      if(s.t === 'arr') s.items.forEach((x, i) => { const r = el('div'); r.append(el('span', 'ck', i + ': '), node(x)); kids.append(r); });
      else if(s.t === 'map') s.items.forEach(p => { const r = el('div'); r.append(node(p[0]), ' => ', node(p[1])); kids.append(r); });
      else { s.props.forEach(p => { const r = el('div'); r.append(el('span', 'ck', p[0] + ': '), node(p[1])); kids.append(r); }); if(!s.props.length) kids.append(el('div', 'cz', s.more ? '(too deep to show)' : '(empty)')); }
      box.append(kids);
    }
    kids.hidden = !kids.hidden; tg.textContent = kids.hidden ? '\u25b8' : '\u25be';
  };
  head.style.cursor = 'pointer'; box.append(tg, head); kids = null;
  tg.onclick();            // build + show once, then collapse so first click opens it
  kids.hidden = true; tg.textContent = '\u25b8';
  return box;
}
function table(s){
  const t = el('table'), head = el('tr');
  let list = [];
  if(s.t === 'arr') list = s.items.map((x, i) => [String(i), x]);
  else if(s.t === 'obj') list = s.props.map(p => [p[0], p[1]]);
  else if(s.t === 'map') list = s.items.map((p, i) => [short(p[0]), p[1]]);
  else return node(s);
  const cols = []; let prim = false;
  list.forEach(r => { const v = r[1]; if(v.t === 'obj') v.props.forEach(p => { if(!cols.includes(p[0])) cols.push(p[0]); }); else if(v.t === 'arr') v.items.forEach((_, i) => { if(!cols.includes(String(i))) cols.push(String(i)); }); else prim = true; });
  ['(index)'].concat(cols, prim ? ['Value'] : []).forEach(c => head.append(el('th', '', c)));
  t.append(head);
  list.forEach(r => {
    const tr = el('tr'), v = r[1];
    tr.append(el('td', '', r[0]));
    cols.forEach(c => {
      const td = el('td'); let x = null;
      if(v.t === 'obj'){ const p = v.props.find(q => q[0] === c); if(p) x = p[1]; }
      else if(v.t === 'arr') x = v.items[+c];
      if(x) td.append(node(x)); tr.append(td);
    });
    if(prim){ const td = el('td'); if(v.t !== 'obj' && v.t !== 'arr') td.append(node(v)); tr.append(td); }
    t.append(tr);
  });
  return t;
}
function plain(s){
  switch(s.t){
    case 'str': case 'num': case 'bool': case 'sym': case 'date': case 're': case 'err': return s.v;
    case 'fn': return s.v; case 'el': return '<' + s.v + '>';
    case 'null': return 'null'; case 'undef': return 'undefined';
    case 'arr': return s.items.map(plain).join(' ');
    case 'map': return s.items.map(p => plain(p[0]) + ' ' + plain(p[1])).join(' ');
    case 'obj': return (s.cls || '') + ' ' + s.props.map(p => p[0] + ' ' + plain(p[1])).join(' ');
  }
  return '';
}
function addRow(lv, kids, o){
  const r = el('div', 'r ' + ({error: 'e', warn: 'w', sys: 'm', in: 'in', rs: 'rs', rse: 'rse'}[lv] || ''));
  if(o.g) r.style.paddingLeft = (10 + o.g * 14) + 'px';
  if(o.src){ r.append(el('span', 'src', o.src)); }
  kids.forEach((k, i) => { if(i) r.append(' '); r.append(k); });
  const near = out.scrollHeight - out.scrollTop - out.clientHeight < 40;
  out.append(r);
  const row = {el: r, lv, text: (o.text || '').toLowerCase()};
  rows.push(row); applyFilter(row); count();
  if(near || lv === 'rs' || lv === 'rse' || lv === 'in') out.scrollTop = out.scrollHeight;
}
function applyFilter(row){
  const L = $('lvl').value, q = $('flt').value.toLowerCase();
  let ok = true;
  if(row.lv === 'sys' || row.lv === 'in' || row.lv === 'rs' || row.lv === 'rse') ok = true;
  else { if(L !== 'all' && row.lv !== L) ok = false; if(q && !row.text.includes(q)) ok = false; }
  row.el.hidden = !ok;
}

function fmt(args){
  // printf-style: %s %d %i %f %o %O %c in the first string
  const a = args.slice(), kids = [];
  if(a[0] && a[0].t === 'str' && /%[sdifoOc]/.test(a[0].v) && a.length > 1){
    let f = a.shift().v, txt = '';
    f = f.replace(/%([sdifoOc%])/g, (m, c) => {
      if(c === '%') return '%';
      if(!a.length) return m;
      const x = a.shift();
      if(c === 'c') return '';
      if(c === 'd' || c === 'i') return x.t === 'num' ? String(c === 'i' ? parseInt(x.v) : Number(x.v)) : 'NaN';
      if(c === 'f') return x.t === 'num' ? String(parseFloat(x.v)) : 'NaN';
      return plain(x);
    });
    kids.push(document.createTextNode(f));
  }
  a.forEach(x => kids.push(node(x, true)));
  return kids;
}
function where(d){
  if(d.line == null) return '';
  const f = d.file && d.file !== 'about:srcdoc' && !/^(blob|data|https?|file):/.test(d.file) ? d.file : '';
  return f ? f + ':' + d.line : 'line ' + d.line;
}
// d is a message from the running page / worker; returns true when handled
function handleMsg(d){
  if(d.k === 'clear'){ clearConsole(); addRow('sys', [document.createTextNode('Console was cleared')], {}); return true; }
  const a = d.a || [], text = a.map(plain).join(' ');
  if(d.k === 'result' || d.k === 'resulterr'){
    addRow(d.k === 'result' ? 'rs' : 'rse', [el('span', 'cz', '\u2190 '), d.k === 'result' ? node(a[0]) : document.createTextNode(a[0].t === 'err' ? a[0].v.split('\n')[0] : plain(a[0]))], {text});
    return true;
  }
  if(d.k === 'table'){ addRow('log', [table(a[0])], {g: d.g, text}); return true; }
  if(d.k === 'group'){ const k = fmt(a); k.forEach((n, i) => { if(n.nodeType === 3) k[i] = (() => { const b = el('b'); b.textContent = n.textContent; return b; })(); }); addRow('log', k, {g: d.g, text}); return true; }
  if(['log', 'info', 'warn', 'error'].includes(d.k)){
    const lv = d.k;
    addRow(lv, fmt(a), {g: d.g, text, src: lv === 'error' ? where(d) : ''});
    return true;
  }
  return false;
}
const hist = []; let hi = 0;
cmd.addEventListener('keydown', e => {
  if(e.key === 'Enter' && cmd.value.trim()){
    const c = cmd.value; hist.push(c); hi = hist.length; cmd.value = '';
    addRow('in', [el('span', 'cz', '> '), document.createTextNode(c)], {});
    if(!isAlive()) addRow('sys', [document.createTextNode(NOT_RUNNING)], {});
    else evalInPage(c, ++seq);
  } else if(e.key === 'ArrowUp'){ if(hi > 0){ hi--; cmd.value = hist[hi]; e.preventDefault(); } }
  else if(e.key === 'ArrowDown'){ if(hi < hist.length - 1){ hi++; cmd.value = hist[hi]; } else { hi = hist.length; cmd.value = ''; } e.preventDefault(); }
  else if(e.key === 'Escape'){ cmd.blur(); }
  e.stopPropagation();
});
$('lvl').onchange = $('flt').oninput = () => rows.forEach(applyFilter);

// ---------- shared: highlighting, project files, tabs, zip ----------
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const span = (c, t) => `<span class="${c}">${esc(t)}</span>`;
const JSKW = new Set('const let var function return if else for while do switch case break continue new this class extends constructor super async await try catch finally throw typeof instanceof of in import export from default delete void yield static get set'.split(' '));
const JSGLOBALS = new Set(['document','window','console','Math','JSON','Object','Array','Promise','String','Number','Date','Map','Set','React','ReactDOM','process','module','exports','require','Buffer','URL','fetch','Error']);
const JSTOK = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?)|(\b0[xX][0-9a-fA-F]+\b|\b\d+\.?\d*(?:[eE][+-]?\d+)?\b)|(<\/?[A-Za-z][\w.:-]*|\/?>)|([A-Za-z_$][\w$]*)|([\s\S])/g;
function hlJS(src, jsx){
  let h = '', m; JSTOK.lastIndex = 0;
  while((m = JSTOK.exec(src)) !== null){
    const t = m[0];
    if(m[1]) h += span('k-com', t);
    else if(m[2]) h += span('k-str', t);
    else if(m[3]) h += span('k-num', t);
    else if(m[4]){
      let tag = false;
      if(jsx){
        if(t[0] === '/' || t.startsWith('</')) tag = true;
        else if(t[0] === '<'){ const before = src.slice(Math.max(0, m.index - 40), m.index).replace(/\s+$/, ''); tag = before === '' || /[(,=:?&|!{}>;\[]$/.test(before) || /\b(return|default|case|yield|await)$/.test(before); }
      }
      if(tag){
        if(t === '>' || t === '/>') h += span('k-type', t);
        else { const mm = /^(<\/?)(.*)$/.exec(t); h += esc(mm[1]) + (mm[2] ? span(/^[A-Z]/.test(mm[2]) ? 'k-fn' : 'k-type', mm[2]) : ''); }
      } else { h += esc(t[0]); JSTOK.lastIndex = m.index + 1; }
    }
    else if(m[5]){
      if(JSKW.has(t)) h += span('k-ctl', t);
      else if(/^(true|false|null|undefined|NaN|Infinity)$/.test(t) || JSGLOBALS.has(t)) h += span('k-const', t);
      else if(/^\s*\(/.test(src.slice(JSTOK.lastIndex, JSTOK.lastIndex + 40))) h += span('k-fn', t);
      else h += esc(t);
    } else h += esc(t);
  }
  return h;
}
function hlCSS(src){
  // property names are blue only inside {...}; outside, "a:hover" style selectors stay plain
  let h = '', m, depth = 0, i = 0;
  const re = /(\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(@[\w-]+)|(#[0-9a-fA-F]{3,8}\b|-?\b\d*\.?\d+(?:px|em|rem|%|vh|vw|vmin|vmax|s|ms|deg|fr|ch)?\b)|(-{0,2}[A-Za-z][\w-]*)|([\s\S])/g;
  while((m = re.exec(src)) !== null){
    const t = m[0];
    if(m[1]) h += span('k-com', t);
    else if(m[2]) h += span('k-str', t);
    else if(m[3]) h += span('k-pre', t);
    else if(m[4]) h += span('k-num', t);
    else if(m[5]){
      const after = src.slice(re.lastIndex, re.lastIndex + 40);
      if(depth > 0 && /^\s*:/.test(after) && !/^\s*::/.test(after)) h += span(t.startsWith('--') ? 'k-const' : 'k-type', t);
      else if(depth > 0 && /^\s*\(/.test(after)) h += span('k-fn', t);
      else if(depth === 0) h += span('k-fn', t);
      else h += esc(t);
    } else { if(t === '{') depth++; else if(t === '}') depth = Math.max(0, depth - 1); h += esc(t); }
  }
  return h;
}

const extOf = n => (/\.([A-Za-z0-9]+)$/.exec(n) || [])[1] ? /\.([A-Za-z0-9]+)$/.exec(n)[1].toLowerCase() : '';
const kindOf = n => { const e = extOf(n); return e === 'css' ? 'css' : e === 'jsx' ? 'jsx' : e === 'json' ? 'json' : 'js'; };
function highlight(src){ const k = kindOf(cur); return (k === 'css' ? hlCSS(src) : hlJS(src, k === 'jsx' || CFG.jsxInJs && k === 'js')) + '\n '; }

// ---------- project state ----------
const proj = {files: {}, order: []};
let cur = '';
function persist(){ try { sessionStorage.setItem(CFG.key, JSON.stringify({files: proj.files, order: proj.order, cur: cur})); } catch(e){} }
function paint(){ if(cur) proj.files[cur] = code.value; hlc.innerHTML = highlight(code.value); syncScroll(); persist(); }
function syncScroll(){ hlc.style.transform = `translate(${-code.scrollLeft}px, ${-code.scrollTop}px)`; }
code.addEventListener('input', paint);
code.addEventListener('scroll', syncScroll);

// auto-close JSX tags: typing ">" after <Name ...>
code.addEventListener('input', e => {
  if(e.data !== '>' || !(kindOf(cur) === 'jsx' || CFG.jsxInJs && kindOf(cur) === 'js')) return;
  const s = code.selectionStart, before = code.value.slice(0, s);
  const m = /<([A-Za-z][\w.]*)(?:\s[^<>]*?)?>$/.exec(before);
  if(!m || /\/>$/.test(before) || /=>$/.test(before)) return;
  const prev = code.value.slice(Math.max(0, s - m[0].length - 1), s - m[0].length);
  if(/[\w$)\]]/.test(prev)) return;              // "a<b>c": a comparison, not a tag
  if(code.value.slice(s).startsWith('</' + m[1])) return;
  code.setRangeText('</' + m[1] + '>', s, s, 'start'); paint();
});
code.addEventListener('keydown', e => {
  if(e.key === 'Tab' && !e.defaultPrevented){ e.preventDefault(); code.setRangeText('  ', code.selectionStart, code.selectionEnd, 'end'); paint(); }
  else if(e.key === 'Enter' && (e.ctrlKey || e.metaKey)){ e.preventDefault(); run(); }
  else if(e.key === 'Enter' && !e.shiftKey && !e.altKey && !e.defaultPrevented){
    const s = code.selectionStart, v = code.value, ls = v.lastIndexOf('\n', s - 1) + 1, line = v.slice(ls, s);
    let ind = /^[ \t]*/.exec(line)[0];
    const next = v.slice(s, s + 2);
    const jsx = kindOf(cur) === 'jsx';
    if(jsx && /<(?![\/!])[A-Za-z][^<>]*[^\/]>$/.test(line) && next === '</'){
      e.preventDefault(); code.setRangeText('\n' + ind + '  \n' + ind, s, code.selectionEnd, 'end'); code.selectionStart = code.selectionEnd = s + 1 + ind.length + 2; paint(); return;
    }
    if(/[{(\[]\s*$/.test(line) || (jsx && /<(?![\/!])[A-Za-z][^<>]*[^\/=]>$/.test(line))) ind += '  ';
    e.preventDefault(); code.setRangeText('\n' + ind, s, code.selectionEnd, 'end'); paint();
  }
});

// ---------- tabs ----------
const tabsEl = $('tabs');
function renderTabs(){
  tabsEl.textContent = '';
  proj.order.forEach(n => {
    const b = document.createElement('button');
    b.className = 'tab'; b.setAttribute('role', 'tab'); b.textContent = n; b.title = n;
    b.setAttribute('aria-selected', String(n === cur)); b.dataset.n = n;
    b.onclick = () => { show(n); code.focus(); };
    tabsEl.appendChild(b);
  });
  const a = tabsEl.querySelector('[aria-selected=true]'); if(a && a.scrollIntoView) a.scrollIntoView({block: 'nearest', inline: 'nearest'});
}
function show(n, keep){
  if(cur && !keep && cur in proj.files) proj.files[cur] = code.value;
  cur = n;
  Object.assign(window.EPLANG, CFG.lang[kindOf(n)] || CFG.lang.js);
  code.value = proj.files[n] || ''; code.scrollTop = code.scrollLeft = 0; paint(); renderTabs();
}
function setProject(files, active){
  cur = '';
  proj.files = {}; proj.order = [];
  Object.keys(files).forEach(k => { proj.files[k] = files[k]; proj.order.push(k); });
  show(active && active in proj.files ? active : proj.order[0], true);
}
function goto(file, line, col){
  if(file in proj.files){ show(file); code.focus(); const L = code.value.split('\n'); let p = 0; for(let i = 0; i < Math.min(line - 1, L.length - 1); i++) p += L[i].length + 1; p += Math.min(col ? col - 1 : 0, (L[line - 1] || '').length); code.setSelectionRange(p, p); const lh = parseFloat(getComputedStyle(code).lineHeight) || 20; code.scrollTop = Math.max(0, (line - 4) * lh); syncScroll(); }
}
const validName = n => /^[A-Za-z0-9_\-][A-Za-z0-9_\-.\/]*\.(?:js|json)$/i.test(n) && !/\.\.|\/\/|\/$/.test(n);
function template(n){
  const base = n.split('/').pop().replace(/\.[^.]+$/, ''), k = kindOf(n);
  return CFG.template(n, base, k);
}
function newFile(){
  const n = (prompt('New file name (for example ' + CFG.newDefault + '):', CFG.newDefault) || '').trim();
  if(!n) return;
  if(!validName(n)){ alert('Use letters, digits, - _ . and / in the name, and one of these endings: ' + CFG.exts.map(x => '.' + x).join(' ')); return; }
  if(n in proj.files){ alert(n + ' already exists.'); show(n); return; }
  proj.files[n] = template(n); proj.order.push(n); show(n); code.focus();
}
function renameFile(){
  const o = cur, n = (prompt('Rename ' + o + ' to:', o) || '').trim();
  if(!n || n === o) return;
  if(!validName(n)){ alert('That is not a valid file name.'); return; }
  if(n in proj.files){ alert(n + ' already exists.'); return; }
  proj.files[o] = code.value;
  const i = proj.order.indexOf(o); proj.order[i] = n; proj.files[n] = proj.files[o]; delete proj.files[o];
  cur = n; show(n, true);
  addRow && addRow('sys', [document.createTextNode('Renamed ' + o + ' to ' + n + '. Imports that use the old name are not updated automatically.')], {});
}
function deleteFile(){
  if(proj.order.length < 2){ alert('A project needs at least one file.'); return; }
  if(!confirm('Delete ' + cur + '?')) return;
  const i = proj.order.indexOf(cur); proj.order.splice(i, 1); delete proj.files[cur];
  const n = proj.order[Math.min(i, proj.order.length - 1)]; cur = ''; show(n, true);
}
$('newf').onclick = newFile; $('renf').onclick = renameFile; $('delf').onclick = deleteFile;

// ---------- open / download / zip ----------
function download(name, data, type){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], {type: type || 'text/plain'})); a.download = name.split('/').pop();
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const CRC = (() => { const t = []; for(let n = 0; n < 256; n++){ let c = n; for(let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(b){ let c = 0xFFFFFFFF; for(let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zip(files){   // "stored" (uncompressed) zip
  const enc = new TextEncoder(), parts = [], cd = []; let off = 0;
  const u16 = n => [n & 255, (n >> 8) & 255], u32 = n => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255];
  for(const name in files){
    const nb = enc.encode(name), db = enc.encode(files[name]), crc = crc32(db);
    const head = new Uint8Array([0x50, 0x4b, 3, 4, 20, 0, 0, 8, 0, 0, 0, 0, 0x21, 0, ...u32(crc), ...u32(db.length), ...u32(db.length), ...u16(nb.length), 0, 0]);
    parts.push(head, nb, db);
    cd.push(new Uint8Array([0x50, 0x4b, 1, 2, 20, 0, 20, 0, 0, 8, 0, 0, 0, 0, 0x21, 0, ...u32(crc), ...u32(db.length), ...u32(db.length), ...u16(nb.length), 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, ...u32(off)]), nb);
    off += head.length + nb.length + db.length;
  }
  let cdl = 0; cd.forEach(x => cdl += x.length);
  const n = Object.keys(files).length;
  return new Blob([...parts, ...cd, new Uint8Array([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(n), ...u16(n), ...u32(cdl), ...u32(off), 0, 0])], {type: 'application/zip'});
}
$('dl-c').onclick = () => { proj.files[cur] = code.value; download(cur, proj.files[cur]); };
$('dl-all').onclick = () => { proj.files[cur] = code.value; download(CFG.zipName, zip(proj.files), 'application/zip'); };
$('open').onchange = async e => {
  for(const f of e.target.files){
    const n = f.name;
    if(!validName(n)){ alert('Cannot open ' + n + ': only ' + CFG.exts.map(x => '.' + x).join(' ') + ' files are supported.'); continue; }
    proj.files[cur] = code.value;
    if(!(n in proj.files)) proj.order.push(n);
    proj.files[n] = await f.text(); show(n, true);
  }
  e.target.value = '';
};


// ---------- start-up ----------
for(const e of EX){ const o = document.createElement('option'); o.textContent = e.name; $('ex').appendChild(o); }
$('ex').onchange = () => { const e = EX[$('ex').selectedIndex]; stopServer(); setProject(e.files, e.active); clearConsole(); setRoutes([]); showResponse(null); };
(function(){
  let start = null;
  try {
    const pend = sessionStorage.getItem(CFG.pending);
    if(pend){ sessionStorage.removeItem(CFG.pending); start = JSON.parse(pend); $('ex').selectedIndex = -1; }
    else { const s = sessionStorage.getItem(CFG.key); if(s){ const o = JSON.parse(s); start = {files: o.order ? o.order.reduce((a, k) => (a[k] = o.files[k], a), {}) : o.files, active: o.cur}; } }
  } catch(e){}
  if(!start || !start.files || !Object.keys(start.files).length) start = EX[0];
  setProject(start.files, start.active);
})();

// ---------- bottom pane: Console / Request tabs ----------
function panel(p){
  $('pcon').hidden = p !== 'con'; $('preq').hidden = p !== 'req'; $('conctl').hidden = p !== 'con';
  $('tcon').setAttribute('aria-selected', String(p === 'con')); $('treq').setAttribute('aria-selected', String(p === 'req'));
}
$('tcon').onclick = () => panel('con'); $('treq').onclick = () => panel('req');

// ---------- compile ----------
function pickEntry(){ for(const n of ['index.js', 'server.js', 'app.js', 'main.js', 'src/index.js', 'src/server.js', 'src/app.js']) if(n in proj.files) return n; return proj.order.find(n => /\.m?js$/.test(n)); }
function reportError(e, file, src){
  const line = e.line || 1, col = e.column || 1;
  addRow('error', [document.createTextNode((e.name || 'Error') + ': ' + e.message)], {text: e.message, src: file + ':' + line + ':' + col});
  if(src) addRow('error', [(() => { const p = el('div'); p.style.whiteSpace = 'pre'; p.textContent = TX.frame(src, line, col); return p; })()], {text: ''});
  goto(file, line, col);
}
function compileAll(){
  proj.files[cur] = code.value;
  const res = {code: {}, json: {}, raw: {}};
  for(const n of proj.order){
    const src = proj.files[n], k = kindOf(n);
    res.raw[n] = src;
    if(k === 'json'){ try { JSON.parse(src); res.json[n] = src; } catch(e){ const m = /position (\d+)/.exec(e.message); let line = 1; if(m) line = src.slice(0, +m[1]).split('\n').length; reportError({name: 'SyntaxError', message: 'Invalid JSON: ' + e.message, line: line, column: 1}, n, src); return null; } }
    else {
      try { res.code[n] = TX.transform(src, {file: n, jsx: false}).code; }
      catch(e){ if(e.isTX){ reportError(e, n, src); return null; } throw e; }
    }
  }
  return res;
}

// ---------- worker ----------
function stopServer(quiet){
  if(worker){ worker.terminate(); worker = null; }
  for(const k in pending) delete pending[k];
  alive = false; started = false; ports = []; setCmdState(); updateStatus();
}
function updateStatus(){
  const s = $('sstat');
  if(!alive) s.textContent = 'Server: not running. Press Run.';
  else if(!ports.length) s.textContent = started ? 'Server: running, but nothing is listening yet (call app.listen(port)).' : 'Server: starting...';
  else s.textContent = 'Server: listening on ' + ports.map(p => 'http://localhost:' + p).join(', ');
}
function setRoutes(list){
  routes = list; const box = $('rroutes'); box.textContent = '';
  if(!list.length) return;
  box.append(el('span', '', 'Routes (click to use): '));
  const seen = {};
  list.forEach(r => {
    const k = r.method + ' ' + r.path; if(seen[k]) return; seen[k] = 1;
    const b = el('button', 'small', k); b.title = 'Fill in the request';
    b.onclick = () => { $('rm').value = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'].includes(r.method) ? r.method : 'GET'; $('ru').value = r.path.replace(/:[A-Za-z_]\w*\??/g, '1').replace(/\*/g, 'x'); if(r.method !== 'GET' && r.method !== 'HEAD' && r.method !== 'DELETE') $('rh').open = true; $('rb').focus(); };
    box.append(b);
  });
}
function onWorker(d){
  if(!d || !d.web) return;
  switch(d.k){
    case 'listening': if(!ports.includes(d.port)) ports.push(d.port); updateStatus(); return;
    case 'closed': ports = ports.filter(p => p !== d.port); updateStatus(); return;
    case 'routes': setRoutes(d.routes || []); return;
    case 'started': started = true; updateStatus(); return;
    case 'startfail': stopServer(); addRow('sys', [document.createTextNode('--- the server failed to start ---')], {}); return;
    case 'exit': alive = false; ports = []; setCmdState(); updateStatus(); return;
    case 'reqlog': addRow('sys', [document.createTextNode('\u2192 ' + d.method + ' ' + d.url + '   ' + d.status + ' ' + (STATUS_TEXT[d.status] || '') + '  ' + d.ms + ' ms')], {}); return;
    case 'res': { const cb = pending[d.id]; if(cb){ delete pending[d.id]; cb(d); } return; }
  }
  handleMsg(d);
}
const STATUS_TEXT = {200: 'OK', 201: 'Created', 204: 'No Content', 301: 'Moved Permanently', 302: 'Found', 304: 'Not Modified', 400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found', 409: 'Conflict', 422: 'Unprocessable Entity', 500: 'Internal Server Error', 504: 'Gateway Timeout'};
function run(){
  if(!$('keep').checked) clearConsole();
  const c = compileAll(); if(!c) return;
  const entry = pickEntry();
  if(!entry){ addRow('error', [document.createTextNode('No entry file. Add index.js (or server.js) that creates an app and calls app.listen().')], {}); return; }
  stopServer(); setRoutes([]);
  addRow('sys', [document.createTextNode('--- run at ' + new Date().toLocaleTimeString() + ' (entry: ' + entry + ') ---')], {});
  let url;
  try {
    const src = window.EXPRESS_BOOT + '\n(' + window.EXPRESS_RT.toString() + ')();';
    url = URL.createObjectURL(new Blob([src], {type: 'text/javascript'}));
    worker = new Worker(url);
  } catch(e){ addRow('error', [document.createTextNode('Could not start a Web Worker: ' + e.message)], {}); return; }
  worker.onmessage = e => onWorker(e.data);
  worker.onerror = e => { e.preventDefault(); addRow('error', [document.createTextNode(e.message || 'Worker error')], {}); };
  alive = true; setCmdState(); updateStatus();
  worker.postMessage({web: 1, init: {code: c.code, json: c.json, raw: c.raw, entry: entry}});
}
$('run').onclick = run;
$('stop').onclick = () => { if(alive) addRow('sys', [document.createTextNode('--- server stopped ---')], {}); stopServer(); };
$('clear').onclick = clearConsole;

// ---------- request panel ----------
function showResponse(r){
  const st = $('rstat'), hd = $('rhdrs'), bd = $('rbody');
  if(!r){ st.textContent = 'No response yet. Press Send.'; hd.textContent = ''; bd.textContent = ''; bd.hidden = true; $('rhd').hidden = true; return; }
  bd.hidden = false;
  if(r.error){ st.innerHTML = ''; st.append(el('b', 's5', 'Request failed'), document.createTextNode(': ' + r.error)); hd.textContent = ''; bd.textContent = ''; bd.hidden = true; $('rhd').hidden = true; return; }
  st.innerHTML = '';
  st.append(el('b', 's' + String(r.status)[0], r.status + ' ' + (r.statusText || STATUS_TEXT[r.status] || '')), document.createTextNode('   ' + Math.round(r.ms * 10) / 10 + ' ms   ' + new TextEncoder().encode(r.body).length + ' bytes'));
  $('rhd').hidden = false; $('rhd').querySelector('summary').textContent = 'Response headers (' + r.headers.length + ')';
  hd.textContent = r.headers.map(h => h[0] + ': ' + h[1]).join('\n');
  let body = r.body; const ct = (r.headers.find(h => h[0].toLowerCase() === 'content-type') || [, ''])[1];
  if(/json/i.test(ct)){ try { body = JSON.stringify(JSON.parse(body), null, 2); } catch(e){} }
  bd.textContent = body === '' ? '(empty body)' : body;
}
function send(){
  if(!alive){ panel('con'); addRow('sys', [document.createTextNode(NOT_RUNNING)], {}); return; }
  const method = $('rm').value; let url = $('ru').value.trim() || '/';
  const headers = $('rhd2').value.split('\n').map(l => l.trim()).filter(Boolean).map(l => { const i = l.indexOf(':'); return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : null; }).filter(Boolean);
  let body = method === 'GET' || method === 'HEAD' ? undefined : $('rb').value;
  if(body === '') body = undefined;
  if(body !== undefined && !headers.some(h => h[0].toLowerCase() === 'content-type')) headers.push(['Content-Type', /^\s*[\[{]/.test(body) ? 'application/json' : 'text/plain']);
  if(!/^https?:\/\//i.test(url) && url[0] !== '/') url = '/' + url;
  const id = ++reqId; $('rs').disabled = true; $('rstat').textContent = 'Sending...';
  pending[id] = r => { $('rs').disabled = false; showResponse(r); };
  worker.postMessage({web: 1, req: {id: id, method: method, url: url, headers: headers, body: body}});
}
$('rs').onclick = send;
$('ru').addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); send(); } });
showResponse(null); updateStatus(); panel('con'); setCmdState();
document.addEventListener('keydown', e => { if(e.key === 'Enter' && e.ctrlKey && !alive) run(); });
