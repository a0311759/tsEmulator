// tx.js - small source transformer used by the playground sites.
//   TX.transform(src, {file, jsx})  ->  { code }   (throws TXError with .line .column .message)
// Step 1 (JSX): a scanner rewrites JSX into jsx()/jsxs() calls (React's "automatic runtime"), keeping line numbers.
// Step 2 (modules): acorn parses the result and import/export statements are rewritten to require()/exports.
// Needs acorn.js loaded first (global `acorn`).
(function(root){
'use strict';
function TXError(msg, line, column, file){ const e = new SyntaxError(msg); e.name = 'SyntaxError'; e.line = line; e.column = column; e.file = file; e.isTX = true; return e; }

const ENT = {amp:'&', lt:'<', gt:'>', quot:'"', apos:"'", nbsp:'\u00a0', copy:'\u00a9', reg:'\u00ae', hellip:'\u2026', mdash:'\u2014', ndash:'\u2013', laquo:'\u00ab', raquo:'\u00bb', times:'\u00d7', larr:'\u2190', rarr:'\u2192', uarr:'\u2191', darr:'\u2193', hearts:'\u2665', middot:'\u00b7', bull:'\u2022', deg:'\u00b0', euro:'\u20ac', pound:'\u00a3', yen:'\u00a5', cent:'\u00a2', trade:'\u2122', check:'\u2713'};
function decode(s){ return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : (e in ENT ? ENT[e] : m)); }

const KW_BEFORE_EXPR = new Set(['return','typeof','void','delete','in','of','instanceof','new','else','do','throw','case','default','yield','await','extends']);
const IDSTART = /[A-Za-z_$\u00a0-\uffff]/, IDPART = /[\w$\u00a0-\uffff]/;

function jsxTransform(src, file){
  const N = src.length;
  const starts = [0];
  for(let i = 0; i < N; i++) if(src.charCodeAt(i) === 10) starts.push(i + 1);
  function lineAt(p){ let lo = 0, hi = starts.length - 1; while(lo < hi){ const m = (lo + hi + 1) >> 1; if(starts[m] <= p) lo = m; else hi = m - 1; } return lo; }
  function fail(msg, p){ const l = lineAt(p); throw TXError(msg, l + 1, p - starts[l] + 1, file); }
  const nl = s => { let c = 0; for(let i = 0; i < s.length; i++) if(s.charCodeAt(i) === 10) c++; return c; };
  let usesJSX = false, usesFrag = false;

  // scanCode: copies JS from i. Stops (without consuming) at an unmatched "}" when stopAtBrace, else runs to the end.
  function scanCode(i, stopAtBrace){
    let out = '', depth = 0, last = null; // last: {t:'p'|'id'|'kw'|'num'|'str'|'re', v}
    while(i < N){
      const c = src[i];
      if(c === ' ' || c === '\t' || c === '\r' || c === '\n'){ out += c; i++; continue; }
      if(c === '/' && src[i + 1] === '/'){ let j = src.indexOf('\n', i); if(j < 0) j = N; out += src.slice(i, j); i = j; continue; }
      if(c === '/' && src[i + 1] === '*'){ let j = src.indexOf('*/', i + 2); if(j < 0) fail('Unterminated comment', i); out += src.slice(i, j + 2); i = j + 2; continue; }
      if(c === '"' || c === "'"){
        let j = i + 1; while(j < N && src[j] !== c){ if(src[j] === '\\') j++; if(src[j] === '\n') fail('Unterminated string', i); j++; }
        if(j >= N) fail('Unterminated string', i);
        out += src.slice(i, j + 1); i = j + 1; last = {t: 'str'}; continue;
      }
      if(c === '`'){ const r = scanTemplate(i); out += r.code; i = r.end; last = {t: 'str'}; continue; }
      if(c === '{'){ depth++; out += c; i++; last = {t: 'p', v: '{'}; continue; }
      if(c === '}'){
        if(depth === 0 && stopAtBrace) return {code: out, end: i};
        depth = Math.max(0, depth - 1); out += c; i++; last = {t: 'p', v: '}'}; continue;
      }
      if(c === '/'){
        const regexOk = !last || (last.t === 'p' && !(last.v === ')' || last.v === ']' || last.v === '}')) || (last.t === 'kw');
        if(regexOk){
          let j = i + 1, inClass = false;
          while(j < N){ const d = src[j]; if(d === '\\') j++; else if(d === '[') inClass = true; else if(d === ']') inClass = false; else if(d === '/' && !inClass) break; else if(d === '\n') fail('Unterminated regular expression', i); j++; }
          j++; while(j < N && IDPART.test(src[j])) j++;
          out += src.slice(i, j); i = j; last = {t: 're'}; continue;
        }
        out += c; i++; last = {t: 'p', v: '/'}; continue;
      }
      if(c === '<'){
        const nx = src[i + 1];
        const jsxOk = !last || (last.t === 'p' && !(last.v === ')' || last.v === ']')) || last.t === 'kw';
        if(jsxOk && nx !== undefined && (nx === '>' || IDSTART.test(nx))){
          const r = parseElement(i);
          out += r.code; i = r.end; last = {t: 'p', v: ')'}; continue;
        }
        out += c; i++; last = {t: 'p', v: '<'}; continue;
      }
      if(/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))){
        let j = i + 1; while(j < N && /[\w.]/.test(src[j]) ) { if((src[j] === 'e' || src[j] === 'E') && (src[j + 1] === '+' || src[j + 1] === '-')) j++; j++; }
        out += src.slice(i, j); i = j; last = {t: 'num'}; continue;
      }
      if(IDSTART.test(c) || c === '\\'){
        let j = i + 1; while(j < N && IDPART.test(src[j])) j++;
        const w = src.slice(i, j);
        out += w; i = j;
        last = KW_BEFORE_EXPR.has(w) && !(last && last.t === 'p' && last.v === '.') ? {t: 'kw', v: w} : {t: 'id', v: w};
        continue;
      }
      // punctuation: group some multi-char operators so "=>" and "++" are one token
      let p = c;
      const three = src.substr(i, 3), two = src.substr(i, 2);
      if(three === '...' || three === '===' || three === '!==' || three === '**=' || three === '>>>' || three === '&&=' || three === '||=' || three === '??=') p = three;
      else if(two === '=>' || two === '++' || two === '--' || two === '&&' || two === '||' || two === '??' || two === '==' || two === '!=' || two === '<=' || two === '>=' || two === '+=' || two === '-=' || two === '*=' || two === '/=' || two === '?.' || two === '**') p = two;
      out += p; i += p.length;
      last = {t: 'p', v: p};
      if(p === '++' || p === '--') last = {t: 'id', v: p}; // treat like an operand end/start loosely
    }
    return {code: out, end: i};
  }

  function scanTemplate(i){
    let out = '`'; i++;
    while(i < N){
      const c = src[i];
      if(c === '\\'){ out += src.slice(i, i + 2); i += 2; continue; }
      if(c === '`'){ out += '`'; return {code: out, end: i + 1}; }
      if(c === '$' && src[i + 1] === '{'){
        const r = scanCode(i + 2, true);
        if(src[r.end] !== '}') fail('Unterminated template expression', i);
        out += '${' + r.code + '}'; i = r.end + 1; continue;
      }
      out += c; i++;
    }
    fail('Unterminated template literal', i);
  }

  function skipWs(i){ while(i < N && /\s/.test(src[i])) i++; return i; }
  // comments inside tags are rare; support /* */ and //
  function skipWsC(i){
    for(;;){
      i = skipWs(i);
      if(src[i] === '/' && src[i + 1] === '*'){ const j = src.indexOf('*/', i + 2); if(j < 0) fail('Unterminated comment', i); i = j + 2; }
      else if(src[i] === '/' && src[i + 1] === '/'){ const j = src.indexOf('\n', i); i = j < 0 ? N : j; }
      else return i;
    }
  }

  function readName(i){
    let j = i; while(j < N && (IDPART.test(src[j]) || src[j] === '-' || src[j] === ':' || src[j] === '.')) j++;
    return j;
  }

  function jsxText(raw){
    // React/Babel whitespace rules
    const lines = raw.split(/\r\n|\n|\r/);
    let lastNonEmpty = 0;
    for(let k = 0; k < lines.length; k++) if(/[^ \t]/.test(lines[k])) lastNonEmpty = k;
    let str = '';
    for(let k = 0; k < lines.length; k++){
      let l = lines[k].replace(/\t/g, ' ');
      if(k !== 0) l = l.replace(/^[ ]+/, '');
      if(k !== lines.length - 1) l = l.replace(/[ ]+$/, '');
      if(l){ if(k !== lastNonEmpty) l += ' '; str += l; }
    }
    return str;
  }

  // parseElement: src[i] === '<'. Returns {code, end}
  function parseElement(i0){
    usesJSX = true;
    const startLine = lineAt(i0);
    let i = i0 + 1;
    let out = '', outNL = 0;
    const sync = p => { const want = lineAt(p) - startLine; if(want > outNL){ out += '\n'.repeat(want - outNL); outNL = want; } };
    const add = s => { out += s; outNL += nl(s); };
    // fragment?
    let tag = null, isFrag = false;
    if(src[i] === '>'){ isFrag = true; i++; usesFrag = true; }
    else {
      const j = readName(i); tag = src.slice(i, j); i = j;
    }
    let tagExpr;
    if(isFrag) tagExpr = '__jsx_Fragment';
    else if(tag.indexOf('.') < 0 && (/^[a-z]/.test(tag) || /[-:]/.test(tag))) tagExpr = JSON.stringify(tag);
    else tagExpr = tag.replace(/:/g, '_');
    const props = []; let key = null, selfClose = false;
    if(!isFrag){
      for(;;){
        i = skipWsC(i);
        if(i >= N) fail('Unterminated JSX tag <' + tag + '>', i0);
        if(src[i] === '/' && src[i + 1] === '>'){ selfClose = true; i += 2; break; }
        if(src[i] === '>'){ i++; break; }
        if(src[i] === '{'){
          // spread attribute
          const p0 = i; i = skipWsC(i + 1);
          if(src.substr(i, 3) !== '...') fail('JSX spread attribute must start with "..."', p0);
          const r = scanCode(i + 3, true); if(src[r.end] !== '}') fail('Unterminated JSX spread attribute', p0);
          props.push({spread: r.code, pos: p0}); i = r.end + 1; continue;
        }
        if(!IDSTART.test(src[i])) fail('Unexpected character in JSX tag: ' + JSON.stringify(src[i]), i);
        const j = readName(i); const name = src.slice(i, j); const npos = i; i = skipWsC(j);
        let val = 'true', vpos = npos;
        if(src[i] === '='){
          i = skipWsC(i + 1); vpos = i;
          if(src[i] === '"' || src[i] === "'"){
            const q = src[i]; const e = src.indexOf(q, i + 1); if(e < 0) fail('Unterminated JSX attribute string', i);
            val = JSON.stringify(decode(src.slice(i + 1, e))) + (nl(src.slice(i, e)) ? '' : ''); 
            const extra = nl(src.slice(i, e)); i = e + 1; if(extra) val += '\n'.repeat(extra);
          } else if(src[i] === '{'){
            const r = scanCode(i + 1, true); if(src[r.end] !== '}') fail('Unterminated JSX attribute value', i);
            if(!r.code.trim()) fail('JSX attribute value is empty', i);
            val = '(' + r.code + ')'; i = r.end + 1;
          } else if(src[i] === '<'){ const r = parseElement(i); val = r.code; i = r.end; }
          else fail('Unexpected JSX attribute value', i);
        }
        if(name === 'key') key = {code: val, pos: vpos}; else props.push({name, val, pos: npos});
      }
    }
    // children
    const kids = [];
    if(!selfClose){
      let textStart = i;
      for(;;){
        if(i >= N) fail('Unterminated JSX element <' + (tag || '') + '>: missing closing tag', i0);
        const c = src[i];
        if(c === '{'){
          const t = jsxText(src.slice(textStart, i)); if(t) kids.push({code: JSON.stringify(decode(t)), pos: textStart});
          const p0 = i; const r = scanCode(i + 1, true); if(src[r.end] !== '}') fail('Unterminated JSX expression', p0);
          const inner = r.code;
          const stripped = inner.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
          if(stripped.trim()) kids.push({code: '(' + inner + ')', pos: p0 + 1});
          i = r.end + 1; textStart = i; continue;
        }
        if(c === '<'){
          const t = jsxText(src.slice(textStart, i)); if(t) kids.push({code: JSON.stringify(decode(t)), pos: textStart});
          if(src[i + 1] === '/'){
            let j = skipWs(i + 2); const k = readName(j); const closeName = src.slice(j, k); j = skipWs(k);
            if(src[j] !== '>') fail('Expected ">" in closing tag', j);
            if(closeName !== (isFrag ? '' : tag)) fail(isFrag ? 'Expected corresponding JSX closing tag for <>' : 'Expected corresponding JSX closing tag for <' + tag + '>. Found </' + closeName + '>', i);
            i = j + 1; break;
          }
          const r = parseElement(i); kids.push({code: r.code, pos: i}); i = r.end; textStart = i; continue;
        }
        i++;
      }
    }
    // build call
    sync(i0); 
    add('__jsx_' + (kids.length > 1 ? 'jsxs' : 'jsx') + '(' + tagExpr + ', ');
    // props object
    const parts = []; let plain = [];
    const flush = () => { if(plain.length){ parts.push('{' + plain.join(', ') + '}'); plain = []; } };
    const hasSpread = props.some(p => p.spread !== undefined);
    add('{');
    let first = true;
    const sep = () => { if(!first) add(', '); first = false; };
    for(const p of props){
      sync(p.pos);
      if(p.spread !== undefined){ sep(); add('...(' + p.spread + ')'); }
      else { sep(); add((/^[A-Za-z_$][\w$]*$/.test(p.name) ? p.name : JSON.stringify(p.name)) + ': ' + p.val); }
    }
    if(kids.length){
      sep(); add('children: ');
      if(kids.length > 1){ add('['); kids.forEach((k, n) => { sync(k.pos); if(n) add(', '); add(k.code); }); add(']'); }
      else { sync(kids[0].pos); add(kids[0].code); }
    }
    add('}');
    if(key){ add(', '); sync(key.pos); add(key.code); }
    sync(i - 1);
    add(')');
    return {code: out, end: i};
  }

  const r = scanCode(0, false);
  let code = r.code;
  if(usesJSX){
    // helper names are declared on line 1 so line numbers stay put
    code = 'const {jsx: __jsx_jsx, jsxs: __jsx_jsxs, Fragment: __jsx_Fragment} = require("react/jsx-runtime"); ' + code;
  }
  return code;
}

// ---------- modules: import/export -> require/exports (uses acorn) ----------
function walk(node, fn){
  if(!node || typeof node.type !== 'string') return;
  fn(node);
  for(const k in node){
    if(k === 'loc') continue;
    const v = node[k];
    if(Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && walk(x, fn));
    else if(v && typeof v.type === 'string') walk(v, fn);
  }
}
function patNames(p, out){
  if(!p) return out;
  switch(p.type){
    case 'Identifier': out.push(p.name); break;
    case 'ObjectPattern': p.properties.forEach(q => patNames(q.type === 'RestElement' ? q.argument : q.value, out)); break;
    case 'ArrayPattern': p.elements.forEach(q => patNames(q, out)); break;
    case 'AssignmentPattern': patNames(p.left, out); break;
    case 'RestElement': patNames(p.argument, out); break;
  }
  return out;
}
const nameOf = n => n.type === 'Identifier' ? n.name : n.value;

function moduleTransform(code, file){
  let ast;
  try { ast = acorn.parse(code, {ecmaVersion: 'latest', sourceType: 'module', locations: true, allowReturnOutsideFunction: true}); }
  catch(e){
    if(e.loc) throw TXError(String(e.message).replace(/\s*\(\d+:\d+\)\s*$/, ''), e.loc.line, e.loc.column + 1, file);
    throw e;
  }
  const edits = []; // {s, e, text}
  const exportsLines = []; let counter = 0, esm = false;
  const keepNL = (from, to) => '\n'.repeat((code.slice(from, to).match(/\n/g) || []).length);
  const getter = (name, expr) => 'Object.defineProperty(exports, ' + JSON.stringify(name) + ', {enumerable: true, get(){ return ' + expr + '; }});';
  for(const n of ast.body){
    if(n.type === 'ImportDeclaration'){
      esm = true;
      const id = '__m' + (++counter); let t = 'const ' + id + ' = __interop(require(' + JSON.stringify(n.source.value) + '));';
      const named = [];
      n.specifiers.forEach(s => {
        if(s.type === 'ImportDefaultSpecifier') named.push('default: ' + s.local.name);
        else if(s.type === 'ImportSpecifier'){ const im = nameOf(s.imported); named.push(im === s.local.name ? im : JSON.stringify(im) + ': ' + s.local.name); }
        else t += ' const ' + s.local.name + ' = ' + id + ';';
      });
      if(named.length) t += ' const {' + named.join(', ') + '} = ' + id + ';';
      edits.push({s: n.start, e: n.end, text: t + keepNL(n.start, n.end)});
    } else if(n.type === 'ExportNamedDeclaration'){
      esm = true;
      if(n.declaration){
        const d = n.declaration;
        const names = d.type === 'VariableDeclaration' ? d.declarations.reduce((a, x) => patNames(x.id, a), []) : [d.id.name];
        names.forEach(x => exportsLines.push(getter(x, x)));
        edits.push({s: n.start, e: d.start, text: ''});
      } else {
        let t = '', id = null;
        if(n.source){ id = '__m' + (++counter); t = 'const ' + id + ' = __interop(require(' + JSON.stringify(n.source.value) + '));'; }
        n.specifiers.forEach(s => {
          const local = nameOf(s.local), ex = nameOf(s.exported);
          exportsLines.push(getter(ex, id ? id + '[' + JSON.stringify(local) + ']' : local));
        });
        edits.push({s: n.start, e: n.end, text: t + keepNL(n.start, n.end)});
      }
    } else if(n.type === 'ExportDefaultDeclaration'){
      esm = true;
      const d = n.declaration;
      if((d.type === 'FunctionDeclaration' || d.type === 'ClassDeclaration') && d.id){
        exportsLines.push(getter('default', d.id.name));
        edits.push({s: n.start, e: d.start, text: ''});
      } else edits.push({s: n.start, e: d.start, text: 'exports.default = '});
    } else if(n.type === 'ExportAllDeclaration'){
      esm = true;
      const id = '__m' + (++counter);
      let t = 'const ' + id + ' = __interop(require(' + JSON.stringify(n.source.value) + '));';
      if(n.exported) exportsLines.push(getter(nameOf(n.exported), id));
      else t += ' for(const k in ' + id + ') if(k !== "default") Object.defineProperty(exports, k, {enumerable: true, get(){ return ' + id + '[k]; }});';
      edits.push({s: n.start, e: n.end, text: t + keepNL(n.start, n.end)});
    }
  }
  walk(ast, n => {
    if(n.type === 'ImportExpression'){ edits.push({s: n.start, e: n.start + 6, text: '__import'}); }
  });
  edits.sort((a, b) => b.s - a.s);
  let out = code;
  for(const ed of edits) out = out.slice(0, ed.s) + ed.text + out.slice(ed.e);
  if(esm) out = 'Object.defineProperty(exports, "__esModule", {value: true}); ' + exportsLines.join(' ') + ' ' + out;
  return out;
}

function transform(src, opts){
  opts = opts || {};
  const file = opts.file || 'file';
  let code = src;
  if(opts.jsx !== false && /<[A-Za-z>]/.test(code)) code = jsxTransform(code, file);
  code = moduleTransform(code, file);
  return {code};
}

// code frame for error messages
function frame(src, line, col){
  const L = src.split('\n'), out = [];
  for(let n = Math.max(1, line - 1); n <= Math.min(L.length, line + 1); n++){
    out.push((n === line ? '> ' : '  ') + String(n).padStart(3) + ' | ' + L[n - 1]);
    if(n === line) out.push('      | ' + ' '.repeat(Math.max(0, (col || 1) - 1)) + '^');
  }
  return out.join('\n');
}

root.TX = {transform, frame, TXError};
})(typeof self !== 'undefined' ? self : this);
