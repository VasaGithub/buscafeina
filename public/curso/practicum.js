// Práctica final: llevar la contabilidad de un mes completo. Motor (funciones puras) + pantalla.
import { TAREAS, CUENTAS, APERTURA, ayuda, nombreCuenta, SALDO_EXTRACTO } from './practicum-data.js';
import { renderDoc, fmt } from './docs.js';
import { DOCS } from './casos.js';

const r2 = (n) => Math.round(n * 100) / 100;
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- motor (sin DOM) ----------
export function parseImporte(raw) {
  let s = String(raw ?? '').trim().replace(/\s/g, '').replace('€', '').replace('−', '-');
  if (!s) return NaN;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}
export const parseCuenta = (raw) => { const m = String(raw ?? '').trim().match(/^(\d{3,4})(?!\d)/); return m ? m[1] : null; };
const normFecha = (raw) => {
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
    const key = e.c.map((c) => `${c}|${side}`).find((k) => agg.has(k) && Math.abs(agg.get(k) - importe(e)) < 0.005);
    if (key) { used.add(key); continue; }
    const accountThere = [...agg.keys()].some((k) => e.c.includes(k.split('|')[0]));
    issues.push(accountThere ? `Hay una cuenta bien elegida para «${e.label}», pero el lado o el importe no es el correcto.` : `Falta la línea de «${e.label}».`);
  }
  for (const k of agg.keys()) if (!used.has(k) && !issues.some((x) => x.includes('lado o el importe'))) issues.push(`Sobra una línea: la cuenta ${k.split('|')[0]} no corresponde a este documento.`);
  return { ok: issues.length === 0, issues, debe, haber };
}

export const solucion = (t) => t.lineas.map((l) => ({ c: l.c[0], d: l.d ?? 0, h: l.h ?? 0 }));
const fechaOrden = (f) => { const [d, m] = f.split('/').map(Number); return m * 100 + d; };

/** Libros a partir de los asientos hechos: apertura + asientos por fecha. */
export function buildBooks(estado = {}) {
  const asientos = [{ n: 0, fecha: '31/08', concepto: 'Saldos iniciales', lines: [
    ...Object.entries(APERTURA.debe).map(([c, d]) => ({ c, d, h: 0 })),
    ...Object.entries(APERTURA.haber).map(([c, h]) => ({ c, d: 0, h })),
  ] }];
  TAREAS.filter((t) => t.tipo === 'asiento' && estado[t.id]?.lines && ['ok', 'ayuda'].includes(estado[t.id].status))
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

export function estadoSolucionCompleta() {
  const est = {};
  for (const t of TAREAS) {
    if (t.tipo === 'asiento') est[t.id] = { status: 'ok', concepto: t.titulo, lines: solucion(t) };
  }
  return est;
}

/** Respuesta de las tareas numéricas, calculada con los libros actuales de la alumna. */
export function numeroEsperado(t, books) {
  if (t.id === 'c1') return r2((books.cuentas.get('572')?.saldo || 0) - SALDO_EXTRACTO);
  if (t.id === 'c2') return r2(-(books.cuentas.get('400')?.saldo || 0));
  if (t.id === 'c4') return books.totalDebe;
  return t.answer;
}

export const estaHecha = (est, id) => ['ok', 'ayuda'].includes(est[id]?.status);
export const faseCompleta = (est, fase) => TAREAS.filter((t) => t.fase === fase).every((t) => estaHecha(est, t.id));
export const cierreDesbloqueado = (est) => faseCompleta(est, 'documentos') && faseCompleta(est, 'banco');
export const todoHecho = (est) => TAREAS.every((t) => estaHecha(est, t.id));

// ---------- pantalla ----------
export const ui = { tab: 'tareas', open: null, drafts: {}, feedback: {}, pistas: {}, intentos: {}, mayor: '572' };

export const qm = (key) => {
  const a = ayuda[key];
  return a ? `<button type="button" class="qm" data-help="${esc(key)}" aria-label="Ayuda: ${esc(a[0])}">?</button>` : '';
};
const docHtml = (d) => `<div class="pr-doc">${renderDoc(typeof d === 'string' ? DOCS[d] : d)}</div>`;
const nuevoBorrador = () => ({ fecha: '', concepto: '', lines: [{ c: '', d: '', h: '' }, { c: '', d: '', h: '' }, { c: '', d: '', h: '' }], choice: null, value: '' });
const draft = (id) => (ui.drafts[id] ||= nuevoBorrador());
const FASES = { documentos: 'Documentos del mes', banco: 'Movimientos del banco', cierre: 'Cierre' };

function tareasHtml(est) {
  const hechas = TAREAS.filter((t) => estaHecha(est, t.id)).length;
  const bloqueado = !cierreDesbloqueado(est);
  const aviso = bloqueado ? '<p class="pr-aviso">El <b>cierre</b> se desbloquea cuando termines los documentos y los movimientos del banco.</p>' : '';
  return `<div class="pr-prog"><b>${hechas} de ${TAREAS.length} tareas</b><div class="bar" aria-hidden="true"><i style="width:${Math.round((hechas / TAREAS.length) * 100)}%"></i></div></div>${aviso}
  ${Object.entries(FASES).map(([fase, nombre]) => `<h3 class="pr-fase">${nombre}</h3><ul class="pr-lista">
    ${TAREAS.filter((t) => t.fase === fase).map((t) => {
      const e = est[t.id];
      const lock = fase === 'cierre' && bloqueado;
      const estado = lock ? ['lock', 'Bloqueada'] : e?.status === 'ok' ? ['ok', 'Hecha'] : e?.status === 'ayuda' ? ['ayuda', 'Con ayuda'] : ['pend', 'Pendiente'];
      return `<li><button type="button" class="pr-card ${estado[0]}" data-pr="open:${t.id}" ${lock ? 'disabled' : ''}><span class="pr-badge">${estado[1]}</span><span class="pr-t">${esc(t.titulo)}</span></button></li>`;
    }).join('')}</ul>`).join('')}`;
}

function lineasHtml(id, dr) {
  return `<table class="pr-tabla"><thead><tr><th>Cuenta ${qm('cuenta')}</th><th>Debe ${qm('debe')}</th><th>Haber ${qm('haber')}</th><th><span class="sr">Quitar</span></th></tr></thead><tbody>
  ${dr.lines.map((l, i) => `<tr><td><input class="pr-in" data-f="c" data-i="${i}" list="pr-cuentas" value="${esc(l.c)}" placeholder="p. ej. 572" aria-label="Cuenta, línea ${i + 1}" autocomplete="off"></td>
    <td><input class="pr-in num" data-f="d" data-i="${i}" inputmode="decimal" value="${esc(l.d)}" aria-label="Debe, línea ${i + 1}" autocomplete="off"></td>
    <td><input class="pr-in num" data-f="h" data-i="${i}" inputmode="decimal" value="${esc(l.h)}" aria-label="Haber, línea ${i + 1}" autocomplete="off"></td>
    <td><button type="button" class="pr-x" data-pr="del:${i}" aria-label="Quitar la línea ${i + 1}">×</button></td></tr>`).join('')}
  </tbody></table>
  <datalist id="pr-cuentas">${CUENTAS.map(([n, nm]) => `<option value="${n}">${esc(nm)}</option>`).join('')}</datalist>`;
}

function tareaHtml(t, est, books) {
  const e = est[t.id];
  const hecha = estaHecha(est, t.id);
  const fb = ui.feedback[t.id];
  const dr = draft(t.id);
  const intentos = ui.intentos[t.id] || 0;
  const npistas = ui.pistas[t.id] || 0;
  let form = '';
  if (hecha) {
    form = `<div class="pr-ok" role="status"><b>${e.status === 'ayuda' ? 'Contabilizado con la solución.' : '¡Correcto!'}</b><p>${t.why}</p>
      ${t.tipo === 'asiento' ? `<table class="pr-tabla ro"><thead><tr><th>Cuenta</th><th>Debe</th><th>Haber</th></tr></thead><tbody>${e.lines.map((l) => `<tr><td>${esc(l.c)} ${esc(nombreCuenta(l.c))}</td><td class="n">${l.d ? fmt(l.d) : ''}</td><td class="n">${l.h ? fmt(l.h) : ''}</td></tr>`).join('')}</tbody></table>` : ''}</div>`;
  } else if (t.tipo === 'asiento') {
    form = `<form class="pr-form" id="pr-form" onsubmit="return false">
      <div class="pr-fila"><div class="fld"><label>Fecha <input class="pr-in" data-f="fecha" value="${esc(dr.fecha)}" placeholder="dd/mm" autocomplete="off"></label> ${qm('fecha')}</div>
      <div class="fld grow"><label>Concepto <input class="pr-in" data-f="concepto" value="${esc(dr.concepto)}" placeholder="p. ej. Fra. T-2217 Transportes Demo" autocomplete="off"></label> ${qm('concepto')}</div></div>
      ${lineasHtml(t.id, dr)}
      <p class="pr-tot" id="pr-tot"></p>
      <p class="pr-botones"><button type="button" class="btn btn-soft" data-pr="add">Añadir línea ${qm('anadir')}</button></p></form>`;
  } else if (t.tipo === 'decision') {
    form = `<div class="pr-op" role="radiogroup" aria-label="¿Qué haces?">${t.opciones.map((o, i) => `<label class="pr-radio"><input type="radio" name="pr-ch" value="${i}" data-pr="choice:${i}" ${dr.choice === i ? 'checked' : ''}> <span>${esc(o)}</span></label>`).join('')}</div>`;
  } else {
    form = `<label class="pr-num">Tu respuesta, en euros: <input class="pr-in num" data-f="value" inputmode="decimal" value="${esc(dr.value)}" autocomplete="off"></label>`;
  }
  const acciones = hecha ? '' : `<p class="pr-botones"><button type="button" class="btn btn-primary" data-pr="check">Comprobar</button>
    <button type="button" class="btn btn-soft" data-pr="pista" ${npistas >= t.pistas.length ? 'disabled' : ''}>Dame una pista (${npistas}/${t.pistas.length}) ${qm('pistas')}</button>
    ${intentos >= 2 ? `<button type="button" class="btn btn-soft" data-pr="solucion">Ver la solución ${qm('solucion')}</button>` : ''}</p>`;
  const pistas = npistas ? `<ol class="pr-pistas">${t.pistas.slice(0, npistas).map((p) => `<li>${esc(p)}</li>`).join('')}</ol>` : '';
  const fbHtml = fb && !hecha ? `<div class="pr-fb" role="status"><b>${fb.ok ? 'Correcto' : 'Todavía no'}</b>${fb.issues?.length ? `<ul>${fb.issues.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}</div>` : '';
  return `<p><button type="button" class="btn btn-soft" data-pr="back">← Volver a las tareas</button></p>
  <h2 class="sec">${esc(t.titulo)} ${t.ayudas.map(qm).join(' ')}</h2>
  <p class="pr-resumen">${esc(t.resumen)}</p>
  ${t.docs.map(docHtml).join('')}
  <h3>Tu trabajo</h3>${form}${fbHtml}${pistas}${acciones}`;
}

const filas = (rows) => rows.join('');
function diarioHtml(books) {
  return `<h2 class="sec">Libro diario ${qm('libros')}</h2><p>Se rellena solo con los asientos que haces bien. Está ordenado por fechas.</p>
  <div class="pr-doc"><table class="pr-tabla ro"><thead><tr><th>Nº</th><th>Fecha</th><th>Cuenta</th><th>Debe</th><th>Haber</th></tr></thead><tbody>
  ${filas(books.asientos.map((a) => `<tr class="as-cab"><td>${a.n || ''}</td><td>${a.fecha}</td><td colspan="3"><b>${esc(a.concepto)}</b>${a.n === 0 ? ' ' + qm('apertura') : ''}</td></tr>${a.lines.map((l) => `<tr><td></td><td></td><td>${esc(l.c)} ${esc(nombreCuenta(l.c))}</td><td class="n">${l.d ? fmt(l.d) : ''}</td><td class="n">${l.h ? fmt(l.h) : ''}</td></tr>`).join('')}`))}
  </tbody></table></div>`;
}
function mayorHtml(books) {
  const cuentas = books.balance;
  if (!books.cuentas.has(ui.mayor)) ui.mayor = cuentas[0].c;
  const x = books.cuentas.get(ui.mayor);
  const saldo = (s) => `${fmt(Math.abs(s))} ${s >= 0 ? 'D' : 'A'}`;
  return `<h2 class="sec">Libro mayor ${qm('libros')}</h2><p>Elige una cuenta y verás todos sus movimientos y su saldo (D = deudor, A = acreedor).</p>
  <p><label>Cuenta: <select id="pr-mayor" data-pr-sel="mayor">${cuentas.map((c) => `<option value="${c.c}" ${c.c === ui.mayor ? 'selected' : ''}>${c.c} ${esc(c.nombre)}</option>`).join('')}</select></label></p>
  <div class="pr-doc"><table class="pr-tabla ro"><thead><tr><th>Fecha</th><th>Concepto</th><th>Debe</th><th>Haber</th><th>Saldo</th></tr></thead><tbody>
  ${x.movs.map((m) => `<tr><td>${m.fecha}</td><td>${esc(m.concepto)}</td><td class="n">${m.d ? fmt(m.d) : ''}</td><td class="n">${m.h ? fmt(m.h) : ''}</td><td class="n">${saldo(m.saldo)}</td></tr>`).join('')}
  </tbody><tfoot><tr><td></td><td><b>Totales</b></td><td class="n"><b>${fmt(x.sd)}</b></td><td class="n"><b>${fmt(x.sh)}</b></td><td class="n"><b>${saldo(x.saldo)}</b></td></tr></tfoot></table></div>`;
}
function balanceHtml(books) {
  const ok = Math.abs(books.totalDebe - books.totalHaber) < 0.005;
  return `<h2 class="sec">Balance de comprobación ${qm('balance')}</h2><p>Una fila por cuenta. Las sumas de Debe y de Haber tienen que ser iguales.</p>
  <div class="pr-doc"><table class="pr-tabla ro"><thead><tr><th>Cuenta</th><th>Suma Debe</th><th>Suma Haber</th><th>Saldo deudor</th><th>Saldo acreedor</th></tr></thead><tbody>
  ${books.balance.map((x) => `<tr><td>${x.c} ${esc(x.nombre)}</td><td class="n">${fmt(x.sd)}</td><td class="n">${fmt(x.sh)}</td><td class="n">${x.saldo > 0 ? fmt(x.saldo) : ''}</td><td class="n">${x.saldo < 0 ? fmt(-x.saldo) : ''}</td></tr>`).join('')}
  </tbody><tfoot><tr><td><b>Totales</b></td><td class="n"><b>${fmt(books.totalDebe)}</b></td><td class="n"><b>${fmt(books.totalHaber)}</b></td><td></td><td></td></tr></tfoot></table></div>
  <p class="pr-cuadra ${ok ? 'si' : 'no'}">${ok ? 'Cuadra: Debe y Haber suman lo mismo.' : 'No cuadra: Debe y Haber no coinciden.'}</p>`;
}
function repasoHtml() {
  return `<h2 class="sec">Repaso rápido</h2>
  <p>Aquí tienes lo esencial para hacer la práctica. Cada ejercicio tiene además sus propios «?».</p>
  <h3>Cómo se mueven las cuentas</h3>${docHtml('T-NATURALEZA')}
  <h3>Qué hacer con cada documento</h3>
  <ul><li><b>Factura recibida</b>: gasto (Debe), IVA soportado 472 (Debe), deuda con el acreedor 400/410 (Haber).</li>
  <li><b>Factura emitida</b>: cliente 430 (Debe), ingreso 7xx (Haber), IVA repercutido 477 (Haber).</li>
  <li><b>Cobro</b>: banco 572 (Debe), cliente 430 (Haber).</li>
  <li><b>Pago</b>: deuda 400/410 (Debe), banco 572 (Haber).</li>
  <li><b>Gasto del banco</b>: 626 (Debe), banco 572 (Haber).</li></ul>
  <h3>Las cuentas disponibles</h3>
  <div class="pr-doc"><table class="pr-tabla ro"><thead><tr><th>Cuenta</th><th>Nombre</th></tr></thead><tbody>${CUENTAS.map(([n, nm]) => `<tr><td>${n}</td><td>${esc(nm)}</td></tr>`).join('')}</tbody></table></div>
  <p>Más a fondo: <button class="btn btn-soft" type="button" data-go="m14">Planes contables</button> <button class="btn btn-soft" type="button" data-go="m15">Debe y Haber</button> <button class="btn btn-soft" type="button" data-go="m10">Libro diario</button> <button class="btn btn-soft" type="button" data-go="m11">Libro mayor</button> <button class="btn btn-soft" type="button" data-go="m12">Conciliación</button></p>`;
}

export function renderPracticum(data = {}) {
  const est = data.t || {};
  const books = buildBooks(est);
  const tab = ui.tab;
  const tabs = [['tareas', 'Tareas'], ['diario', 'Diario'], ['mayor', 'Mayor'], ['balance', 'Balance'], ['repaso', 'Repaso']];
  const t = ui.open ? TAREAS.find((x) => x.id === ui.open) : null;
  let cuerpo;
  if (tab === 'tareas') cuerpo = t ? tareaHtml(t, est, books) : tareasHtml(est);
  else if (tab === 'diario') cuerpo = diarioHtml(books);
  else if (tab === 'mayor') cuerpo = mayorHtml(books);
  else if (tab === 'balance') cuerpo = balanceHtml(books);
  else cuerpo = repasoHtml();
  const fin = todoHecho(est) ? finHtml(est) : '';
  return `<span class="chip">Práctica final · aprox. 60 min</span>
  <h1>Práctica final: lleva la contabilidad de un mes</h1>
  <p class="lead">Eres la encargada de la contabilidad de <b>Talleres Ejemplo Anoia, S.L.</b> (empresa ficticia). Es septiembre de 2026: te llegan facturas, el banco ha movido dinero y hay que cerrar el trimestre. Tú decides las cuentas y los importes de cada asiento. En cualquier momento, pulsa el botón <button type="button" class="qm" data-help="bandeja" aria-label="Ayuda">?</button> para ver una explicación.</p>
  ${fin}
  <nav class="pr-tabs" aria-label="Secciones de la práctica">${tabs.map(([k, n]) => `<button type="button" class="pr-tab ${k === tab ? 'on' : ''}" data-pr="tab:${k}" ${k === tab ? 'aria-current="page"' : ''}>${n}</button>`).join('')}</nav>
  <div class="pr-cuerpo">${cuerpo}</div>
  <p class="pr-pie"><button type="button" class="btn btn-soft" data-pr="reset">Empezar la práctica de cero</button></p>
  <div class="fuentes"><p>Todos los datos de esta práctica son ficticios. Los nombres de las cuentas son los del Plan General de Contabilidad (BOE). Es un ejercicio de aprendizaje: en un trabajo real, contrasta los criterios con tu asesor.</p></div>`;
}

function finHtml(est) {
  const ayuda_ = TAREAS.filter((t) => est[t.id]?.status === 'ayuda').length;
  const solas = TAREAS.length - ayuda_;
  return `<div class="pr-fin" role="status"><span class="chip ok">¡Práctica completada!</span><p>Has contabilizado un mes completo: ${solas} tareas resueltas por ti y ${ayuda_} con ayuda. Los libros están cuadrados, el banco conciliado y el IVA liquidado (1.186,50 € a ingresar). Revisa el «Balance» y el «Diario» como lo haría una gestoría.</p></div>`;
}

// ---------- eventos ----------
let helpBox = null;
function mostrarAyuda(btn) {
  const a = ayuda[btn.dataset.help];
  if (!a) return;
  if (!helpBox) {
    helpBox = document.createElement('div');
    helpBox.id = 'helpbox';
    helpBox.setAttribute('role', 'dialog');
    helpBox.hidden = true;
    document.body.append(helpBox);
  }
  helpBox.innerHTML = `<button type="button" class="hb-x" data-help-close aria-label="Cerrar la ayuda">×</button><b></b><div></div>`;
  helpBox.querySelector('b').textContent = a[0];
  helpBox.querySelector('div').innerHTML = a[1];
  helpBox.hidden = false;
  const r = btn.getBoundingClientRect();
  const w = helpBox.offsetWidth;
  helpBox.style.left = `${Math.min(Math.max(8, r.left + window.scrollX - 12), window.scrollX + document.documentElement.clientWidth - w - 8)}px`;
  helpBox.style.top = `${r.bottom + window.scrollY + 8}px`;
  helpBox.dataset.for = btn.dataset.help;
}
const cerrarAyuda = () => { if (helpBox) helpBox.hidden = true; };

function leerForm() {
  const t = TAREAS.find((x) => x.id === ui.open);
  if (!t) return;
  const dr = draft(t.id);
  document.querySelectorAll('#contenido .pr-in').forEach((el) => {
    const f = el.dataset.f;
    if (el.dataset.i !== undefined) dr.lines[+el.dataset.i][f] = el.value; else dr[f] = el.value;
  });
}
function totalesVivos() {
  const el = document.getElementById('pr-tot');
  if (!el) return;
  let d = 0; let h = 0;
  document.querySelectorAll('#pr-form tbody tr').forEach((tr) => {
    const a = parseImporte(tr.querySelector('[data-f="d"]').value);
    const b = parseImporte(tr.querySelector('[data-f="h"]').value);
    if (Number.isFinite(a)) d += a;
    if (Number.isFinite(b)) h += b;
  });
  d = r2(d); h = r2(h);
  const cuadra = d > 0 && Math.abs(d - h) < 0.005;
  el.className = `pr-tot ${cuadra ? 'si' : d || h ? 'no' : ''}`;
  el.innerHTML = `Debe: <b>${fmt(d)}</b> · Haber: <b>${fmt(h)}</b> · ${cuadra ? 'cuadra' : d || h ? 'no cuadra' : 'sin líneas'} ${qm('cuadre')}`;
}

/** ctx: { getData(): object, setData(next: object, done: boolean): void, rerender(): void } */
export function initPracticum(ctx) {
  const hecho = (t, patch) => {
    const data = ctx.getData();
    const est = { ...(data.t || {}), [t.id]: { ...(data.t?.[t.id] || {}), ...patch, intentos: ui.intentos[t.id] || 0 } };
    ctx.setData({ ...data, t: est }, todoHecho(est));
  };
  document.addEventListener('input', (e) => { if (e.target.classList?.contains('pr-in')) { leerForm(); totalesVivos(); } });
  document.addEventListener('change', (e) => { if (e.target.dataset?.prSel === 'mayor') { ui.mayor = e.target.value; ctx.rerender(); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarAyuda(); });
  window.addEventListener('resize', cerrarAyuda);
  document.addEventListener('click', (e) => {
    const h = e.target.closest('[data-help]');
    if (h) { e.preventDefault(); if (helpBox && !helpBox.hidden && helpBox.dataset.for === h.dataset.help) cerrarAyuda(); else mostrarAyuda(h); return; }
    if (!e.target.closest('#helpbox') || e.target.closest('[data-help-close]')) cerrarAyuda();
    const el = e.target.closest('[data-pr]');
    if (!el || !document.querySelector('#contenido .pr-cuerpo')) return;
    const [acc, arg] = el.dataset.pr.split(':');
    const t = TAREAS.find((x) => x.id === ui.open);
    if (acc !== 'choice') leerForm();
    if (acc === 'tab') { ui.tab = arg; ui.open = null; return ctx.rerender(true); }
    if (acc === 'open') { ui.tab = 'tareas'; ui.open = arg; return ctx.rerender(true); }
    if (acc === 'back') { ui.open = null; return ctx.rerender(true); }
    if (acc === 'add') { draft(ui.open).lines.push({ c: '', d: '', h: '' }); return ctx.rerender(); }
    if (acc === 'del') { const dr = draft(ui.open); dr.lines.splice(+arg, 1); if (!dr.lines.length) dr.lines.push({ c: '', d: '', h: '' }); return ctx.rerender(); }
    if (acc === 'choice') { draft(ui.open).choice = +arg; return; }
    if (acc === 'pista') { ui.pistas[t.id] = Math.min((ui.pistas[t.id] || 0) + 1, t.pistas.length); return ctx.rerender(); }
    if (acc === 'reset') {
      if (!window.confirm('¿Seguro? Se borrarán todos los asientos de la práctica.')) return;
      ui.drafts = {}; ui.feedback = {}; ui.pistas = {}; ui.intentos = {}; ui.open = null; ui.tab = 'tareas';
      ctx.setData({ t: {} }, false); return ctx.rerender();
    }
    if (acc === 'solucion' && t) {
      const books = buildBooks(ctx.getData().t || {});
      if (t.tipo === 'asiento') hecho(t, { status: 'ayuda', fecha: t.fecha, concepto: t.titulo, lines: solucion(t) });
      else if (t.tipo === 'decision') hecho(t, { status: 'ayuda', choice: t.correcta });
      else hecho(t, { status: 'ayuda', value: numeroEsperado(t, books) });
      return ctx.rerender();
    }
    if (acc === 'check' && t) {
      const dr = draft(t.id);
      const data = ctx.getData();
      let res;
      if (t.tipo === 'asiento') res = gradeAsiento(t, dr);
      else if (t.tipo === 'decision') res = dr.choice === null ? { ok: false, issues: ['Elige una opción.'] } : dr.choice === t.correcta ? { ok: true } : { ok: false, issues: ['Esa no es la mejor opción: piensa qué exige el Reglamento de facturación antes de emitir una factura.'] };
      else {
        const n = parseImporte(dr.value);
        const esp = numeroEsperado(t, buildBooks(data.t || {}));
        res = Number.isFinite(n) && Math.abs(n - esp) < 0.005 ? { ok: true } : { ok: false, issues: Number.isFinite(n) ? ['Esa cifra no coincide con lo que dicen tus libros. Revisa la pestaña indicada.'] : ['Escribe una cifra, por ejemplo 1.234,50.'] };
      }
      ui.feedback[t.id] = res;
      if (!res.ok) ui.intentos[t.id] = (ui.intentos[t.id] || 0) + 1;
      else if (t.tipo === 'asiento') hecho(t, { status: 'ok', fecha: t.fecha, concepto: dr.concepto.trim(), lines: dr.lines.filter((l) => parseCuenta(l.c)).map((l) => ({ c: parseCuenta(l.c), d: Number.isFinite(parseImporte(l.d)) ? parseImporte(l.d) : 0, h: Number.isFinite(parseImporte(l.h)) ? parseImporte(l.h) : 0 })) });
      else if (t.tipo === 'decision') hecho(t, { status: 'ok', choice: dr.choice });
      else hecho(t, { status: 'ok', value: parseImporte(dr.value) });
      return ctx.rerender();
    }
  });
}

export function afterRender() { totalesVivos(); }
