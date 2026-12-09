import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TERMS, findTerms } from '../public/curso/glosario.js';
import { MODULES } from '../public/curso/modulos/index.js';

const textos = (txt) => findTerms(txt).map((h) => txt.slice(h.start, h.end));

test('detecta términos técnicos, con las expresiones largas primero', () => {
  assert.deepEqual(textos('El IVA soportado se resta del IVA repercutido.'), ['IVA soportado', 'IVA repercutido']);
  assert.deepEqual(textos('Real Decreto-ley 43/2026 y Real Decreto 238/2026'), ['Real Decreto-ley', 'Real Decreto']);
  assert.deepEqual(textos('Presenta el modelo 303 en la AEAT'), ['modelo 303', 'AEAT']);
  assert.deepEqual(textos('Talleres Ejemplo Anoia, S.L.'), ['S.L.']);
  assert.deepEqual(textos('Asesoría Modelo, S.L.P.'), ['S.L.P.']);
});

test('no marca palabras corrientes ni trozos de otras palabras', () => {
  assert.deepEqual(textos('La factura debe incluir la fecha y el domicilio, vía digital.'), []);
  assert.deepEqual(textos('Una pausa para la reflexión sobre la publicidad'), []); // "IA" dentro de palabras
  assert.deepEqual(textos('conciliar el banco'), ['conciliar']);
});

test('todas las definiciones tienen título y explicación clara', () => {
  for (const t of TERMS) {
    assert.ok(t.t && t.d.length > 20, t.t);
    assert.ok(t.d.length < 260, `${t.t}: definición demasiado larga`);
  }
});

test('el glosario cubre bien los módulos (hay muchas apariciones y todos los módulos tienen alguna)', () => {
  let total = 0;
  for (const m of MODULES) {
    const html = (m.lead + m.sections.map((s) => s.h + ' ' + s.html.replace(/<[^>]+>/g, ' ')).join(' '));
    const n = findTerms(html).length;
    assert.ok(n >= 3, `${m.id}: pocas palabras explicadas (${n})`);
    total += n;
  }
  assert.ok(total > 80, `total ${total}`);
});
