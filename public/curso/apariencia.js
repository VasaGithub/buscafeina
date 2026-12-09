// Ajustes de apariencia: tema, tamaño de letra, contraste, espaciado y animaciones. Se guardan en el aparato.
export const KEY = 'curso:apariencia';
export const DEFAULTS = { tema: 'auto', tamano: 'normal', contraste: false, espaciado: false, sencilla: false, quieto: false };
export const TEMAS = ['auto', 'claro', 'oscuro'];
export const TAMANOS = { pequeno: 0.75, normal: 1, grande: 1.2, enorme: 1.4 };

export function normaliza(p) {
  const o = { ...DEFAULTS };
  if (p && typeof p === 'object') {
    if (TEMAS.includes(p.tema)) o.tema = p.tema;
    if (p.tamano in TAMANOS) o.tamano = p.tamano;
    for (const k of ['contraste', 'espaciado', 'sencilla', 'quieto']) if (typeof p[k] === 'boolean') o[k] = p[k];
  }
  return o;
}
export function cargar(storage = globalThis.localStorage) {
  try { return normaliza(JSON.parse(storage.getItem(KEY))); } catch { return { ...DEFAULTS }; }
}
export function guardar(p, storage = globalThis.localStorage) {
  try { storage.setItem(KEY, JSON.stringify(normaliza(p))); } catch { /* sin almacenamiento */ }
}
export const temaReal = (p, sistemaOscuro) => (p.tema === 'auto' ? (sistemaOscuro ? 'oscuro' : 'claro') : p.tema);

export function aplicar(p, root = document.documentElement, sistemaOscuro = false) {
  p = normaliza(p);
  root.dataset.tema = temaReal(p, sistemaOscuro);
  root.dataset.contraste = p.contraste ? 'alto' : 'normal';
  root.dataset.espaciado = p.espaciado ? 'amplio' : 'normal';
  root.dataset.letra = p.sencilla ? 'sencilla' : 'normal';
  root.dataset.movimiento = p.quieto ? 'reducido' : 'normal';
  root.style.setProperty('--fs', String(TAMANOS[p.tamano]));
}

// Se aplica al cargar y cuando el aparato cambia entre claro y oscuro.
export function iniciar(getPrefs) {
  const mq = globalThis.matchMedia?.('(prefers-color-scheme: dark)');
  const reaplicar = () => aplicar(getPrefs(), document.documentElement, Boolean(mq?.matches));
  mq?.addEventListener?.('change', reaplicar);
  reaplicar();
  return reaplicar;
}
