import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TAREAS, APERTURA, ayuda, nombreCuenta, SALDO_EXTRACTO } from '../public/curso/practicum-data.js';
import { parseImporte, parseCuenta, gradeAsiento, solucion, buildBooks, estadoSolucionCompleta, numeroEsperado, todoHecho, cierreDesbloqueado } from '../public/curso/practicum.js';
import { RESUMEN, DOCS } from '../public/curso/casos.js';
import { emptyProgress, savePracticum, mergeProgress, percent } from '../public/curso/lib.js';

const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
const borrador = (t, lines, extra = {}) => ({ fecha: t.fecha, concepto: 'x', lines: lines.map(([c, d, h]) => ({ c, d: d ?? '', h: h ?? '' })), ...extra });
const sinTarea = (est, id) => Object.fromEntries(Object.entries(est).filter(([k]) => k !== id));

test('los saldos iniciales cuadran', () => {
  assert.equal(Math.round(sum(APERTURA.debe) * 100), Math.round(sum(APERTURA.haber) * 100));
});

test('importes y cuentas se leen como los escribiría una persona', () => {
  assert.equal(parseImporte('1.815,00'), 1815);
  assert.equal(parseImporte('1815'), 1815);
  assert.equal(parseImporte('94,5'), 94.5);
  assert.equal(parseImporte('94.5'), 94.5);
  assert.equal(parseImporte('1.815'), 1815);
  assert.ok(Number.isNaN(parseImporte('')));
  assert.equal(parseCuenta('572 Bancos'), '572');
  assert.equal(parseCuenta('4750'), '4750');
  assert.equal(parseCuenta('57'), null);
});

test('cada tarea está bien formada y sus ayudas existen', () => {
  const ids = new Set();
  for (const t of TAREAS) {
    assert.ok(!ids.has(t.id));
    ids.add(t.id);
    assert.equal(t.pistas.length, 3, t.id);
    assert.ok(t.why && t.titulo && t.resumen, t.id);
    for (const k of t.ayudas) assert.ok(ayuda[k], `${t.id}: falta la ayuda ${k}`);
    for (const d of t.docs) if (typeof d === 'string') assert.ok(DOCS[d], `${t.id}: falta el documento ${d}`);
    if (t.tipo === 'decision') assert.ok(t.correcta >= 0 && t.correcta < t.opciones.length);
    if (t.tipo === 'asiento') {
      const d = t.lineas.reduce((a, l) => a + (l.d || 0), 0);
      const h = t.lineas.reduce((a, l) => a + (l.h || 0), 0);
      assert.equal(Math.round(d * 100), Math.round(h * 100), `${t.id}: la solución no cuadra`);
      for (const l of t.lineas) for (const c of l.c) assert.ok(nombreCuenta(c), `${t.id}: cuenta ${c}`);
    }
  }
});

test('la solución de cada asiento se corrige como correcta', () => {
  for (const t of TAREAS.filter((x) => x.tipo === 'asiento')) {
    const r = gradeAsiento(t, borrador(t, solucion(t).map((l) => [l.c, l.d || '', l.h || ''])));
    assert.equal(r.ok, true, `${t.id}: ${r.issues}`);
  }
});

test('los fallos típicos se detectan sin dar la respuesta', () => {
  const d1 = TAREAS.find((t) => t.id === 'd1');
  // IVA en la cuenta equivocada (477 en vez de 472)
  let r = gradeAsiento(d1, borrador(d1, [['624', '450', ''], ['477', '94,5', ''], ['410', '', '544,5']]));
  assert.equal(r.ok, false);
  assert.ok(r.issues.some((i) => i.includes('IVA soportado')));
  assert.ok(!r.issues.join(' ').includes('472'));
  // no cuadra
  r = gradeAsiento(d1, borrador(d1, [['624', '450', ''], ['472', '94,5', ''], ['410', '', '500']]));
  assert.ok(r.issues.some((i) => i.startsWith('No cuadra')));
  // 400 en vez de 410 (es un servicio)
  r = gradeAsiento(d1, borrador(d1, [['624', '450', ''], ['472', '94,5', ''], ['400', '', '544,5']]));
  assert.equal(r.ok, false);
  // fecha equivocada y sin concepto
  r = gradeAsiento(d1, { fecha: '03/09', concepto: '', lines: solucion(d1).map((l) => ({ c: l.c, d: l.d || '', h: l.h || '' })) });
  assert.equal(r.issues.length, 2);
  // lado cambiado
  r = gradeAsiento(d1, borrador(d1, [['624', '', '450'], ['472', '94,5', ''], ['410', '544,5', '']]));
  assert.equal(r.ok, false);
  // vacío
  assert.equal(gradeAsiento(d1, borrador(d1, [])).ok, false);
});

test('los libros salen solos y cuadran con el caso del curso', () => {
  const b = buildBooks(sinTarea(estadoSolucionCompleta(), 'c3')); // antes de liquidar el IVA
  assert.equal(b.totalDebe, b.totalHaber);
  assert.equal(b.cuentas.get('572').saldo, SALDO_EXTRACTO);
  assert.equal(b.cuentas.get('430').saldo, 1815);
  assert.equal(b.cuentas.get('472').saldo, RESUMEN.soportadoCuota);
  assert.equal(-b.cuentas.get('477').saldo, RESUMEN.devengadoCuota);
  assert.equal(-b.cuentas.get('705').saldo, RESUMEN.devengadoBase);
  assert.equal(-b.cuentas.get('400').saldo, 10);
  assert.equal(-b.cuentas.get('410').saldo, 363);
});

test('tras liquidar, el IVA queda en la 4750 y las respuestas numéricas se deducen de los libros', () => {
  const b = buildBooks(estadoSolucionCompleta());
  assert.equal(b.cuentas.get('472').saldo, 0);
  assert.equal(b.cuentas.get('477').saldo, 0);
  assert.equal(-b.cuentas.get('4750').saldo, RESUMEN.resultado);
  const num = (id) => numeroEsperado(TAREAS.find((t) => t.id === id), b);
  assert.equal(num('c1'), 0);
  assert.equal(num('c2'), 10);
  assert.equal(num('c4'), b.totalHaber);
  assert.equal(b.asientos.length, 1 + TAREAS.filter((t) => t.tipo === 'asiento').length);
});

test('el cierre se desbloquea al terminar documentos y banco; la práctica, al terminarlo todo', () => {
  const est = estadoSolucionCompleta();
  const base = Object.fromEntries(Object.entries(est).filter(([k]) => !k.startsWith('c')));
  assert.equal(cierreDesbloqueado(base), false); // falta la decisión d4
  base.d4 = { status: 'ok' };
  assert.equal(cierreDesbloqueado(base), true);
  assert.equal(todoHecho(base), false);
  assert.equal(todoHecho({ ...est, d4: { status: 'ok' }, c1: { status: 'ok' }, c2: { status: 'ayuda' }, c4: { status: 'ok' } }), true);
});

test('el progreso de la práctica se guarda y se mezcla como el de un módulo', () => {
  const p = savePracticum(emptyProgress(), { t: { d1: { status: 'ok' } } }, false, 100);
  assert.equal(p.modules.practica.data.t.d1.status, 'ok');
  const q = savePracticum(emptyProgress(), { t: {} }, true, 200);
  assert.equal(mergeProgress(p, q).modules.practica.done, true);
  assert.equal(percent(q, 16), 6);
});
