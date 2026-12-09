import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normaliza, cargar, guardar, aplicar, temaReal, DEFAULTS, TAMANOS } from '../public/curso/apariencia.js';

const memoria = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };

test('valores desconocidos o dañados vuelven a los de serie', () => {
  assert.deepEqual(normaliza(null), DEFAULTS);
  assert.deepEqual(normaliza({ tema: 'rosa', tamano: 'gigante', contraste: 'si' }), DEFAULTS);
  assert.equal(normaliza({ tema: 'oscuro', tamano: 'grande', contraste: true }).tamano, 'grande');
});

test('se guarda y se recupera; un JSON roto no rompe nada', () => {
  const st = memoria();
  guardar({ tema: 'oscuro', quieto: true }, st);
  assert.equal(cargar(st).tema, 'oscuro');
  assert.equal(cargar(st).quieto, true);
  st.setItem('curso:apariencia', '{roto');
  assert.deepEqual(cargar(st), DEFAULTS);
});

test('el tema automático sigue al aparato', () => {
  assert.equal(temaReal({ tema: 'auto' }, true), 'oscuro');
  assert.equal(temaReal({ tema: 'auto' }, false), 'claro');
  assert.equal(temaReal({ tema: 'claro' }, true), 'claro');
});

test('aplicar escribe los atributos y la escala de letra', () => {
  const props = {};
  const root = { dataset: {}, style: { setProperty: (k, v) => { props[k] = v; } } };
  aplicar({ tema: 'oscuro', tamano: 'enorme', contraste: true, espaciado: true, sencilla: true, quieto: true }, root);
  assert.deepEqual(root.dataset, { tema: 'oscuro', contraste: 'alto', espaciado: 'amplio', letra: 'sencilla', movimiento: 'reducido' });
  assert.equal(props['--fs'], String(TAMANOS.enorme));
});
