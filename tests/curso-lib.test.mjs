import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyProgress, markDone, saveAnswer, mergeProgress, encodeCode, decodeCode, percent } from '../public/curso/lib.js';

test('marcar módulo hecho y guardar respuestas no modifica el original', () => {
  const p0 = emptyProgress();
  const p1 = markDone(p0, 'm1', 100);
  const p2 = saveAnswer(p1, 'm1', 0, 2, 150);
  assert.deepEqual(p0, emptyProgress());
  assert.equal(p2.modules.m1.done, true);
  assert.equal(p2.modules.m1.answers[0], 2);
  assert.equal(p2.modules.m1.updatedAt, 150);
});

test('mezcla: por módulo gana el más reciente y se conservan los módulos de ambos', () => {
  const a = markDone(emptyProgress(), 'm1', 100);
  const b = saveAnswer(markDone(emptyProgress(), 'm1', 200), 'm1', 1, 0, 300);
  const c = markDone(emptyProgress(), 'm2', 50);
  const m = mergeProgress(mergeProgress(a, b), c);
  assert.equal(m.modules.m1.updatedAt, 300);
  assert.equal(m.modules.m1.answers[1], 0);
  assert.equal(m.modules.m2.done, true);
  assert.deepEqual(mergeProgress(a, a), a, 'mezclar con uno mismo no cambia nada');
});

test('porcentaje de módulos hechos', () => {
  let p = emptyProgress();
  assert.equal(percent(p, 8), 0);
  p = markDone(markDone(markDone(p, 'm1', 1), 'm2', 1), 'm3', 1);
  assert.equal(percent(p, 8), 38);
  assert.equal(percent(p, 0), 0);
});

test('código de copia: ida y vuelta, y rechaza códigos rotos', () => {
  const p = saveAnswer(markDone(emptyProgress(), 'm4', 10), 'm4', 0, 1, 20);
  const code = encodeCode(p);
  assert.match(code, /^CURSO1\./);
  assert.deepEqual(decodeCode(code), p);
  assert.deepEqual(decodeCode('  ' + code + '\n'), p, 'tolera espacios al pegar');
  assert.throws(() => decodeCode('hola'), /código/i);
  assert.throws(() => decodeCode(code.slice(0, -3)), /código/i);
  const tampered = code.replace(/.$/, (c) => (c === 'A' ? 'B' : 'A'));
  assert.throws(() => decodeCode(tampered), /código/i);
  assert.throws(() => decodeCode('CURSO2.' + code.slice(7)), /versión|código/i);
});
