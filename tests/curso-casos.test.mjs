import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODULES } from '../public/curso/modulos/index.js';
import { DOCS, RESUMEN, SALDO_FINAL, EMITIDAS, RECIBIDAS } from '../public/curso/casos.js';
import { renderDoc, totales, fmt } from '../public/curso/docs.js';

test('las cifras del caso cuadran: IVA devengado, soportado, resultado y saldo', () => {
  assert.equal(RESUMEN.devengadoCuota, 1680);
  assert.equal(RESUMEN.soportadoCuota, 493.5);
  assert.equal(RESUMEN.resultado, 1186.5);
  assert.equal(SALDO_FINAL, 17826.6);
  for (const f of [...Object.values(EMITIDAS), ...Object.values(RECIBIDAS)]) {
    const t = totales({ iva: 21, ...f });
    assert.equal(t.total, Math.round((t.base + t.cuota) * 100) / 100);
  }
});

test('formato de importes en español', () => {
  assert.equal(fmt(1186.5), '1.186,50');
  assert.equal(fmt(-42), '−42,00');
  assert.equal(fmt(17826.6), '17.826,60');
});

test('todos los documentos llevan la marca de datos ficticios y ningún NIF real', () => {
  for (const [id, d] of Object.entries(DOCS)) {
    const html = renderDoc(d);
    assert.match(html, /EJEMPLO · DATOS FICTICIOS/, id);
    for (const [, nif] of html.matchAll(/NIF: ([^<]+)</g)) assert.match(nif, /^(?:[A-Z]-00000\d{3}|00000000-X)$/, `${id}: NIF que no parece ficticio (${nif})`);
  }
});

test('los documentos citados en los módulos existen', () => {
  for (const m of MODULES) {
    const ids = [...JSON.stringify(m).matchAll(/data-doc=\\"([^\\"]+)\\"/g)].map((x) => x[1]);
    for (const id of ids) assert.ok(DOCS[id], `${m.id}: falta el documento ${id}`);
    for (const p of m.practicas || []) for (const d of p.docs) assert.ok(DOCS[d], `${m.id}/${p.id}: falta ${d}`);
  }
});

test('las prácticas están bien formadas y sus respuestas son marcables o numéricas', () => {
  for (const m of MODULES) {
    const ids = new Set();
    for (const p of m.practicas || []) {
      assert.ok(!ids.has(p.id), `${m.id}: id repetido ${p.id}`);
      ids.add(p.id);
      assert.ok(p.titulo && p.enunciado && p.why && p.why.length > 30, `${m.id}/${p.id}`);
      if (p.tipo === 'numero') assert.ok(Number.isFinite(p.answer), `${m.id}/${p.id}`);
      else {
        assert.equal(p.tipo, 'marcar');
        const html = p.docs.map((d) => renderDoc(DOCS[d], { hot: true, sel: [], correctas: p.correctas })).join('');
        for (const c of p.correctas) assert.ok(html.includes(`data-hot="${c}"`), `${m.id}/${p.id}: no existe el campo ${c}`);
      }
    }
  }
});

test('las respuestas numéricas coinciden con los datos del caso', () => {
  const num = (mid, pid) => MODULES.find((m) => m.id === mid).practicas.find((p) => p.id === pid).answer;
  assert.equal(num('m1', 'p2'), RESUMEN.soportadoCuota);
  assert.equal(num('m3', 'p1'), 544.5);
  assert.equal(num('m5', 'p2'), SALDO_FINAL);
  assert.equal(num('m7', 'p1'), RESUMEN.devengadoCuota);
  assert.equal(num('m7', 'p2'), RESUMEN.resultado);
  assert.equal(num('m2', 'p1'), -42);
});

test('el ejercicio de la factura con errores: la cuota está realmente mal calculada', () => {
  const f = DOCS['F-ERR'].data;
  const t = totales(f);
  assert.equal(t.cuota, 400);
  assert.notEqual(t.cuota, 2000 * 0.21);
});

test('las páginas de práctica no regalan la respuesta (los ejercicios de cálculo no llevan fila de totales)', () => {
  for (const m of MODULES) for (const p of m.practicas || []) if (p.tipo === 'numero') {
    if (m.id === 'm12' && p.id === 'p2') continue; // aquí el saldo final del banco es un dato de partida, no la respuesta
    for (const d of p.docs) assert.ok(!DOCS[d].data?.pie || DOCS[d].tipo !== 'tabla', `${m.id}/${p.id}: ${d} muestra los totales`);
  }
});

test('ampliación: cifras de diario, mayor y conciliación coinciden con el caso', () => {
  const num = (mid, pid) => MODULES.find((m) => m.id === mid).practicas.find((p) => p.id === pid).answer;
  assert.equal(num('m10', 'p2'), 1815);
  assert.equal(num('m11', 'p1'), 4840 + 3025 + 1815);
  assert.equal(num('m11', 'p2'), 1815);
  assert.equal(num('m12', 'p1'), 19094.5);
  assert.equal(num('m12', 'p2'), Math.round((19094.5 - SALDO_FINAL) * 100) / 100);
  assert.equal(num('m12', 'p3'), 10);
  assert.equal(num('m13', 'p2'), RESUMEN.soportadoBase);
  for (const id of ['T-DIARIO-LIBRO', 'T-DIARIO-E2', 'T-DIARIO-COM', 'T-DIARIO-R2-ERR']) {
    const d = DOCS[id].data;
    const col = (i) => d.filas.reduce((a, r) => a + (typeof r[i] === 'number' ? r[i] : 0), 0);
    const n = d.cols.length;
    assert.equal(Math.round(col(n - 2) * 100), Math.round(col(n - 1) * 100), id + ': el asiento no cuadra');
  }
  const mayor = DOCS['T-MAYOR-430'].data.filas;
  assert.equal(mayor.reduce((a, r) => a + (r[2] || 0) - (r[3] || 0), 0), mayor.at(-1)[4]);
});
