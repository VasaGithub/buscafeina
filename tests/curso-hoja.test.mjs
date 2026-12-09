import { test } from 'node:test';
import assert from 'node:assert/strict';
import { evaluar, corregirHoja, crudo, expandir, aCsv, textoCelda } from '../public/curso/hoja.js';
import { ESCENARIOS } from '../public/curso/escenarios/index.js';
import { AYUDA } from '../public/curso/practicum-data.js';
import { conHoja, hojaDe, hojaHecha, estadoDe } from '../public/curso/practicum-motor.js';

test('fórmulas: aritmética, rangos, SI, REDONDEAR, SUMAR.SI y errores', () => {
  const e = evaluar({ A1: 100, A2: '=A1*0,21', A3: '=SUMA(A1:A2)', A4: '=SI(A1>50;"Sí";"No")', A5: '=1/0', A6: '=REDONDEAR(A1/3;2)', A7: '=A7', A8: '=XX(1)', A9: '=(1+2)*3-4^2', A10: '=10%', B1: 'R', B2: 'S', B3: 'R', C1: 5, C2: 7, C3: 9, D1: '=SUMAR.SI(B1:B3;"R";C1:C3)', D2: '=A1+', D3: '="a"+1' });
  assert.equal(e.A2, 21); assert.equal(e.A3, 121); assert.equal(e.A4, 'Sí'); assert.equal(e.A5.err, '#DIV/0!');
  assert.equal(e.A6, 33.33); assert.equal(e.A7.err, '#CIRC!'); assert.equal(e.A8.err, '#NOMBRE?'); assert.equal(e.A9, -7);
  assert.equal(e.A10, 0.1); assert.equal(e.D1, 14); assert.ok(e.D2.err); assert.equal(e.D3.err, '#VALOR!');
});
test('rangos y formato español', () => {
  assert.deepEqual(expandir('B2:C3,E1'), ['B2', 'C2', 'B3', 'C3', 'E1']);
  assert.equal(textoCelda(1234.5), '1.234,50'); assert.equal(textoCelda(12), '12');
});

for (const e of ESCENARIOS) for (const h of e.hojas) {
  test(`${e.id}/${h.id}: la solución se acepta, vacía y a mano se rechazan`, () => {
    assert.ok(corregirHoja(h, h.solucion).ok, JSON.stringify(corregirHoja(h, h.solucion).fallos));
    assert.equal(corregirHoja(h, {}).ok, false);
    // el resultado escrito como número (sin fórmula) no vale
    const aMano = Object.fromEntries(h.checks.map((k) => [k.celda, k.valor]));
    const r = corregirHoja(h, { ...h.solucion, ...aMano });
    assert.equal(r.ok, false);
    // celdas bloqueadas no se pueden alterar con escritas
    const raw = crudo(h, { ...h.solucion, A1: 'hack' });
    assert.notEqual(raw.A1, 'hack');
  });
  test(`${e.id}/${h.id}: datos bien formados`, () => {
    assert.equal(h.pistas.length, 3);
    for (const k of h.ayudas) assert.ok(AYUDA[k], k);
    for (const c of Object.keys(h.solucion)) assert.ok(expandir(h.editable).includes(c), `${c} no editable`);
    assert.ok(aCsv(h, h.solucion).includes(';'));
  });
}

test('las hojas se guardan por empresa sin romper las tareas', () => {
  const d0 = { t: { d1: { status: 'ok' } } };
  const d = conHoja(d0, 'taller', 'h1', { raw: { D2: '=1' }, status: 'ok' });
  assert.ok(hojaHecha(d, 'taller', 'h1')); assert.equal(hojaHecha(d, 'taller', 'h2'), false);
  assert.deepEqual(estadoDe(d, 'taller'), { d1: { status: 'ok' } });
  assert.deepEqual(hojaDe(d, 'taller', 'h1').raw, { D2: '=1' });
});
