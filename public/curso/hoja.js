// Mini hoja de cálculo (estilo Excel en español): fórmulas con ; como separador y coma decimal. Funciones puras, sin pantalla.
import { parseImporte } from './practicum-motor.js';

export const colName = (i) => String.fromCharCode(65 + i);
export const addr = (c, r) => `${colName(c)}${r + 1}`;
export function parseAddr(a) {
  const m = /^([A-Z])(\d{1,3})$/.exec(String(a).toUpperCase());
  return m ? { c: m[1].charCodeAt(0) - 65, r: Number(m[2]) - 1 } : null;
}
/** 'D2:E5,C6' -> ['D2','D3',...] */
export function expandir(spec = '') {
  const out = [];
  for (const parte of String(spec).split(',').map((s) => s.trim()).filter(Boolean)) {
    const [a, b] = parte.split(':');
    const p = parseAddr(a); const q = parseAddr(b || a);
    if (!p || !q) continue;
    for (let r = Math.min(p.r, q.r); r <= Math.max(p.r, q.r); r++) for (let c = Math.min(p.c, q.c); c <= Math.max(p.c, q.c); c++) out.push(addr(c, r));
  }
  return out;
}
export const esError = (v) => v && typeof v === 'object' && !Array.isArray(v) && 'err' in v;
const ERR = (e) => ({ err: e });

function tokenizar(src) {
  const t = [];
  const re = /\s*(?:(\d+(?:[.,]\d+)?)|"([^"]*)"|([A-Za-z][A-Za-z.]*)(?=\s*\()|([A-Za-z]{1,2}\d{1,3}(?::[A-Za-z]{1,2}\d{1,3})?)|(<>|<=|>=|[-+*/^(),;:=<>&%]))/gy;
  let m; let pos = 0;
  while (pos < src.length) {
    re.lastIndex = pos;
    m = re.exec(src);
    if (!m) { if (/^\s*$/.test(src.slice(pos))) break; throw ERR('#NOMBRE?'); }
    pos = re.lastIndex;
    if (m[1] !== undefined) t.push({ k: 'n', v: Number(m[1].replace(',', '.')) });
    else if (m[2] !== undefined) t.push({ k: 's', v: m[2] });
    else if (m[3] !== undefined) t.push({ k: 'f', v: m[3].toUpperCase() });
    else if (m[4] !== undefined) t.push({ k: 'r', v: m[4].toUpperCase() });
    else t.push({ k: 'o', v: m[5] });
  }
  return t;
}

const aNum = (v) => {
  if (esError(v)) throw v;
  if (v === '' || v === null || v === undefined) return 0;
  if (typeof v === 'number') return v;
  if (typeof v === 'boolean') return v ? 1 : 0;
  const n = parseImporte(v);
  if (Number.isFinite(n)) return n;
  throw ERR('#VALOR!');
};
const aplana = (args) => args.flatMap((a) => (Array.isArray(a) ? a : [a]));
const nums = (args) => aplana(args).filter((v) => { if (esError(v)) throw v; return typeof v === 'number'; });
const cumple = (v, crit) => {
  const m = /^(<=|>=|<>|<|>|=)?(.*)$/.exec(String(crit));
  const op = m[1] || '='; const rhs = m[2];
  const nr = parseImporte(rhs);
  const a = typeof v === 'number' && Number.isFinite(nr) ? v : String(v ?? '').toLowerCase();
  const b = typeof v === 'number' && Number.isFinite(nr) ? nr : rhs.toLowerCase();
  return { '=': a === b, '<>': a !== b, '<': a < b, '>': a > b, '<=': a <= b, '>=': a >= b }[op];
};
const FUNCS = {
  SUMA: (a) => nums(a).reduce((s, x) => s + x, 0),
  PROMEDIO: (a) => { const n = nums(a); if (!n.length) throw ERR('#DIV/0!'); return n.reduce((s, x) => s + x, 0) / n.length; },
  MIN: (a) => Math.min(...nums(a)),
  MAX: (a) => Math.max(...nums(a)),
  CONTAR: (a) => nums(a).length,
  ABS: (a) => Math.abs(aNum(a[0])),
  REDONDEAR: (a) => { const d = a[1] === undefined ? 0 : aNum(a[1]); const f = 10 ** d; return Math.round((aNum(a[0]) + Number.EPSILON) * f) / f; },
  SI: (a) => { if (esError(a[0])) throw a[0]; return a[0] && a[0] !== 0 ? a[1] : (a[2] === undefined ? false : a[2]); },
  Y: (a) => aplana(a).every((v) => v && v !== 0),
  O: (a) => aplana(a).some((v) => v && v !== 0),
  'SUMAR.SI': (a) => {
    const rango = aplana([a[0]]); const suma = a[2] ? aplana([a[2]]) : rango;
    return rango.reduce((s, v, i) => s + (cumple(v, a[1]) && typeof suma[i] === 'number' ? suma[i] : 0), 0);
  },
};

/** Evalúa todas las celdas de una hoja { 'A1': 'raw' }. Devuelve { 'A1': valor } con números, textos, booleanos o { err }. */
export function evaluar(raw) {
  const memo = new Map(); const pila = new Set();
  const valorCelda = (a) => {
    if (memo.has(a)) return memo.get(a);
    if (pila.has(a)) return ERR('#CIRC!');
    pila.add(a);
    let v;
    const r = raw[a];
    if (r === undefined || r === null || String(r).trim() === '') v = '';
    else if (typeof r === 'number') v = r;
    else if (String(r).trim().startsWith('=')) v = formula(String(r).trim().slice(1));
    else { const n = parseImporte(r); v = Number.isFinite(n) ? n : String(r); }
    pila.delete(a); memo.set(a, v);
    return v;
  };
  const rango = (txt) => {
    const [x, y] = txt.split(':');
    const out = expandir(`${x}:${y || x}`).map(valorCelda);
    return y ? out : out[0];
  };
  function formula(src) {
    try {
      const t = tokenizar(src); let i = 0;
      const pk = () => t[i]; const nx = () => t[i++];
      const op = (v) => pk()?.k === 'o' && pk().v === v;
      function expr() { return cmp(); }
      function cmp() {
        let l = suma();
        while (pk()?.k === 'o' && ['=', '<>', '<', '>', '<=', '>='].includes(pk().v)) {
          const o = nx().v; const r = suma();
          if (esError(l)) throw l; if (esError(r)) throw r;
          const a = typeof l === 'string' ? l.toLowerCase() : l; const b = typeof r === 'string' ? r.toLowerCase() : r;
          l = { '=': a === b, '<>': a !== b, '<': a < b, '>': a > b, '<=': a <= b, '>=': a >= b }[o];
        }
        return l;
      }
      function suma() {
        let l = prod();
        while (op('+') || op('-') || op('&')) {
          const o = nx().v; const r = prod();
          l = o === '&' ? `${l}${r}` : o === '+' ? aNum(l) + aNum(r) : aNum(l) - aNum(r);
        }
        return l;
      }
      function prod() {
        let l = pot();
        while (op('*') || op('/')) {
          const o = nx().v; const r = pot();
          if (o === '*') l = aNum(l) * aNum(r);
          else { if (aNum(r) === 0) throw ERR('#DIV/0!'); l = aNum(l) / aNum(r); }
        }
        return l;
      }
      function pot() { let l = un(); while (op('^')) { nx(); l = aNum(l) ** aNum(un()); } return l; }
      function un() { if (op('-')) { nx(); return -aNum(un()); } if (op('+')) { nx(); return un(); } return post(); }
      function post() { let v = atom(); while (op('%')) { nx(); v = aNum(v) / 100; } return v; }
      function atom() {
        const k = nx();
        if (!k) throw ERR('#VALOR!');
        if (k.k === 'n' || k.k === 's') return k.v;
        if (k.k === 'r') { if (!/^[A-Z]\d+(:[A-Z]\d+)?$/.test(k.v)) throw ERR('#REF!'); return rango(k.v); }
        if (k.k === 'f') {
          if (!FUNCS[k.v]) throw ERR('#NOMBRE?');
          nx(); // (
          const args = [];
          if (!op(')')) { args.push(expr()); while (op(';') || op(',')) { nx(); args.push(expr()); } }
          if (!op(')')) throw ERR('#VALOR!');
          nx();
          return FUNCS[k.v](args);
        }
        if (k.k === 'o' && k.v === '(') { const v = expr(); if (!op(')')) throw ERR('#VALOR!'); nx(); return v; }
        throw ERR('#VALOR!');
      }
      const v = expr();
      if (i < t.length) throw ERR('#VALOR!');
      return Array.isArray(v) ? v[0] : v;
    } catch (e) {
      if (esError(e)) return e;
      if (e instanceof RangeError) return ERR('#VALOR!');
      throw e;
    }
  }
  const out = {};
  for (const a of Object.keys(raw)) out[a] = valorCelda(a);
  out.__get = valorCelda;
  return out;
}

export const textoCelda = (v) => {
  if (esError(v)) return v.err;
  if (typeof v === 'number') return Number.isFinite(v) ? v.toLocaleString('de-DE', { maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(v) ? 0 : 2 }) : '#NUM!';
  if (typeof v === 'boolean') return v ? 'VERDADERO' : 'FALSO';
  return String(v ?? '');
};

/** Contenido inicial de la hoja + lo que ha escrito la alumna en las celdas editables. */
export function crudo(hoja, escritas = {}) {
  const raw = {};
  hoja.filas.forEach((fila, r) => fila.forEach((v, c) => { if (v !== '' && v !== null && v !== undefined) raw[addr(c, r)] = v; }));
  const ed = new Set(expandir(hoja.editable));
  for (const a of ed) { if (escritas[a] !== undefined && String(escritas[a]).trim() !== '') raw[a] = escritas[a]; else delete raw[a]; }
  return raw;
}

/** Corrige: cada comprobación compara el valor calculado; si pide fórmula, la celda debe empezar por «=». */
export function corregirHoja(hoja, escritas) {
  const raw = crudo(hoja, escritas);
  const ev = evaluar(raw);
  const fallos = [];
  for (const k of hoja.checks) {
    const v = ev.__get(k.celda);
    const bien = typeof k.valor === 'number' ? typeof v === 'number' && Math.abs(v - k.valor) < 0.005 : String(v).toLowerCase() === String(k.valor).toLowerCase();
    const r = String(raw[k.celda] ?? '').trim();
    if (!bien) fallos.push(`${k.celda}: ${k.label} no es correcto todavía.`);
    else if (k.formula && !r.startsWith('=')) fallos.push(`${k.celda}: ${k.label} está bien, pero tiene que ser una fórmula (empieza por =), no un número escrito a mano.`);
  }
  return { ok: fallos.length === 0, fallos };
}

export function aCsv(hoja, escritas) {
  const ev = evaluar(crudo(hoja, escritas));
  const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
  return hoja.filas.map((f, r) => f.map((_, c) => q(textoCelda(ev.__get(addr(c, r))))).join(';')).join('\r\n');
}
