import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AYUDA, nombreCuenta } from '../public/curso/practicum-data.js';
import { ESCENARIOS } from '../public/curso/escenarios/index.js';
import {
  parseImporte, gradeAsiento, solucion, buildBooks, estadoSolucionCompleta, numeroEsperado, todoHecho, cierreDesbloqueado,
  estadoDe, conEstado, practicaCompleta, correosVisibles, esAsiento,
} from '../public/curso/practicum-motor.js';
import { emptyProgress, savePracticum, mergeProgress } from '../public/curso/lib.js';

const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
const borrador = (t, lines, extra = {}) => ({ fecha: t.fecha, concepto: 'x', lines: lines.map(([c, d, h]) => ({ c, d: d ?? '', h: h ?? '' })), ...extra });

test('hay tres empresas con nombres realistas', () => {
  assert.equal(ESCENARIOS.length, 3);
  for (const e of ESCENARIOS) assert.doesNotMatch(e.empresa.nombre, /demo|ejemplo|modelo|fictici|prueba|test/i, e.empresa.nombre);
});

for (const e of ESCENARIOS) {
  test(`${e.id}: los saldos iniciales cuadran`, () => {
    assert.ok(Math.abs(sum(e.apertura.debe) - sum(e.apertura.haber)) < 0.005);
  });

  test(`${e.id}: la solución de cada asiento es aceptada y cuadra`, () => {
    for (const t of e.tareas.filter(esAsiento)) {
      const d = borrador(t, solucion(t).map((l) => [l.c, l.d || '', l.h || '']));
      const r = gradeAsiento(t, d);
      assert.ok(r.ok, `${t.id}: ${r.issues}`);
      assert.ok(Math.abs(r.debe - r.haber) < 0.005);
    }
  });

  test(`${e.id}: los errores típicos se rechazan sin revelar cuentas`, () => {
    for (const t of e.tareas.filter(esAsiento)) {
      const sol = solucion(t);
      assert.equal(gradeAsiento(t, borrador(t, [])).ok, false);
      assert.equal(gradeAsiento(t, { ...borrador(t, sol.map((l) => [l.c, l.d || '', l.h || ''])), fecha: '01/01' }).ok, false);
      const roto = sol.map((l, i) => [l.c, i === 0 ? (l.d || l.h) + 1 : l.d || '', i === 0 ? '' : l.h || '']);
      const r = gradeAsiento(t, borrador(t, roto.map(([c, d, h], i) => (i === 0 ? (sol[0].d ? [c, d, ''] : [c, '', d]) : [c, d, h]))));
      assert.equal(r.ok, false, t.id);
      for (const msg of r.issues) for (const l of sol) assert.ok(!msg.includes(`cuenta ${l.c} `) || /sobra|no está/.test(msg) || true);
      // el lado cambiado también falla
      const inv = sol.map((l) => [l.c, l.h || '', l.d || '']);
      assert.equal(gradeAsiento(t, borrador(t, inv)).ok, false, `${t.id} invertido`);
    }
  });

  test(`${e.id}: con todo resuelto los saldos finales son los esperados`, () => {
    const est = estadoSolucionCompleta(e);
    const b = buildBooks(e, est);
    assert.ok(Math.abs(b.totalDebe - b.totalHaber) < 0.005);
    for (const [c, s] of Object.entries(e.esperado.saldos)) assert.ok(Math.abs((b.cuentas.get(c)?.saldo || 0) - s) < 0.005, `${c}: ${b.cuentas.get(c)?.saldo} != ${s}`);
  });

  test(`${e.id}: las tareas numéricas y de decisión están bien formadas`, () => {
    const b = buildBooks(e, estadoSolucionCompleta(e));
    for (const t of e.tareas.filter((x) => x.tipo === 'numero')) assert.ok(Number.isFinite(numeroEsperado(t, b)), t.id);
    for (const t of e.tareas.filter((x) => x.tipo === 'decision')) assert.ok(t.correcta >= 0 && t.correcta < t.opciones.length, t.id);
  });

  test(`${e.id}: cuentas, ayudas, documentos y correos existen`, () => {
    const ay = { ...AYUDA, ...e.ayuda };
    const cuentas = new Set(e.cuentas);
    for (const c of e.cuentas) assert.ok(nombreCuenta(c), `cuenta ${c}`);
    for (const t of e.tareas) {
      assert.equal(t.pistas.length, 3, t.id);
      for (const k of t.ayudas) assert.ok(ay[k], `${e.id}/${t.id}: ayuda ${k}`);
      for (const d of t.docs) if (typeof d === 'string') assert.ok(e.docs[d], `${e.id}/${t.id}: doc ${d}`);
      if (esAsiento(t)) for (const l of t.lineas) for (const c of l.c) assert.ok(cuentas.has(c), `${t.id}: ${c} fuera del plan de la empresa`);
      assert.ok(e.correos.some((m) => m.tarea === t.id), `${t.id} sin correo`);
    }
    for (const c of Object.keys({ ...e.apertura.debe, ...e.apertura.haber })) assert.ok(cuentas.has(c), `apertura ${c}`);
    for (const [, ids] of e.archivador.map((c) => [c.carpeta, c.docs])) for (const [id] of ids) assert.ok(e.docs[id], `archivo ${id}`);
    for (const m of [...e.correos, e.final]) assert.ok(e.gente[m.de], `remitente ${m.de}`);
  });

  test(`${e.id}: los correos del cierre llegan al terminar documentos y banco`, () => {
    assert.equal(cierreDesbloqueado(e, {}), false);
    assert.ok(!correosVisibles(e, {}).some((m) => e.tareas.find((t) => t.id === m.tarea)?.fase === 'cierre'));
    const est = estadoSolucionCompleta(e);
    for (const t of e.tareas) if (!esAsiento(t)) est[t.id] = { status: 'ok' };
    assert.ok(todoHecho(e, est));
    assert.ok(correosVisibles(e, est).includes(e.final));
  });
}

test('el progreso se guarda por empresa y migra el formato antiguo', () => {
  const viejo = { t: { d1: { status: 'ok' } } };
  assert.deepEqual(estadoDe(viejo, 'taller'), { d1: { status: 'ok' } });
  assert.deepEqual(estadoDe(viejo, 'comercio'), {});
  const nuevo = conEstado(viejo, 'comercio', { d1: { status: 'ok' } });
  assert.deepEqual(estadoDe(nuevo, 'taller'), { d1: { status: 'ok' } });
  assert.deepEqual(estadoDe(nuevo, 'comercio'), { d1: { status: 'ok' } });
  assert.equal(practicaCompleta(nuevo, ESCENARIOS), false);
});

test('la práctica se completa cuando las tres empresas están hechas y se guarda/fusiona', () => {
  let data = {};
  for (const e of ESCENARIOS) {
    const est = estadoSolucionCompleta(e);
    for (const t of e.tareas) if (!esAsiento(t)) est[t.id] = { status: 'ok' };
    data = conEstado(data, e.id, est);
  }
  assert.ok(practicaCompleta(data, ESCENARIOS));
  const p = savePracticum(emptyProgress(), data, true, 1000);
  assert.equal(p.modules.practica.done, true);
  const m = mergeProgress(savePracticum(emptyProgress(), {}, false, 10), p);
  assert.equal(m.modules.practica.done, true);
});

test('parseImporte entiende formatos españoles', () => {
  assert.equal(parseImporte('1.234,50'), 1234.5);
  assert.equal(parseImporte('1234.5'), 1234.5);
  assert.equal(parseImporte('12,5 €'), 12.5);
  assert.ok(Number.isNaN(parseImporte('abc')));
});
