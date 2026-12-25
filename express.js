window.EXPRESS_BOOT = "(function(){\nvar grp=0,counts={},timers={};\nfunction nm(o){try{var c=o.constructor;return c&&c.name||'Object'}catch(e){return 'Object'}}\nfunction ser(v,d,seen){\nvar t=typeof v;\nif(v===null)return{t:'null'};\nif(t==='undefined')return{t:'undef'};\nif(t==='string')return{t:'str',v:v.length>3000?v.slice(0,3000)+'\\u2026':v};\nif(t==='number')return{t:'num',v:String(v)};\nif(t==='bigint')return{t:'num',v:String(v)+'n'};\nif(t==='boolean')return{t:'bool',v:String(v)};\nif(t==='symbol')return{t:'sym',v:String(v)};\nif(t==='function')return{t:'fn',v:v.name||'anonymous',src:String(v).slice(0,200)};\nif(seen.indexOf(v)>=0)return{t:'circ'};\nif(v instanceof Error)return{t:'err',v:String(v.stack||v).split('\\n').filter(function(l){return l.indexOf('blob:')<0}).join('\\n')};\nif(typeof Node!=='undefined'&&v instanceof Node){var s=v.nodeName.toLowerCase();if(v.nodeType===1){s+=(v.id?'#'+v.id:'')+(typeof v.className==='string'&&v.className?'.'+v.className.trim().split(/\\s+/).join('.'):'')}return{t:'el',v:s}}\nif(v instanceof Date)return{t:'date',v:isNaN(v)?'Invalid Date':v.toISOString()};\nif(v instanceof RegExp)return{t:'re',v:String(v)};\nif(d>=4)return{t:'obj',cls:nm(v),props:[],more:true};\nseen=seen.concat([v]);\nvar r;\nif(Array.isArray(v)||(typeof v==='object'&&typeof v.length==='number'&&typeof v.item==='function')||ArrayBuffer.isView(v)){\nvar a=Array.prototype.slice.call(v,0,100);\nreturn{t:'arr',n:v.length,cls:nm(v),items:a.map(function(x){return ser(x,d+1,seen)})};\n}\nif(v instanceof Map){var ps=[];var i=0;v.forEach(function(val,k){if(i++<100)ps.push([ser(k,d+1,seen),ser(val,d+1,seen)])});return{t:'map',n:v.size,items:ps}}\nif(v instanceof Set){var it=[];var j=0;v.forEach(function(x){if(j++<100)it.push(ser(x,d+1,seen))});return{t:'arr',n:v.size,cls:'Set',items:it}}\nif(v instanceof Promise)return{t:'obj',cls:'Promise',props:[],more:false};\nvar keys=[];try{keys=Object.keys(v)}catch(e){}\nvar props=keys.slice(0,100).map(function(k){var x;try{x=v[k]}catch(e){x='[Getter error]'}return[k,ser(x,d+1,seen)]});\nreturn{t:'obj',cls:nm(v),props:props,more:keys.length>100};\n}\nfunction post(o){try{if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope)self.postMessage(o);else parent.postMessage(o,'*')}catch(e){}}\nfunction send(k,args,extra){\nvar o={web:1,k:k,a:[],g:grp,ts:Date.now()};\ntry{o.a=Array.prototype.map.call(args,function(x){return ser(x,0,[])})}catch(e){o.a=[{t:'str',v:'[unserializable]'}]}\nif(extra)for(var z in extra)o[z]=extra[z];\npost(o);\n}\nvar map={log:'log',info:'info',warn:'warn',error:'error',debug:'log',dir:'log'};\nObject.keys(map).forEach(function(k){var orig=console[k];console[k]=function(){send(map[k],arguments);try{orig&&orig.apply(console,arguments)}catch(e){}}});\nconsole.table=function(d){send('table',[d])};\nconsole.clear=function(){send('clear',[])};\nconsole.group=console.groupCollapsed=function(){send('group',arguments.length?arguments:['group']);grp++};\nconsole.groupEnd=function(){grp=Math.max(0,grp-1)};\nconsole.assert=function(c){if(!c){var r=Array.prototype.slice.call(arguments,1);send('error',['Assertion failed:'].concat(r.length?r:[]))}};\nconsole.count=function(l){l=l===undefined?'default':String(l);counts[l]=(counts[l]||0)+1;send('log',[l+': '+counts[l]])};\nconsole.countReset=function(l){counts[l===undefined?'default':String(l)]=0};\nconsole.time=function(l){timers[l===undefined?'default':String(l)]=performance.now()};\nconsole.timeEnd=console.timeLog=function(l){l=l===undefined?'default':String(l);if(timers[l]!==undefined)send('log',[l+': '+(performance.now()-timers[l]).toFixed(2)+' ms'])};\nconsole.trace=function(){send('log',['console.trace\\n'+String(new Error().stack).split('\\n').slice(2).join('\\n')])};\nself.addEventListener('error',function(e){\nvar t=e.target;\nif(t&&t!==window&&t.tagName){send('error',['Failed to load <'+t.tagName.toLowerCase()+'> '+(t.src||t.href||'')]);return}\nsend('error',[e.error||e.message],{line:e.lineno,col:e.colno,file:e.filename});\n},true);\nself.addEventListener('unhandledrejection',function(e){var r=e.reason;send('error',[r instanceof Error?r:'Uncaught (in promise) '+r])});\nif(typeof document!=='undefined')document.addEventListener('keydown',function(e){if(e.key==='Escape')post({web:1,k:'close'})});\nfunction done(id,k,v){post({web:1,k:k,id:id,a:[ser(v,0,[])]})}\nself.addEventListener('message',function(e){\nvar d=e.data;if(!d||!d.web||d.eval==null)return;\nvar r;\ntry{\nif(/\\bawait\\b/.test(d.eval))r=(0,eval)('(async()=>{return ('+d.eval+'\\n)})()');else try{r=(0,eval)('('+d.eval+'\\n)')}catch(x){if(x instanceof SyntaxError)r=(0,eval)(d.eval);else throw x}\nif(r&&typeof r.then==='function'){done(d.id,'result',r);r.then(function(v){done(d.id,'result',v)},function(x){done(d.id,'resulterr',x)})}\nelse done(d.id,'result',r);\n}catch(x){done(d.id,'resulterr',x)}\n});\n})();\n";
window.EXPRESS_RT = function(){
'use strict';
var G = self; G.global = G;
var post = function(o){ o.web = 1; self.postMessage(o); };
var STATUS = {100:'Continue',101:'Switching Protocols',200:'OK',201:'Created',202:'Accepted',203:'Non-Authoritative Information',204:'No Content',205:'Reset Content',206:'Partial Content',300:'Multiple Choices',301:'Moved Permanently',302:'Found',303:'See Other',304:'Not Modified',307:'Temporary Redirect',308:'Permanent Redirect',400:'Bad Request',401:'Unauthorized',402:'Payment Required',403:'Forbidden',404:'Not Found',405:'Method Not Allowed',406:'Not Acceptable',408:'Request Timeout',409:'Conflict',410:'Gone',411:'Length Required',412:'Precondition Failed',413:'Payload Too Large',414:'URI Too Long',415:'Unsupported Media Type',416:'Range Not Satisfiable',418:"I'm a Teapot",422:'Unprocessable Entity',429:'Too Many Requests',500:'Internal Server Error',501:'Not Implemented',502:'Bad Gateway',503:'Service Unavailable',504:'Gateway Timeout'};
var MIME = {html:'text/html',htm:'text/html',txt:'text/plain',text:'text/plain',css:'text/css',js:'application/javascript',mjs:'application/javascript',json:'application/json',xml:'application/xml',csv:'text/csv',md:'text/markdown',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',ico:'image/x-icon',pdf:'application/pdf',urlencoded:'application/x-www-form-urlencoded'};
function mimeOf(t){ if(!t) return 'application/octet-stream'; if(t.indexOf('/') >= 0) return t; return MIME[t.replace(/^\./, '').toLowerCase()] || 'application/octet-stream'; }
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function byteLen(s){ return new TextEncoder().encode(s).length; }
function clean(s){ return String(s).split('\n').filter(function(l){ return l.indexOf('blob:') < 0; }).join('\n'); }
function mkErr(msg, props){ var e = new Error(msg); if(props) for(var k in props) e[k] = props[k]; return e; }

// ---------------- events / process / path / util ----------------
function EventEmitter(){ this._ev = {}; }
var EP = EventEmitter.prototype;
EP.on = EP.addListener = function(n, f){ (this._ev || (this._ev = {}))[n] = (this._ev[n] || []).concat([f]); return this; };
EP.prependListener = function(n, f){ (this._ev || (this._ev = {}))[n] = [f].concat(this._ev[n] || []); return this; };
EP.once = function(n, f){ var s = this; function w(){ s.off(n, w); return f.apply(s, arguments); } w.listener = f; return this.on(n, w); };
EP.off = EP.removeListener = function(n, f){ var l = (this._ev || {})[n]; if(l) this._ev[n] = l.filter(function(x){ return x !== f && x.listener !== f; }); return this; };
EP.removeAllListeners = function(n){ if(this._ev){ if(n) delete this._ev[n]; else this._ev = {}; } return this; };
EP.emit = function(n){ var a = Array.prototype.slice.call(arguments, 1), l = (this._ev || {})[n]; if(!l || !l.length){ if(n === 'error') throw a[0] instanceof Error ? a[0] : new Error('Unhandled error: ' + a[0]); return false; } l.slice().forEach(function(f){ f.apply(this, a); }, this); return true; };
EP.listenerCount = function(n){ return ((this._ev || {})[n] || []).length; };
EP.listeners = function(n){ return ((this._ev || {})[n] || []).slice(); };
EP.setMaxListeners = function(){ return this; };
EventEmitter.EventEmitter = EventEmitter;
function mixEE(o){ o._ev = {}; for(var k in EP) o[k] = EP[k]; return o; }

var path = (function(){
  function norm(p){ var abs = p[0] === '/', parts = [], seg = p.split('/'); for(var i = 0; i < seg.length; i++){ var s = seg[i]; if(!s || s === '.') continue; if(s === '..'){ if(parts.length && parts[parts.length - 1] !== '..') parts.pop(); else if(!abs) parts.push('..'); } else parts.push(s); } var r = (abs ? '/' : '') + parts.join('/'); if(p.length && p[p.length - 1] === '/' && r && r !== '/') r += '/'; return r || (abs ? '/' : '.'); }
  var P = {sep: '/', delimiter: ':', normalize: norm,
    join: function(){ var a = Array.prototype.filter.call(arguments, Boolean); return a.length ? norm(a.join('/')) : '.'; },
    resolve: function(){ var r = ''; for(var i = arguments.length - 1; i >= 0 && r[0] !== '/'; i--){ if(arguments[i]) r = arguments[i] + (r ? '/' + r : ''); } if(r[0] !== '/') r = '/' + r; r = norm(r); return r.length > 1 && r[r.length - 1] === '/' ? r.slice(0, -1) : r; },
    isAbsolute: function(p){ return p[0] === '/'; },
    dirname: function(p){ var i = p.replace(/\/+$/, '').lastIndexOf('/'); return i < 0 ? '.' : i === 0 ? '/' : p.slice(0, i); },
    basename: function(p, ext){ var b = p.replace(/\/+$/, '').split('/').pop(); return ext && b.slice(-ext.length) === ext ? b.slice(0, -ext.length) : b; },
    extname: function(p){ var b = P.basename(p), i = b.lastIndexOf('.'); return i <= 0 ? '' : b.slice(i); },
    relative: function(a, b){ a = P.resolve(a).split('/').filter(Boolean); b = P.resolve(b).split('/').filter(Boolean); while(a.length && b.length && a[0] === b[0]){ a.shift(); b.shift(); } return a.map(function(){ return '..'; }).concat(b).join('/'); },
    parse: function(p){ var base = P.basename(p), ext = P.extname(p); return {root: p[0] === '/' ? '/' : '', dir: P.dirname(p), base: base, ext: ext, name: ext ? base.slice(0, -ext.length) : base}; },
    format: function(o){ return (o.dir ? o.dir + '/' : '') + (o.base || (o.name || '') + (o.ext || '')); }};
  P.posix = P; return P;
})();

var process = mixEE({env: {NODE_ENV: 'development'}, argv: ['node', 'index.js'], platform: 'browser', pid: 1, version: 'v22.0.0 (browser)', versions: {node: '22.0.0'}, exitCode: undefined,
  cwd: function(){ return '/'; }, uptime: function(){ return performance.now() / 1000; },
  hrtime: Object.assign(function(p){ var t = performance.now(), s = Math.floor(t / 1000), n = Math.floor((t % 1000) * 1e6); return p ? [s - p[0], n - p[1]] : [s, n]; }, {bigint: function(){ return BigInt(Math.floor(performance.now() * 1e6)); }}),
  nextTick: function(f){ var a = Array.prototype.slice.call(arguments, 1); queueMicrotask(function(){ f.apply(null, a); }); },
  memoryUsage: function(){ return {rss: 0, heapTotal: 0, heapUsed: 0, external: 0}; },
  stdout: {write: function(s){ console.log(String(s).replace(/\n$/, '')); return true; }, isTTY: false}, stderr: {write: function(s){ console.error(String(s).replace(/\n$/, '')); return true; }},
  exit: function(code){ console.warn('process.exit(' + (code === undefined ? 0 : code) + ') called: the server was stopped.'); post({k: 'exit'}); self.close(); throw mkErr('process.exit'); },
  cwd2: 0});
G.process = process;
G.setImmediate = function(f){ var a = Array.prototype.slice.call(arguments, 1); return setTimeout(function(){ f.apply(null, a); }, 0); };
G.clearImmediate = clearTimeout;

var util = {
  format: function(){ var a = Array.prototype.slice.call(arguments); if(typeof a[0] !== 'string') return a.map(function(x){ return util.inspect(x); }).join(' '); var f = a.shift().replace(/%([sdifjoO%])/g, function(m, c){ if(c === '%') return '%'; if(!a.length) return m; var x = a.shift(); return c === 's' ? String(x) : c === 'd' || c === 'i' ? String(Number(x)) : c === 'f' ? String(parseFloat(x)) : c === 'j' ? JSON.stringify(x) : util.inspect(x); }); return [f].concat(a.map(function(x){ return typeof x === 'string' ? x : util.inspect(x); })).join(' '); },
  inspect: function(x){ if(typeof x === 'string') return "'" + x + "'"; if(x instanceof Error) return x.stack || String(x); try { return JSON.stringify(x, function(k, v){ return typeof v === 'function' ? '[Function]' : typeof v === 'bigint' ? v + 'n' : v; }, 2) || String(x); } catch(e){ return String(x); } },
  promisify: function(fn){ return function(){ var a = Array.prototype.slice.call(arguments); return new Promise(function(res, rej){ a.push(function(err, v){ err ? rej(err) : res(v); }); fn.apply(null, a); }); }; },
  isDeepStrictEqual: function a(x, y){ return JSON.stringify(x) === JSON.stringify(y); },
  inherits: function(c, s){ Object.setPrototypeOf(c.prototype, s.prototype); },
  types: {isPromise: function(x){ return x && typeof x.then === 'function'; }}
};

// ---------------- virtual file system ----------------
var FILES = {}; // name -> source text (project files)
function vpath(p){ return path.resolve('/', String(p)).replace(/^\//, ''); }
function enoent(p, op){ return mkErr("ENOENT: no such file or directory, " + (op || 'open') + " '" + p + "'", {code: 'ENOENT', errno: -2, syscall: op || 'open', path: p}); }
var fs = {
  existsSync: function(p){ var v = vpath(p); return v in FILES || Object.keys(FILES).some(function(k){ return k.indexOf(v + '/') === 0; }); },
  readFileSync: function(p){ var v = vpath(p); if(!(v in FILES)) throw enoent(p); return FILES[v]; },
  writeFileSync: function(p, d){ FILES[vpath(p)] = String(d); },
  appendFileSync: function(p, d){ var v = vpath(p); FILES[v] = (FILES[v] || '') + d; },
  unlinkSync: function(p){ var v = vpath(p); if(!(v in FILES)) throw enoent(p, 'unlink'); delete FILES[v]; },
  mkdirSync: function(){}, 
  readdirSync: function(p){ var v = vpath(p), pre = v ? v + '/' : '', seen = {}; Object.keys(FILES).forEach(function(k){ if(k.indexOf(pre) === 0) seen[k.slice(pre.length).split('/')[0]] = 1; }); var r = Object.keys(seen); if(!r.length && v) throw enoent(p, 'scandir'); return r; },
  statSync: function(p){ if(!fs.existsSync(p)) throw enoent(p, 'stat'); var f = vpath(p) in FILES; return {isFile: function(){ return f; }, isDirectory: function(){ return !f; }, size: f ? byteLen(FILES[vpath(p)]) : 0}; }
};
['readFile', 'writeFile', 'appendFile', 'unlink', 'readdir', 'stat'].forEach(function(n){
  fs[n] = function(){ var a = Array.prototype.slice.call(arguments), cb = a.pop(); var r, e = null; try { r = fs[n + 'Sync'].apply(null, a); } catch(x){ e = x; } setTimeout(function(){ cb(e, r); }, 0); };
});
fs.promises = {}; ['readFile', 'writeFile', 'appendFile', 'unlink', 'readdir', 'stat'].forEach(function(n){ fs.promises[n] = function(){ var a = arguments; return new Promise(function(res, rej){ try { res(fs[n + 'Sync'].apply(null, a)); } catch(e){ rej(e); } }); }; });

// ---------------- express core ----------------
function pathname(u){ var i = u.search(/[?#]/); return i < 0 ? u : u.slice(0, i); }
function compile(p, end){
  var keys = [], re = '', i = 0, s = String(p);
  if(s === '/' && !end) return {re: /^/, keys: keys, all: true};
  while(i < s.length){
    var ch = s[i];
    if(ch === ':' && /[A-Za-z_]/.test(s[i + 1] || '')){
      var j = i + 1; while(j < s.length && /\w/.test(s[j])) j++;
      var name = s.slice(i + 1, j), pat = '[^/]+?';
      if(s[j] === '('){ var d = 1, k = j + 1; while(k < s.length && d){ if(s[k] === '(') d++; else if(s[k] === ')') d--; k++; } pat = s.slice(j + 1, k - 1); j = k; }
      var opt = s[j] === '?'; if(opt) j++;
      keys.push(name);
      if(opt){ if(re.slice(-2) === '\\/'){ re = re.slice(0, -2) + '(?:\\/(' + pat + '))?'; } else re += '(' + pat + ')?'; } else re += '(' + pat + ')';
      i = j; continue;
    }
    if(ch === '*'){ keys.push(String(keys.length)); re += '(.*)'; i++; continue; }
    if(ch === '/'){ re += '\\/'; i++; continue; }
    re += ch.replace(/[.+^${}|[\]\\()?]/g, '\\$&'); i++;
  }
  return {re: new RegExp('^' + re + (end ? '\\/?$' : '(?=\\/|$)'), 'i'), keys: keys};
}
function Layer(p, end, fn){
  this.handle = fn; this.end = end; this.path = p; this.route = null; this.method = null;
  var list = Array.isArray(p) ? p : [p];
  this.m = list.map(function(x){ return x instanceof RegExp ? {re: x, keys: [], rx: true} : compile(x, end); });
  this.pathString = list.map(function(x){ return x instanceof RegExp ? String(x) : x; }).join('|');
}
Layer.prototype.match = function(pn){
  for(var i = 0; i < this.m.length; i++){
    var c = this.m[i];
    if(c.all) return {params: {}, matched: ''};
    var r = c.re.exec(pn); if(!r) continue;
    var params = {};
    for(var k = 1; k < r.length; k++){ var key = c.keys[k - 1] !== undefined ? c.keys[k - 1] : String(k - 1); if(r[k] !== undefined){ try { params[key] = decodeURIComponent(r[k]); } catch(e){ throw mkErr("Failed to decode param '" + r[k] + "'", {status: 400}); } } }
    return {params: params, matched: this.end ? pn : r[0]};
  }
  return null;
};
function Route(p){ this.path = p; this.stack = []; this.methods = {}; }
Route.prototype.handles = function(m){ m = m.toLowerCase(); return !!(this.methods._all || this.methods[m] || (m === 'head' && this.methods.get)); };
Route.prototype.dispatch = function(req, res, done){
  var self = this, idx = 0, stack = this.stack, m = req.method.toLowerCase();
  if(m === 'head' && !this.methods.head) m = 'get';
  next();
  function next(err){
    if(err && err !== 'route') return done(err);
    if(err === 'route') return done();
    var l = stack[idx++]; if(!l) return done();
    if(l.method && l.method !== m) return next();
    callHandler(l.handle, null, req, res, next);
  }
};
function callHandler(fn, err, req, res, next){
  try {
    var r;
    if(err){ if(fn.length !== 4) return next(err); r = fn(err, req, res, next); }
    else { if(fn.length === 4) return next(); r = fn(req, res, next); }
    if(r && typeof r.then === 'function') r.then(null, function(e){ next(e || mkErr('Promise rejected with a falsy value')); });
  } catch(e){ next(e); }
}
function flat(a){ return Array.prototype.concat.apply([], a.map(function(x){ return Array.isArray(x) ? flat(x) : [x]; })); }
function Router(opts){
  function router(req, res, next){ router.handle(req, res, next); }
  Object.setPrototypeOf(router, Router.proto);
  router.stack = []; router.params = {}; router._opts = opts || {};
  return router;
}
Router.proto = Object.create(Function.prototype);
var RP = Router.proto;
RP.param = function(name, fn){ (this.params[name] = this.params[name] || []).push(fn); return this; };
RP.use = function(){
  var a = flat(Array.prototype.slice.call(arguments)), p = '/';
  if(typeof a[0] !== 'function' && a.length > 1 || (a[0] instanceof RegExp) || typeof a[0] === 'string'){ p = a.shift(); }
  if(!a.length) throw new TypeError('Router.use() requires a middleware function');
  var self = this;
  a.forEach(function(fn){
    if(typeof fn !== 'function') throw new TypeError('Router.use() requires a middleware function but got a ' + (fn === null ? 'null' : typeof fn));
    self.stack.push(new Layer(p, false, fn));
  });
  return this;
};
RP.route = function(p){ var r = new Route(p), l = new Layer(p, true, function(q, s, n){ r.dispatch(q, s, n); }); l.route = r; this.stack.push(l); return r; };
var METHODS = ['get', 'post', 'put', 'patch', 'delete', 'head', 'options'];
METHODS.concat(['all']).forEach(function(m){
  Route.prototype[m] = function(){
    var hs = flat(Array.prototype.slice.call(arguments)), self = this;
    hs.forEach(function(h){ if(typeof h !== 'function') throw new TypeError('Route.' + m + '() requires a callback function but got a ' + (h === null ? 'null' : typeof h)); var l = new Layer('/', false, h); l.method = m === 'all' ? null : m; self.methods[m === 'all' ? '_all' : m] = true; self.stack.push(l); });
    return this;
  };
  RP[m] = function(p){
    var hs = Array.prototype.slice.call(arguments, 1);
    if(!hs.length) throw new TypeError('Route.' + m + '() requires a callback function but got a undefined');
    var r = this.route(p); r[m].apply(r, hs); return this;
  };
});
RP.handle = function(req, res, out){
  var stack = this.stack, idx = 0, self = this, origUrl = req.url, origBase = req.baseUrl || '', parentParams = req.params || {}, allow = {};
  next();
  function done(err){ req.url = origUrl; req.baseUrl = origBase; req.params = parentParams; out(err); }
  function next(err){
    req.url = origUrl; req.baseUrl = origBase;
    if(err === 'router') return done();
    var layer, m, pn = pathname(origUrl);
    if(err === 'route') err = undefined;
    while(idx < stack.length){
      layer = stack[idx++];
      try { m = layer.match(pn); } catch(e){ return next(e); }
      if(!m) continue;
      if(layer.route){
        if(err) continue;
        if(!layer.route.handles(req.method)){ Object.keys(layer.route.methods).forEach(function(k){ allow[k.toUpperCase()] = 1; }); continue; }
      } else if(layer.handle.length === 4 ? !err : err) continue;
      req.params = Object.assign({}, parentParams, m.params);
      var go = function(){
        if(layer.route){ req.route = layer.route; return layer.route.dispatch(req, res, next); }
        if(!layer.end){ req.baseUrl = origBase + m.matched; var rest = origUrl.slice(m.matched.length); req.url = (rest[0] === '/' || rest[0] === '?' || rest === '' ? '' : '/') + rest; if(req.url[0] !== '/') req.url = '/' + req.url; }
        callHandler(layer.handle, err, req, res, next);
      };
      var pk = (layer.m[0] && layer.m[0].keys) || [], pending = pk.filter(function(k){ return self.params[k] && m.params[k] !== undefined; });
      if(!pending.length || err) return go();
      var pi = 0, cbs = [];
      pending.forEach(function(k){ self.params[k].forEach(function(f){ cbs.push([f, k]); }); });
      (function runp(e){ if(e) return next(e); var c = cbs[pi++]; if(!c) return go(); try { var r = c[0](req, res, runp, m.params[c[1]], c[1]); if(r && r.then) r.then(null, runp); } catch(x){ runp(x); } })();
      return;
    }
    if(!err && req.method === 'OPTIONS' && Object.keys(allow).length){ var al = Object.keys(allow); if(allow.GET && !allow.HEAD) al.splice(1, 0, 'HEAD'); res.set('Allow', al.join(',')).send(al.join(',')); return; }
    done(err);
  }
};

// request / response objects
var reqProto = mixEE({});
Object.assign(reqProto, {
  get: function(n){ n = String(n).toLowerCase(); if(n === 'referrer') n = 'referer'; return this.headers[n]; },
  is: function(t){ var ct = (this.headers['content-type'] || '').split(';')[0].trim(); if(!ct) return null; t = mimeOf(t); if(t.indexOf('*') >= 0){ return new RegExp('^' + t.replace('*', '.*') + '$').test(ct) ? ct : false; } return ct === t ? t : false; },
  accepts: function(){ var types = flat(Array.prototype.slice.call(arguments)), acc = this.headers.accept || '*/*'; for(var i = 0; i < types.length; i++){ var t = mimeOf(types[i]); if(acc.indexOf('*/*') >= 0 || acc.indexOf(t) >= 0 || acc.indexOf(t.split('/')[0] + '/*') >= 0) return types[i]; } return false; },
  param: function(n){ return (this.params && this.params[n]) !== undefined ? this.params[n] : this.body && this.body[n] !== undefined ? this.body[n] : this.query[n]; },
  setEncoding: function(){}, resume: function(){}, pipe: function(){}
});
reqProto.header = reqProto.get;
Object.defineProperty(reqProto, 'path', {get: function(){ return pathname(this.url); }});
Object.defineProperty(reqProto, 'xhr', {get: function(){ return (this.headers['x-requested-with'] || '').toLowerCase() === 'xmlhttprequest'; }});
Object.defineProperty(reqProto, 'hostname', {get: function(){ return (this.headers.host || 'localhost').replace(/:\d+$/, ''); }});
Object.defineProperty(reqProto, 'host', {get: function(){ return this.headers.host || 'localhost'; }});
function parseQuery(qs){
  var o = {}; new URLSearchParams(qs).forEach(function(v, k){ var m = /^([^\[]+)\[([^\]]*)\]$/.exec(k); if(m){ var b = o[m[1]]; if(typeof b !== 'object' || b === null || Array.isArray(b)) b = o[m[1]] = {}; if(m[2] === '') (b._ = b._ || []).push(v); else b[m[2]] = v; return; } if(k in o) o[k] = [].concat(o[k], v); else o[k] = v; });
  return o;
}
function makeReq(spec, srv){
  var u = new URL(spec.url, 'http://localhost'), r = Object.create(reqProto);
  mixEE(r);
  var h = {}; (spec.headers || []).forEach(function(p){ h[String(p[0]).toLowerCase()] = String(p[1]); });
  if(!h.host) h.host = 'localhost:' + srv.port;
  r.method = String(spec.method || 'GET').toUpperCase(); r.url = u.pathname + u.search; r.originalUrl = r.url; r.baseUrl = ''; r.params = {}; r.headers = h; r.rawHeaders = [];
  r.query = parseQuery(u.search.slice(1)); r.body = undefined; r._raw = spec.body === undefined || spec.body === null ? '' : String(spec.body);
  r.protocol = 'http'; r.secure = false; r.ip = '::ffff:127.0.0.1'; r.ips = []; r.httpVersion = '1.1'; r.socket = r.connection = {remoteAddress: '::ffff:127.0.0.1', encrypted: false};
  if(r._raw && !h['content-length']) h['content-length'] = String(byteLen(r._raw));
  return r;
}
var resProto = mixEE({});
function cap(n){ return String(n).replace(/(^|-)([a-z])/g, function(m, a, b){ return a + b.toUpperCase(); }); }
Object.assign(resProto, {
  status: function(n){ n = Number(n); if(!(n >= 100 && n <= 999) || n !== Math.floor(n)) throw new RangeError('Invalid status code: ' + n + '. Status code must be an integer between 100 and 999.'); this.statusCode = n; return this; },
  sendStatus: function(n){ this.status(n); this.type('txt'); return this._finish(STATUS[n] || String(n)); },
  setHeader: function(n, v){ if(this.headersSent) throw mkErr('Cannot set headers after they are sent to the client', {code: 'ERR_HTTP_HEADERS_SENT'}); this._h[String(n).toLowerCase()] = {name: n, value: Array.isArray(v) ? v.map(String) : String(v)}; return this; },
  getHeader: function(n){ var x = this._h[String(n).toLowerCase()]; return x && x.value; },
  getHeaders: function(){ var o = {}; for(var k in this._h) o[k] = this._h[k].value; return o; },
  getHeaderNames: function(){ return Object.keys(this._h); },
  hasHeader: function(n){ return String(n).toLowerCase() in this._h; },
  removeHeader: function(n){ delete this._h[String(n).toLowerCase()]; },
  set: function(n, v){ if(typeof n === 'object'){ for(var k in n) this.set(k, n[k]); return this; } if(String(n).toLowerCase() === 'content-type' && !/;\s*charset=/i.test(v) && /^(text\/|application\/json|application\/javascript)/i.test(mimeOf(v))) v = mimeOf(v) + '; charset=utf-8'; return this.setHeader(n, v); },
  append: function(n, v){ var o = this.getHeader(n); return this.setHeader(n, o === undefined ? v : [].concat(o, v)); },
  get: function(n){ return this.getHeader(n); },
  type: function(t){ return this.set('Content-Type', mimeOf(t)); },
  location: function(u){ return this.set('Location', u); },
  vary: function(){ return this; },
  cookie: function(name, value, o){ o = o || {}; var s = name + '=' + encodeURIComponent(typeof value === 'object' ? 'j:' + JSON.stringify(value) : value); if(o.maxAge != null) s += '; Max-Age=' + Math.floor(o.maxAge / 1000); s += '; Path=' + (o.path || '/'); if(o.domain) s += '; Domain=' + o.domain; if(o.expires) s += '; Expires=' + o.expires.toUTCString(); if(o.httpOnly) s += '; HttpOnly'; if(o.secure) s += '; Secure'; if(o.sameSite) s += '; SameSite=' + (o.sameSite === true ? 'Strict' : cap(o.sameSite)); return this.append('Set-Cookie', s); },
  clearCookie: function(n, o){ return this.cookie(n, '', Object.assign({}, o, {expires: new Date(1), path: (o && o.path) || '/'})); },
  links: function(l){ return this.set('Link', Object.keys(l).map(function(k){ return '<' + l[k] + '>; rel="' + k + '"'; }).join(', ')); },
  json: function(o){ var sp = this.app && this.app.get('json spaces'); var b = JSON.stringify(o, this.app && this.app.get('json replacer'), sp); if(b === undefined) b = ''; if(!this.getHeader('Content-Type')) this.set('Content-Type', 'application/json'); return this._finish(b); },
  jsonp: function(o){ return this.json(o); },
  send: function(b){
    if(b === undefined || b === null) b = '';
    if(typeof b === 'object') return this.json(b);
    if(typeof b === 'number' || typeof b === 'boolean') b = String(b);
    if(!this.getHeader('Content-Type')) this.set('Content-Type', 'html');
    return this._finish(String(b));
  },
  redirect: function(a, b){ var s = 302, u = a; if(b !== undefined){ s = a; u = b; } this.status(s); this.location(u); this.type('txt'); return this._finish((STATUS[s] || 'Redirect') + '. Redirecting to ' + u); },
  format: function(o){ var keys = Object.keys(o).filter(function(k){ return k !== 'default'; }), k = this.req.accepts(keys); if(k) { this.type(k); return o[k](); } if(o.default) return o.default(); var e = mkErr('Not Acceptable'); e.status = 406; throw e; },
  sendFile: function(p, opts, cb){ if(typeof opts === 'function'){ cb = opts; opts = {}; } var v = vpath(p); var self = this; if(!(v in FILES)){ var e = enoent(p, 'stat'); e.status = 404; if(cb) return cb(e); throw e; } if(!this.getHeader('Content-Type')) this.type(path.extname(v) || 'txt'); this._finish(FILES[v]); if(cb) cb(); },
  render: function(v){ throw mkErr('Failed to lookup view "' + v + '" in views directory "/views": no template engine is available in this playground. Send HTML with res.send() instead.'); },
  writeHead: function(s, m, h){ this.statusCode = s; if(m && typeof m === 'object') h = m; if(h) for(var k in h) this.setHeader(k, h[k]); return this; },
  write: function(c){ this._chunks.push(String(c)); this._started = true; return true; },
  flushHeaders: function(){}, 
  end: function(c){ if(this.finished) return this; if(c !== undefined && c !== null && typeof c !== 'function') this._chunks.push(String(c)); return this._complete(); },
  _finish: function(b){
    if(this.finished){ throw mkErr('Cannot set headers after they are sent to the client', {code: 'ERR_HTTP_HEADERS_SENT'}); }
    var ct = this.getHeader('Content-Type');
    if(ct && /^(text\/|application\/json)/i.test(ct) && !/charset=/i.test(ct)) this.setHeader('Content-Type', ct + '; charset=utf-8');
    if(this.statusCode === 204 || this.statusCode === 304){ b = ''; this.removeHeader('Content-Type'); }
    this.setHeader('Content-Length', byteLen(b));
    if(this.req.method === 'HEAD') b = '';
    this._chunks = [b]; return this._complete();
  },
  _complete: function(){
    if(this.finished) return this;
    this.finished = true; this.headersSent = true; this.writableEnded = true;
    this.emit('finish'); this.emit('close');
    this._done(); return this;
  }
});
resProto.header = resProto.set;
resProto.contentType = resProto.type;
function makeRes(req, done){
  var r = Object.create(resProto); mixEE(r);
  r.req = req; r.statusCode = 200; r._h = {}; r._chunks = []; r.finished = false; r.headersSent = false; r.locals = {}; r._done = done; r.socket = req.socket;
  Object.defineProperty(r, 'statusMessage', {get: function(){ return STATUS[this.statusCode] || ''; }, set: function(){}, configurable: true});
  return r;
}
function finalHandler(req, res){
  return function(err){
    if(res.finished) return;
    if(res.headersSent){ if(err) console.error(clean(err.stack || String(err))); return res.end(); }
    if(err){
      var st = err.status || err.statusCode; if(!(st >= 400 && st < 600)) st = 500;
      if(st >= 500 || err.expose !== true) console.error(clean(err && err.stack ? err.stack : String(err)));
      res.statusCode = st; res._h = {}; res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Content-Type', 'text/html; charset=utf-8');
      var body = '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Error</title>\n</head>\n<body>\n<pre>' + esc(err && err.stack ? err.stack : String(err)).replace(/\n/g, '<br>').replace(/ {2}/g, ' &nbsp;') + '</pre>\n</body>\n</html>\n';
      return res._finish(body);
    }
    res.statusCode = 404; res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res._finish('<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Error</title>\n</head>\n<body>\n<pre>Cannot ' + esc(req.method) + ' ' + esc(pathname(req.originalUrl)) + '</pre>\n</body>\n</html>\n');
  };
}
var lastApp = null;
function express(){
  var app = function(req, res, next){ app.handle(req, res, next); };
  Object.setPrototypeOf(app, appProto);
  app._router = Router(); app.settings = {}; app.locals = {}; app.mountpath = '/'; app._ev = {};
  app.set('env', 'development'); app.set('x-powered-by', true); app.set('etag', 'weak'); app.set('query parser', 'extended'); app.set('subdomain offset', 2); app.set('trust proxy', false); app.set('json spaces', undefined);
  app.locals.settings = app.settings;
  lastApp = app; G.app = app; return app;
}
var appProto = Object.create(Function.prototype);
Object.assign(appProto, EP);
appProto.set = function(k, v){ if(arguments.length === 1) return this.settings[k]; this.settings[k] = v; return this; };
appProto.enable = function(k){ return this.set(k, true); }; appProto.disable = function(k){ return this.set(k, false); };
appProto.enabled = function(k){ return !!this.set(k); }; appProto.disabled = function(k){ return !this.set(k); };
appProto.engine = function(){ return this; };
appProto.param = function(n, f){ if(Array.isArray(n)){ var s = this; n.forEach(function(x){ s.param(x, f); }); return this; } this._router.param(n, f); return this; };
appProto.use = function(){
  var a = flat(Array.prototype.slice.call(arguments)), p = '/';
  if(typeof a[0] === 'string' || a[0] instanceof RegExp){ p = a.shift(); }
  if(!a.length) throw new TypeError('app.use() requires a middleware function');
  var self = this;
  a.forEach(function(fn){
    if(typeof fn !== 'function') throw new TypeError('app.use() requires a middleware function but got a ' + (fn === null ? 'null' : typeof fn));
    if(fn.settings && fn.handle && fn !== self){ fn.mountpath = p; fn.parent = self; var sub = fn; self._router.use(p, function(req, res, next){ var o = req.app; req.app = sub; sub.handle(req, res, function(e){ req.app = o; next(e); }); }); }
    else self._router.use(p, fn);
  });
  return this;
};
appProto.route = function(p){ return this._router.route(p); };
appProto.handle = function(req, res, cb){
  if(this.enabled('x-powered-by') && !res.hasHeader('X-Powered-By')) res.setHeader('X-Powered-By', 'Express');
  req.app = this; res.app = this;
  this._router.handle(req, res, cb || finalHandler(req, res));
};
METHODS.concat(['all']).forEach(function(m){
  appProto[m] = function(p){
    if(m === 'get' && arguments.length === 1) return this.set(p);
    var r = this._router; r[m].apply(r, arguments); return this;
  };
});
appProto.listen = function(){ var srv = http.createServer(this); return srv.listen.apply(srv, arguments); };
express.Router = function(o){ return Router(o); };
express.application = appProto; express.request = reqProto; express.response = resProto;

function bodyType(req, types){ var ct = (req.headers['content-type'] || '').split(';')[0].trim().toLowerCase(); return !!ct && types.some(function(t){ t = t.toLowerCase(); return t === ct || (t.slice(-2) === '/*' && ct.indexOf(t.slice(0, -1)) === 0) || (t.indexOf('+json') === 0 && /\+json$/.test(ct)); }); }
express.json = function(o){
  o = o || {}; var types = [].concat(o.type || 'application/json'), strict = o.strict !== false;
  return function jsonParser(req, res, next){
    if(req.body !== undefined || !bodyType(req, types)) return next();
    var raw = req._raw; if(!raw){ req.body = {}; return next(); }
    try { var v = JSON.parse(raw); if(strict && (v === null || typeof v !== 'object')) throw new SyntaxError('Unexpected token ' + raw[0] + ' in JSON at position 0'); req.body = v; next(); }
    catch(e){ var er = new SyntaxError(e.message); er.status = er.statusCode = 400; er.expose = true; er.type = 'entity.parse.failed'; er.body = raw; next(er); }
  };
};
express.urlencoded = function(o){ var types = [].concat((o && o.type) || 'application/x-www-form-urlencoded'); return function urlencodedParser(req, res, next){ if(req.body !== undefined || !bodyType(req, types)) return next(); req.body = parseQuery(req._raw || ''); next(); }; };
express.text = function(o){ var types = [].concat((o && o.type) || 'text/plain'); return function textParser(req, res, next){ if(req.body !== undefined || !bodyType(req, types)) return next(); req.body = req._raw || ''; next(); }; };
express.raw = express.text;
express.static = function(root){
  return function serveStatic(req, res, next){
    if(req.method !== 'GET' && req.method !== 'HEAD') return next();
    var v = vpath(path.join(root || '.', decodeURIComponent(pathname(req.url))));
    if(!(v in FILES) && (v + '/index.html') in FILES) v += '/index.html';
    if(!(v in FILES)) return next();
    res.type(path.extname(v) || 'txt'); res._finish(FILES[v]);
  };
};

// ---------------- http (simulated sockets) ----------------
var servers = [];
function reportRoutes(){
  var out = [];
  function walk(r, prefix){
    (r.stack || []).forEach(function(l){
      if(l.route){ var ms = Object.keys(l.route.methods).map(function(k){ return k === '_all' ? 'ALL' : k.toUpperCase(); }); if(!ms.length) ms = ['ALL']; ms.forEach(function(m){ var pp = (prefix + (l.route.path instanceof RegExp ? String(l.route.path) : [].concat(l.route.path).join('|'))).replace(/\/\//g, '/'); if(prefix && pp.length > 1 && pp.slice(-1) === '/') pp = pp.slice(0, -1); out.push({method: m, path: pp}); }); }
      else if(l.handle && (l.handle.stack || l.handle._router)){ var sub = l.handle._router || l.handle; walk(sub, prefix + (l.pathString === '/' ? '' : l.pathString)); }
      else if(l.handle && l.handle.name === '' && l.handle.__sub){ }
    });
  }
  servers.forEach(function(s){ if(s.handler && s.handler._router) walk(s.handler._router, ''); else if(s.handler && s.handler.stack) walk(s.handler, ''); });
  post({k: 'routes', routes: out, ports: servers.map(function(s){ return s.port; })});
}
var http = {
  STATUS_CODES: STATUS, METHODS: METHODS.map(function(m){ return m.toUpperCase(); }),
  createServer: function(a, b){
    var handler = typeof a === 'function' ? a : b;
    var srv = mixEE({listening: false, handler: handler, port: null});
    srv.listen = function(){
      var args = Array.prototype.slice.call(arguments), cb = typeof args[args.length - 1] === 'function' ? args.pop() : null;
      var port = typeof args[0] === 'number' || /^\d+$/.test(args[0]) ? Number(args[0]) : (args[0] && args[0].port) || 0; if(!port) port = 3000 + servers.length + Math.floor(Math.random() * 1000);
      setTimeout(function(){
        if(servers.some(function(s){ return s.port === port; })){ var e = mkErr('listen EADDRINUSE: address already in use :::' + port, {code: 'EADDRINUSE', errno: -98, syscall: 'listen', address: '::', port: port}); if(srv.listenerCount('error')) srv.emit('error', e); else throw e; return; }
        srv.port = port; srv.listening = true; servers.push(srv);
        post({k: 'listening', port: port}); reportRoutes();
        srv.emit('listening'); if(cb) cb();
      }, 0);
      return srv;
    };
    srv.close = function(cb){ var i = servers.indexOf(srv); if(i >= 0) servers.splice(i, 1); srv.listening = false; post({k: 'closed', port: srv.port}); reportRoutes(); srv.emit('close'); if(cb) setTimeout(cb, 0); return srv; };
    srv.address = function(){ return srv.listening ? {address: '::', family: 'IPv6', port: srv.port} : null; };
    srv.setTimeout = srv.unref = srv.ref = function(){ return srv; };
    return srv;
  }
};
http.Server = function(){ return http.createServer.apply(http, arguments); };

function findServer(port){ if(port) return servers.filter(function(s){ return s.port === Number(port); })[0]; return servers[0]; }
function dispatch(spec){
  return new Promise(function(resolve, reject){
    var u; try { u = new URL(spec.url, 'http://localhost'); } catch(e){ return reject(new TypeError('Invalid URL: ' + spec.url)); }
    var abs = /^https?:\/\//i.test(spec.url), port = abs ? (u.port || (u.protocol === 'https:' ? 443 : 80)) : null;
    var srv = findServer(port);
    if(!srv){ return reject(mkErr(servers.length || !abs ? (abs ? 'connect ECONNREFUSED ' + u.hostname + ':' + port : 'No server is listening on any port. Call app.listen(port) and press Run.') : 'connect ECONNREFUSED ' + u.hostname + ':' + port, {code: 'ECONNREFUSED'})); }
    var t0 = performance.now(), req = makeReq({method: spec.method, url: u.pathname + u.search, headers: spec.headers, body: spec.body}, srv), timer;
    var res = makeRes(req, function(){
      clearTimeout(timer);
      var hs = []; for(var k in res._h){ var x = res._h[k]; [].concat(x.value).forEach(function(v){ hs.push([cap(x.name), v]); }); }
      var ms = performance.now() - t0, body = res._chunks.join('');
      post({k: 'reqlog', method: req.method, url: req.originalUrl, status: res.statusCode, ms: Math.round(ms * 10) / 10});
      resolve({status: res.statusCode, statusText: STATUS[res.statusCode] || '', headers: hs, body: body, ms: ms});
    });
    timer = setTimeout(function(){
      if(res.finished) return;
      console.warn('No response: the handler for ' + req.method + ' ' + req.originalUrl + ' never sent a response or called next() within 8 seconds. Did you forget res.send() / res.json() / next()?');
      res.statusCode = 504; res._h = {}; res.setHeader('Content-Type', 'text/plain; charset=utf-8'); res._finish('Gateway Timeout: the handler never responded');
    }, 8000);
    try {
      var h = srv.handler;
      var fin = finalHandler(req, res);
      if(h && h._router){ h.handle(req, res, fin); } else if(h){ var r = h(req, res, fin); if(r && r.then) r.then(null, fin); }
      else fin();
      setTimeout(function(){ if(req.listenerCount('data') || req.listenerCount('end')){ if(req._raw) req.emit('data', req._raw); req.emit('end'); } }, 0);
    } catch(e){ fin(e); }
  });
}
function internalFetch(input, init){
  init = init || {};
  var url = typeof input === 'string' ? input : input instanceof URL ? input.href : input && input.url;
  var u; try { u = new URL(url, 'http://localhost'); } catch(e){ return Promise.reject(new TypeError('Failed to parse URL: ' + url)); }
  var abs = /^[a-z][a-z0-9+.-]*:/i.test(url);
  var local = !abs || (/^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(u.hostname) && /^https?:$/.test(u.protocol));
  if(!local) return realFetch(input, init);
  var method = (init.method || (input && input.method) || 'GET').toUpperCase(), headers = [], hs = init.headers || (input && input.headers);
  if(hs){ if(typeof hs.forEach === 'function' && !Array.isArray(hs)) hs.forEach(function(v, k){ headers.push([k, v]); }); else if(Array.isArray(hs)) headers = hs.slice(); else for(var k in hs) headers.push([k, hs[k]]); }
  var body = init.body; if(body && typeof body !== 'string'){ if(body instanceof URLSearchParams){ body = body.toString(); headers.push(['content-type', 'application/x-www-form-urlencoded']); } else body = String(body); }
  var hasCT = headers.some(function(p){ return String(p[0]).toLowerCase() === 'content-type'; });
  if(body && !hasCT && typeof init.body === 'string') headers.push(['content-type', 'text/plain;charset=UTF-8']);
  return dispatch({method: method, url: abs ? u.href : u.pathname + u.search, headers: headers, body: body}).then(function(r){
    var nobody = r.status === 204 || r.status === 205 || r.status === 304 || method === 'HEAD';
    var h = new Headers(); r.headers.forEach(function(p){ try { h.append(p[0], p[1]); } catch(e){} });
    return new Response(nobody ? null : r.body, {status: r.status, statusText: r.statusText, headers: h});
  }, function(e){ throw new TypeError('fetch failed: ' + e.message); });
}
var realFetch = self.fetch ? self.fetch.bind(self) : function(){ return Promise.reject(new TypeError('fetch is not available')); };
G.fetch = internalFetch;

// ---------------- small middleware shims ----------------
function cors(o){ o = o || {}; return function(req, res, next){ res.set('Access-Control-Allow-Origin', o.origin && typeof o.origin === 'string' ? o.origin : '*'); if(req.method === 'OPTIONS'){ res.set('Access-Control-Allow-Methods', 'GET,HEAD,PUT,PATCH,POST,DELETE'); res.set('Access-Control-Allow-Headers', req.headers['access-control-request-headers'] || '*'); res.set('Content-Length', '0'); return res.status(204).end(); } next(); }; }
function morgan(f){ return function(req, res, next){ var t = performance.now(); res.on('finish', function(){ var ms = (performance.now() - t).toFixed(3), len = res.getHeader('Content-Length') || '-'; var line = f === 'tiny' ? req.method + ' ' + req.originalUrl + ' ' + res.statusCode + ' ' + len + ' - ' + ms + ' ms' : req.method + ' ' + req.originalUrl + ' ' + res.statusCode + ' ' + ms + ' ms - ' + len; console.log(line); }); next(); }; }
function cookieParser(){ return function(req, res, next){ var o = {}; (req.headers.cookie || '').split(/;\s*/).forEach(function(p){ var i = p.indexOf('='); if(i > 0){ var v = p.slice(i + 1); try { v = decodeURIComponent(v); } catch(e){} if(v.indexOf('j:') === 0){ try { v = JSON.parse(v.slice(2)); } catch(e){} } o[p.slice(0, i)] = v; } }); req.cookies = o; req.signedCookies = {}; next(); }; }
function helmet(){ return function(req, res, next){ res.set('X-Content-Type-Options', 'nosniff'); res.set('X-Frame-Options', 'SAMEORIGIN'); res.removeHeader('X-Powered-By'); next(); }; }
function uuid4(){ return (crypto && crypto.randomUUID) ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c){ var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }); }
var BUILTIN = {
  express: express, http: http, https: http, path: path, fs: fs, 'fs/promises': fs.promises, util: util, events: EventEmitter,
  os: {EOL: '\n', platform: function(){ return 'browser'; }, hostname: function(){ return 'localhost'; }, cpus: function(){ return []; }, tmpdir: function(){ return '/tmp'; }},
  crypto: {randomUUID: uuid4, randomInt: function(a, b){ if(b === undefined){ b = a; a = 0; } return a + Math.floor(Math.random() * (b - a)); }, randomBytes: function(n){ var a = new Uint8Array(n); crypto.getRandomValues(a); return {toString: function(){ return Array.prototype.map.call(a, function(x){ return ('0' + x.toString(16)).slice(-2); }).join(''); }}; }},
  url: {URL: URL, URLSearchParams: URLSearchParams, parse: function(s){ var u = new URL(s, 'http://localhost'); return {pathname: u.pathname, search: u.search, query: parseQuery(u.search.slice(1)), hash: u.hash, host: u.host, hostname: u.hostname, port: u.port, protocol: u.protocol, href: u.href}; }},
  querystring: {parse: parseQuery, stringify: function(o){ return new URLSearchParams(o).toString(); }},
  assert: Object.assign(function(v, m){ if(!v) throw mkErr(m || 'Assertion failed', {name: 'AssertionError'}); }, {ok: function(v, m){ if(!v) throw mkErr(m || 'Assertion failed', {name: 'AssertionError'}); }, equal: function(a, b, m){ if(a != b) throw mkErr(m || a + ' == ' + b, {name: 'AssertionError'}); }, strictEqual: function(a, b, m){ if(a !== b) throw mkErr(m || 'Expected values to be strictly equal: ' + util.inspect(a) + ' !== ' + util.inspect(b), {name: 'AssertionError'}); }, deepStrictEqual: function(a, b, m){ if(!util.isDeepStrictEqual(a, b)) throw mkErr(m || 'Expected values to be deeply equal', {name: 'AssertionError'}); }}),
  'timers/promises': {setTimeout: function(ms, v){ return new Promise(function(r){ setTimeout(function(){ r(v); }, ms); }); }},
  cors: cors, morgan: morgan, 'cookie-parser': cookieParser, helmet: helmet, uuid: {v4: uuid4},
  'body-parser': {json: express.json, urlencoded: express.urlencoded, text: express.text},
  dotenv: {config: function(){ return {parsed: {}}; }}
};
Object.keys(BUILTIN).forEach(function(k){ if(typeof BUILTIN[k] === 'function' || typeof BUILTIN[k] === 'object'){} });
BUILTIN.cors.default = cors; BUILTIN.express.default = express;

// ---------------- module loader ----------------
var CODE = {}, JSONS = {}, cache = {}, ENTRY = '';
function resolveFile(from, r){
  var base = path.join(path.dirname(from), r), cands = [base, base + '.js', base + '.json', base + '.mjs', base + '/index.js', base + '/index.json'];
  for(var i = 0; i < cands.length; i++){ var c = path.normalize(cands[i]).replace(/^\.?\//, ''); if(c in CODE || c in JSONS) return c; }
  return null;
}
function interop(m){ return m && m.__esModule ? m : (m !== null && (typeof m === 'object' || typeof m === 'function') ? Object.assign(Object.create(null), {default: m}, m) : {default: m}); }
function makeRequire(from){
  function req(r){
    r = String(r);
    var b = r.replace(/^node:/, '');
    if(b in BUILTIN) return BUILTIN[b];
    if(r[0] === '.' || r[0] === '/'){
      var f = resolveFile(r[0] === '/' ? '/x' : from, r[0] === '/' ? r.slice(1) : r);
      if(f) return load(f);
      throw mkErr("Cannot find module '" + r + "' imported from " + from + "\nProject files: " + Object.keys(CODE).concat(Object.keys(JSONS)).join(', '), {code: 'MODULE_NOT_FOUND'});
    }
    throw mkErr("Cannot find module '" + r + "'\nThis playground has no npm. Built-in modules: " + Object.keys(BUILTIN).join(', '), {code: 'MODULE_NOT_FOUND'});
  }
  req.resolve = function(r){ return r; }; req.cache = cache;
  return req;
}
function load(name){
  if(cache[name]) return cache[name].exports;
  var m = {exports: {}, id: name, filename: name, loaded: false}; cache[name] = m;
  if(name in JSONS){ m.exports = JSON.parse(JSONS[name]); return m.exports; }
  var fn = (0, eval)('(function(exports, require, module, __filename, __dirname, __interop, __import){' + CODE[name] + '\n})\n//# sourceURL=' + name);
  var dir = path.dirname('/' + name);
  fn.call(m.exports, m.exports, makeRequire(name), m, '/' + name, dir, interop, function(r){ return Promise.resolve().then(function(){ return makeRequire(name)(r); }); });
  m.loaded = true; return m.exports;
}
G.require = makeRequire('index.js'); G.module = {exports: {}}; G.exports = G.module.exports;

self.addEventListener('message', function(e){
  var d = e.data; if(!d || !d.web) return;
  if(d.init){
    CODE = d.init.code; JSONS = d.init.json; FILES = d.init.raw; ENTRY = d.init.entry;
    G.require = makeRequire(ENTRY);
    try { load(ENTRY); } catch(err){ console.error(err); post({k: 'startfail'}); return; }
    post({k: 'started'}); setTimeout(reportRoutes, 50);
  } else if(d.req){
    var q = d.req;
    dispatch({method: q.method, url: q.url, headers: q.headers, body: q.body}).then(function(r){
      post({k: 'res', id: q.id, status: r.status, statusText: r.statusText, headers: r.headers, body: r.body, ms: r.ms});
    }, function(err){ post({k: 'res', id: q.id, error: err.message}); });
  }
});
};
