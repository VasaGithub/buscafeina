import test from 'node:test';
import assert from 'node:assert/strict';
import { MODULES } from '../public/curso/modulos/index.js';

test('hay 15 módulos con ids únicos', () => {
  assert.equal(MODULES.length, 15);
  assert.equal(new Set(MODULES.map((m) => m.id)).size, 15);
  assert.deepEqual(MODULES.map((m) => m.id).slice(0, 5), ['m1', 'm9', 'm14', 'm15', 'm10']);
});

test('cada módulo tiene título, minutos, introducción, secciones y ejemplo', () => {
  for (const m of MODULES) {
    assert.ok(m.title && m.lead, `${m.id}: título e introducción`);
    assert.ok(m.minutes >= 20 && m.minutes <= 45, `${m.id}: minutos razonables`);
    assert.ok(m.sections.length >= 2 && m.sections.every((s) => s.h && s.html), `${m.id}: secciones`);
    assert.ok(m.example?.html, `${m.id}: ejemplo práctico`);
  }
});

test('cada pregunta tiene opciones, respuesta válida y explicación', () => {
  for (const m of MODULES) {
    assert.ok(m.quiz.length >= 3, `${m.id}: al menos 3 preguntas`);
    for (const [i, q] of m.quiz.entries()) {
      assert.ok(q.q && q.options.length >= 3, `${m.id} P${i + 1}: opciones`);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${m.id} P${i + 1}: respuesta válida`);
      assert.ok(q.why && q.why.length > 20, `${m.id} P${i + 1}: explicación`);
    }
  }
});

test('los módulos con normativa citan fuente oficial con fecha de comprobación', () => {
  for (const id of ['m1', 'm2', 'm9', 'm10', 'm11', 'm12', 'm14', 'm15']) {
    const m = MODULES.find((x) => x.id === id);
    assert.ok(m.sources.length >= 1, `${id}: fuentes`);
    for (const s of m.sources) {
      assert.match(s.url, /^https:\/\/(www\.boe\.es|sede\.agenciatributaria\.gob\.es)\//, `${id}: fuente oficial`);
      assert.match(s.checked, /^\d{4}-\d{2}-\d{2}$/, `${id}: fecha`);
    }
  }
});

test('no se afirman datos sin confirmar', () => {
  const todo = JSON.stringify(MODULES);
  assert.ok(!/6 de octubre de 2028/.test(todo), 'la fecha exacta de 2028 no está confirmada en el BOE');
  assert.ok(!/1 de julio de 2027/.test(todo) || /sustitu|anterior/i.test(todo), 'las fechas de 2027 están superadas');
});
