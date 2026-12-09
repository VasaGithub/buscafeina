// Lógica pura del curso (sin DOM): progreso, mezcla y código de copia.

export const emptyProgress = () => ({ v: 1, modules: {} });

const touch = (p, id, now, change) => {
  const prev = p.modules[id] || { done: false, answers: {}, updatedAt: 0 };
  return { ...p, modules: { ...p.modules, [id]: { ...prev, ...change(prev), updatedAt: now } } };
};

export const markDone = (p, id, now = Date.now()) => touch(p, id, now, () => ({ done: true }));

export const savePracticum = (p, data, done, now = Date.now()) => touch(p, 'practica', now, () => ({ data, done: Boolean(done) }));

export const saveAnswer = (p, id, q, choice, now = Date.now()) =>
  touch(p, id, now, (prev) => ({ answers: { ...prev.answers, [q]: choice } }));

/** Por módulo gana el cambio más reciente; si empatan, gana `a`. */
export function mergeProgress(a, b) {
  const modules = { ...a.modules };
  for (const [id, mb] of Object.entries(b.modules)) {
    const ma = modules[id];
    if (!ma || mb.updatedAt > ma.updatedAt) modules[id] = mb;
  }
  return { v: 1, modules };
}

export const percent = (p, total) =>
  total > 0 ? Math.round((Object.values(p.modules).filter((m) => m.done).length / total) * 100) : 0;

// --- código de copia: "CURSO1." + base64url(json) + "." + suma de control ---
const checksum = (s) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
};
const toB64 = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64 = (s) => {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
};

export function encodeCode(p) {
  const body = toB64(JSON.stringify(p));
  return `CURSO1.${body}.${checksum(body)}`;
}

export function decodeCode(raw) {
  const code = String(raw || '').trim();
  const bad = () => new Error('El código no es válido. Cópialo entero, tal como lo generó el curso.');
  const m = code.match(/^(CURSO\d+)\.([A-Za-z0-9_-]+)\.([a-z0-9]+)$/);
  if (!m) throw bad();
  if (m[1] !== 'CURSO1') throw new Error('Este código es de otra versión del curso (código de versión no compatible).');
  if (checksum(m[2]) !== m[3]) throw bad();
  try {
    const p = JSON.parse(fromB64(m[2]));
    if (p?.v !== 1 || typeof p.modules !== 'object') throw bad();
    return p;
  } catch {
    throw bad();
  }
}
