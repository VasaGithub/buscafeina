// Motor de la práctica (funciones puras, sin pantalla): corrección de asientos, libros y progreso.
import { nombreCuenta } from './practicum-data.js';
import { fmt } from './docs.js';

export const r2 = (n) => Math.round(n * 100) / 100;

export function parseImporte(raw) {
  let s = String(raw ?? '').trim().replace(/\s/g, '').replace('€', '').replace('−', '-');
  if (!s) return NaN;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}
export const parseCuenta = (raw) => { const m = String(raw ?? '').trim().match(/^(\d{3,4})(?!\d)/); return m ? m[1] : null; };
export const normFecha = (raw) => {
  const m = String(raw ?? '').trim().match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/);
  return m ? `${m[1].padStart(2, '0')}/${m[2].padStart(2, '0')}` : null;
};
const lado = (l) => (l.d !== undefined ? 'D' : 'H');
const importe = (l) => l.d ?? l.h;

/** Corrige el borrador de un asiento. No revela las cuentas: solo qué falla. */
export function gradeAsiento(t, draft) {
  const issues = [];
  if (normFecha(draft.fecha) !== t.fecha) issues.push('La fecha del asiento no es la del documento (usa el formato día/mes, por ejemplo 02/09).');
  if (!String(draft.concepto || '').trim()) issues.push('Escribe un concepto para el asiento.');
  const agg = new Map();
  let debe = 0;
  let haber = 0;
  let n = 0;
  for (const [i, l] of draft.lines.entries()) {
    if (![l.c, l.d, l.h].some((x) => String(x ?? '').trim())) continue;
    n++;
    const c = parseCuenta(l.c);
    const d = parseImporte(l.d);
    const h = parseImporte(l.h);
    if (!c) { issues.push(`Línea ${i + 1}: escribe el número de la cuenta (por ejemplo 572).`); continue; }
    if (!nombreCuenta(c)) { issues.push(`Línea ${i + 1}: la cuenta ${c} no está en el plan de esta práctica.`); continue; }
    const hasD = Number.isFinite(d) && d > 0;
    const hasH = Number.isFinite(h) && h > 0;
    if (hasD === hasH) { issues.push(`Línea ${i + 1}: pon el importe en el Debe o en el Haber, no en los dos ni en ninguno.`); continue; }
    const side = hasD ? 'D' : 'H';
    const key = `${c}|${side}`;
    agg.set(key, r2((agg.get(key) || 0) + (hasD ? d : h)));
    if (hasD) debe = r2(debe + d); else haber = r2(haber + h);
  }
  if (!n) issues.push('Todavía no has escrito ninguna línea del asiento.');
  else if (Math.abs(debe - haber) > 0.005) issues.push(`No cuadra: el Debe suma ${fmt(debe)} y el Haber ${fmt(haber)}.`);
  const used = new Set();
  for (const e of t.lineas) {
    const side = lado(e);
    const key = e.c.map((c) => `${c}|${side}`).find((k) => agg.has(k) && !used.has(k) && Math.abs(agg.get(k) - importe(e)) < 0.005);
    if (key) { used.add(key); continue; }
    const accountThere = [...agg.keys()].some((k) => e.c.includes(k.split('|')[0]));
    issues.push(accountThere ? `Hay una cuenta bien elegida para «${e.label}», pero el lado o el importe no es el correcto.` : `Falta la línea de «${e.label}».`);
  }
  for (const k of agg.keys()) if (!used.has(k) && !issues.some((x) => x.includes('lado o el importe'))) issues.push(`Sobra una línea: la cuenta ${k.split('|')[0]} no corresponde a este documento.`);
  return { ok: issues.length === 0, issues, debe, haber };
}

export const solucion = (t) => t.lineas.map((l) => ({ c: l.c[0], d: l.d ?? 0, h: l.h ?? 0 }));
const fechaOrden = (f) => { const [d, m] = f.split('/').map(Number); return m * 100 + d; };

export const esAsiento = (t) => t.tipo === 'asiento';
export const estaHecha = (est, id) => ['ok', 'ayuda'].includes(est?.[id]?.status);

/** Libros a partir de los asientos hechos: saldos de apertura + asientos por fecha. */
export function buildBooks(esc, estado = {}) {
  const ap = esc.apertura;
  const asientos = [{ n: 0, fecha: esc.aperturaFecha, concepto: 'Saldos iniciales', lines: [
    ...Object.entries(ap.debe).map(([c, d]) => ({ c, d, h: 0 })),
    ...Object.entries(ap.haber).map(([c, h]) => ({ c, d: 0, h })),
  ] }];
  esc.tareas.filter((t) => esAsiento(t) && estado[t.id]?.lines && estaHecha(estado, t.id))
    .map((t, i) => ({ t, i }))
    .sort((a, b) => fechaOrden(a.t.fecha) - fechaOrden(b.t.fecha) || a.i - b.i)
    .forEach(({ t }, k) => asientos.push({ n: k + 1, tarea: t.id, fecha: t.fecha, concepto: estado[t.id].concepto || t.titulo, lines: estado[t.id].lines }));
  const cuentas = new Map();
  for (const a of asientos) for (const l of a.lines) {
    if (!cuentas.has(l.c)) cuentas.set(l.c, { c: l.c, nombre: nombreCuenta(l.c), movs: [], sd: 0, sh: 0, saldo: 0 });
    const x = cuentas.get(l.c);
    x.sd = r2(x.sd + (l.d || 0)); x.sh = r2(x.sh + (l.h || 0)); x.saldo = r2(x.sd - x.sh);
    x.movs.push({ fecha: a.fecha, concepto: a.concepto, d: l.d || 0, h: l.h || 0, saldo: x.saldo });
  }
  const balance = [...cuentas.values()].sort((a, b) => a.c.localeCompare(b.c));
  return { asientos, cuentas, balance, totalDebe: r2(balance.reduce((s, x) => s + x.sd, 0)), totalHaber: r2(balance.reduce((s, x) => s + x.sh, 0)) };
}

/** Estado de una empresa con todas las tareas resueltas como en la solución. */
export function estadoSolucionCompleta(esc) {
  const est = {};
  for (const t of esc.tareas) {
    if (esAsiento(t)) est[t.id] = { status: 'ok', concepto: t.titulo, lines: solucion(t) };
  }
  return est;
}

/** Respuesta de las tareas numéricas, calculada con los libros de la alumna. */
export function numeroEsperado(t, books) {
  const saldo = (c) => books.cuentas.get(c)?.saldo || 0;
  const k = t.calc;
  if (k.tipo === 'dif') return r2(saldo(k.cuenta) - k.con);
  if (k.tipo === 'acreedor') return r2(-saldo(k.cuenta));
  if (k.tipo === 'deudor') return r2(saldo(k.cuenta));
  if (k.tipo === 'totalDebe') return books.totalDebe;
  throw new Error(`Cálculo desconocido: ${k.tipo}`);
}

export const faseCompleta = (esc, est, fase) => esc.tareas.filter((t) => t.fase === fase).every((t) => estaHecha(est, t.id));
export const cierreDesbloqueado = (esc, est) => faseCompleta(esc, est, 'documentos') && faseCompleta(esc, est, 'banco');
export const todoHecho = (esc, est) => esc.tareas.every((t) => estaHecha(est, t.id));
export const hechas = (esc, est) => esc.tareas.filter((t) => estaHecha(est, t.id)).length;

/** Correos que ya han llegado: los del cierre llegan al terminar documentos y banco; el último, al terminarlo todo. */
export function correosVisibles(esc, est) {
  const abierto = cierreDesbloqueado(esc, est);
  const lista = esc.correos.filter((m) => {
    if (!m.tarea) return true;
    const t = esc.tareas.find((x) => x.id === m.tarea);
    return t.fase !== 'cierre' || abierto;
  });
  if (todoHecho(esc, est)) lista.push(esc.final);
  const orden = (m) => { const [d, mo] = m.fecha.split('/').map(Number); return mo * 100000 + d * 1000 + Number(m.hora.replace(':', '')) / 10; };
  return lista.map((m, i) => ({ m, i })).sort((a, b) => orden(a.m) - orden(b.m) || a.i - b.i).map((x) => x.m);
}
export const tareaDe = (esc, mail) => (mail?.tarea ? esc.tareas.find((t) => t.id === mail.tarea) : null);
export const pendientes = (esc, est) => correosVisibles(esc, est).filter((m) => m.tarea && !estaHecha(est, m.tarea)).length;
export const direccion = (esc, clave) => esc.gente[clave]?.mail || `${clave}@${esc.dominio}`;
export const direccionPropia = (esc) => `contabilidad@${esc.dominio}`;

// ---- progreso guardado: data = { esc: { [id]: { t: { [tarea]: estado } } } } (antes: { t: {...} } solo para el taller) ----
export function estadoDe(data, id) {
  const e = data?.esc?.[id];
  if (e) return e.t || {};
  return id === 'taller' && data?.t ? data.t : {};
}
export function conEstado(data, id, t) {
  const { t: antiguo, ...resto } = data || {};
  const esc = { ...(resto.esc || {}) };
  if (antiguo && !esc.taller) esc.taller = { t: antiguo };
  esc[id] = { ...(esc[id] || {}), t };
  return { ...resto, esc };
}
export const practicaCompleta = (data, escenarios) => escenarios.every((e) => todoHecho(e, estadoDe(data, e.id)));

// ---- hojas de cálculo: data.esc[id].h[hojaId] = { raw: {celda: texto}, status: 'ok'|'ayuda' } ----
export const hojaDe = (data, id, hid) => data?.esc?.[id]?.h?.[hid] || {};
export const hojaHecha = (data, id, hid) => ['ok', 'ayuda'].includes(hojaDe(data, id, hid).status);
export function conHoja(data, id, hid, valor) {
  const base = conEstado(data, id, estadoDe(data, id));
  const e = base.esc[id];
  return { ...base, esc: { ...base.esc, [id]: { ...e, h: { ...(e.h || {}), [hid]: valor } } } };
}
