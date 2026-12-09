// Práctica: trabajas en una empresa. Pantalla (selector de empresas + oficina con correo, archivo y libros).
import { AYUDA, nombreCuenta, cuentasDe } from './practicum-data.js';
import { ESCENARIOS, escenario } from './escenarios/index.js';
import { renderDoc, fmt } from './docs.js';
import {
  parseImporte, parseCuenta, gradeAsiento, solucion, buildBooks, numeroEsperado, estadoDe, conEstado, estaHecha,
  cierreDesbloqueado, todoHecho, hechas, correosVisibles, tareaDe, pendientes, direccion, direccionPropia, practicaCompleta, r2,
  hojaDe, hojaHecha, conHoja,
} from './practicum-motor.js';
import { crudo, evaluar, textoCelda, esError, expandir, colName, corregirHoja, aCsv } from './hoja.js';

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const ui = { esc: null, tab: 'correo', open: null, drafts: {}, feedback: {}, pistas: {}, intentos: {}, mayor: '', hojas: {}, hojaFb: {}, hojaInt: {}, hojaPista: {} };
let AY = AYUDA;
let EMP = null; // empresa abierta
let ctxData = () => ({});

export const qm = (key) => {
  const a = AY[key];
  return a ? `<button type="button" class="qm" data-help="${esc(key)}" aria-label="Ayuda: ${esc(a[0])}">?</button>` : '';
};
const docHtml = (d) => {
  const spec = typeof d === 'string' ? EMP.docs[d] : d;
  return spec ? `<div class="pr-doc">${renderDoc(spec)}</div>` : '';
};
const key = (t) => `${EMP.id}:${t.id}`;
const nuevoBorrador = () => ({ fecha: '', concepto: '', lines: [{ c: '', d: '', h: '' }, { c: '', d: '', h: '' }, { c: '', d: '', h: '' }], choice: null, value: '' });
const draft = (t) => (ui.drafts[key(t)] ||= nuevoBorrador());
const inicial = (n) => n.trim()[0].toUpperCase();
const fechaLarga = (m) => `${m.fecha}/${EMP.anio} · ${m.hora}`;

// ---------- selector de empresas ----------
function selectorHtml(data) {
  const cards = ESCENARIOS.map((e) => {
    const est = estadoDe(data, e.id);
    const n = hechas(e, est);
    const total = e.tareas.length;
    const fin = todoHecho(e, est);
    return `<article class="pr-empresa"><div class="pr-emp-cab"><span class="of-logo" aria-hidden="true">${inicial(e.empresa.nombre)}</span><div><h2>${esc(e.empresa.nombre)}</h2>
      <p class="pr-sec">${esc(e.empresa.sector)} · ${esc(e.empresa.ciudad)} · ${esc(e.periodo)}</p></div></div>
      <p>${esc(e.resumen)}</p>
      <p class="pr-sec"><b>Con lo que te vas a encontrar:</b></p><ul class="pr-tags">${e.problemas.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      <p class="pr-sec">Hojas de Excel: ${e.hojas.filter((h) => hojaHecha(data, e.id, h.id)).length} de ${e.hojas.length}</p>
      <p class="pr-prog"><b>${fin ? 'Completada' : `${n} de ${total} tareas`}</b><span class="bar" aria-hidden="true"><i style="width:${Math.round((n / total) * 100)}%"></i></span></p>
      <p><button type="button" class="btn ${fin ? 'btn-soft' : 'btn-primary'}" data-pr="empresa:${e.id}">${fin ? 'Volver a entrar' : n ? 'Continuar' : 'Entrar en la empresa'}</button></p></article>`;
  }).join('');
  const hechasEmp = ESCENARIOS.filter((e) => todoHecho(e, estadoDe(data, e.id))).length;
  return `<div data-practica><span class="chip">Práctica final · ${ESCENARIOS.length} empresas</span>
  <h1>Práctica: trabaja en una empresa</h1>
  <p class="lead">Aquí no hay huecos que rellenar: eres la persona que lleva la contabilidad. Recibes encargos por correo, abres los documentos adjuntos, decides las cuentas y los importes de cada asiento, y compruebas tus libros. Cada empresa tiene un negocio y unos problemas distintos, y no se resuelven igual. Pulsa <button type="button" class="qm" data-help="bandeja" aria-label="Ayuda: la bandeja">?</button> en cualquier momento para ver una explicación.</p>
  <p><b>${hechasEmp} de ${ESCENARIOS.length} empresas completadas.</b> Puedes hacerlas en el orden que quieras; el curso se da por terminado cuando completes las tres.</p>
  <div class="pr-empresas">${cards}</div>
  <div class="fuentes"><p>Todos los datos de estas prácticas son ficticios. Los nombres de las cuentas son los del Plan General de Contabilidad (BOE). Es un ejercicio de aprendizaje: en un trabajo real, contrasta los criterios con tu asesor.</p></div></div>`;
}

// ---------- oficina ----------
const ESTADOS = { ok: 'Hecha', ayuda: 'Con ayuda', pend: 'Pendiente', info: 'Informativo' };

function lineasHtml(dr) {
  return `<table class="pr-tabla"><thead><tr><th>Cuenta ${qm('cuenta')}</th><th>Debe ${qm('debe')}</th><th>Haber ${qm('haber')}</th><th><span class="sr">Quitar</span></th></tr></thead><tbody>
  ${dr.lines.map((l, i) => `<tr><td><input class="pr-in" data-f="c" data-i="${i}" list="pr-cuentas" value="${esc(l.c)}" placeholder="p. ej. 572" aria-label="Cuenta, línea ${i + 1}" autocomplete="off"></td>
    <td><input class="pr-in num" data-f="d" data-i="${i}" inputmode="decimal" value="${esc(l.d)}" aria-label="Debe, línea ${i + 1}" autocomplete="off"></td>
    <td><input class="pr-in num" data-f="h" data-i="${i}" inputmode="decimal" value="${esc(l.h)}" aria-label="Haber, línea ${i + 1}" autocomplete="off"></td>
    <td><button type="button" class="pr-x" data-pr="del:${i}" aria-label="Quitar la línea ${i + 1}">×</button></td></tr>`).join('')}
  </tbody></table>
  <datalist id="pr-cuentas">${cuentasDe(EMP.cuentas).map(([n, nm]) => `<option value="${n}">${esc(nm)}</option>`).join('')}</datalist>`;
}

function trabajoHtml(t, est, mail) {
  const e = est[t.id];
  const hecha = estaHecha(est, t.id);
  const fb = ui.feedback[key(t)];
  const dr = draft(t);
  const intentos = ui.intentos[key(t)] || 0;
  const npistas = ui.pistas[key(t)] || 0;
  const de = EMP.gente[mail.de];
  let form = '';
  if (hecha) {
    const respuesta = t.tipo === 'asiento' ? `Hecho: contabilizado con fecha ${t.fecha}.`
      : t.tipo === 'decision' ? `Mi decisión: «${t.opciones[e.choice]}».` : `Mi respuesta: ${fmt(e.value)} €.`;
    form = `<div class="pr-ok" role="status"><b>${e.status === 'ayuda' ? 'Contabilizado con la solución.' : '¡Correcto!'}</b><p>${t.why}</p>
      ${t.tipo === 'asiento' ? `<table class="pr-tabla ro"><thead><tr><th>Cuenta</th><th>Debe</th><th>Haber</th></tr></thead><tbody>${e.lines.map((l) => `<tr><td>${esc(l.c)} ${esc(nombreCuenta(l.c))}</td><td class="n">${l.d ? fmt(l.d) : ''}</td><td class="n">${l.h ? fmt(l.h) : ''}</td></tr>`).join('')}</tbody></table>` : ''}</div>
      <div class="of-hilo"><div class="of-yo-msg"><b>Tú</b> <small>a ${esc(de.nombre)}</small><p>${esc(respuesta)}</p></div>
      ${mail.resp ? `<div class="of-otro"><b>${esc(de.nombre)}</b> <small>${esc(de.rol)}</small><p>${esc(mail.resp)}</p></div>` : ''}</div>`;
  } else if (t.tipo === 'asiento') {
    form = `<form class="pr-form" id="pr-form" onsubmit="return false">
      <div class="pr-fila"><div class="fld"><label>Fecha <input class="pr-in" data-f="fecha" value="${esc(dr.fecha)}" placeholder="dd/mm" autocomplete="off"></label> ${qm('fecha')}</div>
      <div class="fld grow"><label>Concepto <input class="pr-in" data-f="concepto" value="${esc(dr.concepto)}" placeholder="p. ej. Fra. nº 123 Nombre del proveedor" autocomplete="off"></label> ${qm('concepto')}</div></div>
      ${lineasHtml(dr)}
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
  const pistas = npistas && !hecha ? `<ol class="pr-pistas">${t.pistas.slice(0, npistas).map((p) => `<li>${esc(p)}</li>`).join('')}</ol>` : '';
  const fbHtml = fb && !hecha ? `<div class="pr-fb" role="status"><b>${fb.ok ? 'Correcto' : 'Todavía no'}</b>${fb.issues?.length ? `<ul>${fb.issues.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}</div>` : '';
  return `<section class="of-erp"><div class="of-erp-barra"><b>Programa de contabilidad</b> · ${esc(t.titulo)} ${t.ayudas.map(qm).join(' ')}</div>
    <div class="of-erp-cuerpo"><p class="pr-resumen"><b>Tu encargo:</b> ${esc(t.resumen)}</p>${form}${fbHtml}${pistas}${acciones}</div></section>`;
}

function correoSeleccionado(est) {
  const mails = correosVisibles(EMP, est);
  const abierto = ui.open && mails.some((m) => m.id === ui.open) ? ui.open : null;
  const pend = mails.find((m) => m.tarea && !estaHecha(est, m.tarea));
  const selId = abierto || pend?.id || mails[0].id;
  return { mails, abierto, m: mails.find((x) => x.id === selId) };
}

function correoHtml(est) {
  const { mails, abierto, m } = correoSeleccionado(est);
  const t = tareaDe(EMP, m);
  const n = hechas(EMP, est);
  const total = EMP.tareas.length;
  const bloqueado = !cierreDesbloqueado(EMP, est);
  const lista = mails.map((x) => {
    const tx = tareaDe(EMP, x);
    const estado = !tx ? 'info' : est[tx.id]?.status === 'ok' ? 'ok' : est[tx.id]?.status === 'ayuda' ? 'ayuda' : 'pend';
    const de = EMP.gente[x.de];
    return `<li><button type="button" class="of-mail ${estado} ${x.id === m.id ? 'on' : ''}" data-pr="open:${x.id}">
      <span class="of-av" style="background:${de.color}" aria-hidden="true">${inicial(de.nombre)}</span>
      <span class="of-mail-t"><span class="of-mail-de">${esc(de.nombre)} <small>${x.fecha}</small></span><span class="of-mail-as">${esc(x.asunto)}</span></span>
      <span class="pr-badge">${ESTADOS[estado]}</span></button></li>`;
  }).join('');
  const de = EMP.gente[m.de];
  const adj = t && t.docs.length ? `<div class="of-adjs"><b>Adjuntos (${t.docs.length})</b>${t.docs.map(docHtml).join('')}</div>` : '';
  return `<div class="of-correo ${abierto ? 'abierto' : ''}">
    <aside class="of-lista" aria-label="Bandeja de entrada">
      <div class="pr-prog"><b>${n} de ${total} encargos hechos</b><span class="bar" aria-hidden="true"><i style="width:${Math.round((n / total) * 100)}%"></i></span></div>
      <ul>${lista}</ul>
      ${bloqueado ? '<p class="pr-aviso">Cuando termines los documentos y los movimientos del banco, llegarán los correos del cierre.</p>' : ''}
    </aside>
    <section class="of-lectura" aria-label="Correo abierto">
      <p class="of-volver"><button type="button" class="btn btn-soft" data-pr="back">← Volver a la bandeja</button></p>
      <article class="of-msg">
        <header class="of-msg-cab"><span class="of-av grande" style="background:${de.color}" aria-hidden="true">${inicial(de.nombre)}</span>
          <div><b>${esc(de.nombre)}</b> <small>· ${esc(de.rol)}</small><br><small>De: ${esc(direccion(EMP, m.de))}<br>Para: ${esc(direccionPropia(EMP))}<br>${esc(fechaLarga(m))}</small></div></header>
        <h2 class="sec">${esc(m.asunto)}</h2>
        <div class="of-cuerpo">${m.cuerpo}</div>
        ${adj}
      </article>
      ${t ? trabajoHtml(t, est, m) : ''}
    </section></div>`;
}

function archivoHtml() {
  return `<h2 class="sec">Archivo de documentos</h2><p>Aquí están todos los documentos de la empresa, ordenados por carpetas. Pulsa uno para abrirlo.</p>
  ${EMP.archivador.map((c) => `<details class="of-carpeta" open><summary><b>${esc(c.carpeta)}</b> <small>(${c.docs.length})</small></summary>
    ${c.docs.map(([id, label]) => `<details class="of-doc"><summary>${esc(label)}</summary>${docHtml(id)}</details>`).join('')}</details>`).join('')}`;
}

function diarioHtml(books) {
  return `<h2 class="sec">Libro diario ${qm('libros')}</h2><p>Se rellena solo con los asientos que haces bien. Está ordenado por fechas.</p>
  <div class="pr-doc"><table class="pr-tabla ro"><thead><tr><th>Nº</th><th>Fecha</th><th>Cuenta</th><th>Debe</th><th>Haber</th></tr></thead><tbody>
  ${books.asientos.map((a) => `<tr class="as-cab"><td>${a.n || ''}</td><td>${a.fecha}</td><td colspan="3"><b>${esc(a.concepto)}</b>${a.n === 0 ? ' ' + qm('apertura') : ''}</td></tr>${a.lines.map((l) => `<tr><td></td><td></td><td>${esc(l.c)} ${esc(nombreCuenta(l.c))}</td><td class="n">${l.d ? fmt(l.d) : ''}</td><td class="n">${l.h ? fmt(l.h) : ''}</td></tr>`).join('')}`).join('')}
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
function manualHtml() {
  return `<h2 class="sec">Manual del puesto</h2>
  <p>Resumen para consultar mientras trabajas. Cada ejercicio tiene además sus propios «?».</p>
  <h3>Esta empresa</h3>${EMP.manual}
  <h3>Qué hacer con cada documento</h3>
  <ul><li><b>Factura recibida</b>: gasto o compra (Debe), IVA soportado 472 (Debe), deuda con el proveedor o acreedor (Haber).</li>
  <li><b>Factura emitida</b>: cliente 430 (Debe), ingreso (Haber), IVA repercutido 477 (Haber).</li>
  <li><b>Cobro</b>: banco 572 (Debe), cliente 430 (Haber). <b>Pago</b>: deuda (Debe), banco 572 (Haber).</li>
  <li><b>Gasto sin IVA</b> (comisión, tasa, seguro): gasto (Debe), banco (Haber).</li></ul>
  <h3>Las cuentas de esta empresa</h3>
  <div class="pr-doc"><table class="pr-tabla ro"><thead><tr><th>Cuenta</th><th>Nombre</th></tr></thead><tbody>${cuentasDe(EMP.cuentas).map(([n, nm]) => `<tr><td>${n}</td><td>${esc(nm)}</td></tr>`).join('')}</tbody></table></div>
  <p>Más a fondo: <button class="btn btn-soft" type="button" data-go="m14">Planes contables</button> <button class="btn btn-soft" type="button" data-go="m15">Debe y Haber</button> <button class="btn btn-soft" type="button" data-go="m10">Libro diario</button> <button class="btn btn-soft" type="button" data-go="m11">Libro mayor</button> <button class="btn btn-soft" type="button" data-go="m12">Conciliación</button></p>`;
}

function oficinaHtml(est) {
  const books = buildBooks(EMP, est);
  const tabs = [['correo', 'Correo'], ['archivo', 'Archivo'], ['diario', 'Diario'], ['mayor', 'Mayor'], ['balance', 'Balance'], ['excel', 'Excel'], ['manual', 'Manual']];
  const np = pendientes(EMP, est);
  const cuerpo = ui.tab === 'correo' ? correoHtml(est) : ui.tab === 'archivo' ? archivoHtml()
    : ui.tab === 'diario' ? diarioHtml(books) : ui.tab === 'mayor' ? mayorHtml(books) : ui.tab === 'balance' ? balanceHtml(books) : ui.tab === 'excel' ? excelHtml() : manualHtml();
  const ok = EMP.tareas.filter((t) => est[t.id]?.status === 'ok').length;
  const fin = todoHecho(EMP, est) ? `<div class="pr-fin" role="status"><span class="chip ok">¡Empresa completada!</span><p>Has contabilizado ${EMP.tareas.length} encargos de ${esc(EMP.empresa.nombre)}: ${ok} resueltos por ti y ${EMP.tareas.length - ok} con ayuda. Puedes revisar el Diario y el Balance como lo haría una gestoría, o probar otra empresa.</p></div>` : '';
  return `<div class="of pr-cuerpo" data-practica><div class="of-barra"><span class="of-logo" aria-hidden="true">${inicial(EMP.empresa.nombre)}</span>
    <div class="of-barra-t"><b>${esc(EMP.empresa.nombre)}</b><small>Intranet · ${esc(EMP.periodo)} · cierre del ${esc(EMP.cierre)}</small></div>
    <span class="of-yo">Tú · Contabilidad</span>
    <button type="button" class="btn btn-soft" data-pr="salir">Cambiar de empresa</button></div>
  ${fin}
  <nav class="pr-tabs" aria-label="Secciones de la oficina">${tabs.map(([k, n]) => `<button type="button" class="pr-tab ${k === ui.tab ? 'on' : ''}" data-pr="tab:${k}" ${k === ui.tab ? 'aria-current="page"' : ''}>${n}${k === 'correo' && np ? `<span class="pr-n" aria-label="${np} encargos pendientes">${np}</span>` : ''}</button>`).join('')}</nav>
  <div class="pr-vista">${cuerpo}</div>
  <p class="pr-pie"><button type="button" class="btn btn-soft" data-pr="reset">Empezar esta empresa de cero</button></p>
  <div class="fuentes"><p>Todos los datos son ficticios. Los nombres de las cuentas son los del Plan General de Contabilidad (BOE). Es un ejercicio de aprendizaje: en un trabajo real, contrasta los criterios con tu asesor.</p></div></div>`;
}


// ---------- hojas de cálculo ----------
const hk = (h) => `${EMP.id}:${h.id}`;
const escritasDe = (h) => (ui.hojas[hk(h)] ||= { ...(hojaDe(ctxData(), EMP.id, h.id).raw || {}) });
const celdaTxt = (v) => (v === '' ? '' : textoCelda(v));

function hojaHtml(h) {
  const hecha = hojaHecha(ctxData(), EMP.id, h.id);
  const est = hojaDe(ctxData(), EMP.id, h.id);
  const escritas = escritasDe(h);
  const ev = evaluar(crudo(h, escritas));
  const ed = new Set(expandir(h.editable));
  const ncols = Math.max(...h.filas.map((f) => f.length));
  const fb = ui.hojaFb[hk(h)];
  const np = ui.hojaPista[hk(h)] || 0;
  const intentos = ui.hojaInt[hk(h)] || 0;
  const cab = `<tr><th class="hn"></th>${Array.from({ length: ncols }, (_, c) => `<th class="hn">${colName(c)}</th>`).join('')}</tr>`;
  const filas = h.filas.map((fila, r) => `<tr><th class="hn">${r + 1}</th>${Array.from({ length: ncols }, (_, c) => {
    const a = `${colName(c)}${r + 1}`;
    const v = ev.__get(a);
    const cls = `hc ${r === 0 ? 'hh' : ''} ${typeof v === 'number' ? 'n' : ''} ${esError(v) ? 'err' : ''}`;
    if (ed.has(a)) return `<td class="${cls} ed"><input data-hc="${a}" value="${esc(celdaTxt(v))}" aria-label="Celda ${a}" autocomplete="off" spellcheck="false"></td>`;
    return `<td class="${cls} lock" data-hv="${a}">${esc(celdaTxt(v))}</td>`;
  }).join('')}</tr>`).join('');
  return `<section class="of-erp hoja" data-h="${h.id}"><div class="of-erp-barra"><b>Hoja de cálculo</b> · ${esc(h.titulo)} ${h.ayudas.map(qm).join(' ')}</div>
    <div class="of-erp-cuerpo"><p class="pr-resumen"><b>Tu encargo:</b> ${esc(h.resumen)}</p>
    <p class="hf"><b data-hf-ref>—</b> <span data-hf-txt>Pulsa una celda blanca para escribir. Las celdas grises no se pueden cambiar.</span></p>
    <div class="hscroll"><table class="hoja-t"><thead>${cab}</thead><tbody>${filas}</tbody></table></div>
    ${hecha ? `<div class="pr-ok" role="status"><b>${est.status === 'ayuda' ? 'Resuelta con la solución.' : '¡Correcto!'}</b><p>${h.why}</p></div>` : ''}
    ${fb && !hecha ? `<div class="pr-fb" role="status"><b>Todavía no</b><ul>${fb.fallos.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
    ${np && !hecha ? `<ol class="pr-pistas">${h.pistas.slice(0, np).map((p) => `<li>${esc(p)}</li>`).join('')}</ol>` : ''}
    <p class="pr-botones">${hecha ? '' : `<button type="button" class="btn btn-primary" data-pr="hcheck:${h.id}">Comprobar</button>
      <button type="button" class="btn btn-soft" data-pr="hpista:${h.id}" ${np >= h.pistas.length ? 'disabled' : ''}>Dame una pista (${np}/${h.pistas.length})</button>
      ${intentos >= 2 ? `<button type="button" class="btn btn-soft" data-pr="hsol:${h.id}">Ver la solución</button>` : ''}`}
      <button type="button" class="btn btn-soft" data-pr="hcsv:${h.id}">Descargar para abrir en Excel (.csv)</button>
      <button type="button" class="btn btn-soft" data-pr="hreset:${h.id}">Borrar lo escrito</button></p></div></section>`;
}
function excelHtml() {
  const hechas_ = EMP.hojas.filter((h) => hojaHecha(ctxData(), EMP.id, h.id)).length;
  return `<h2 class="sec">Hojas de cálculo de la empresa</h2>
  <p>Una parte del trabajo contable se hace en Excel (o en LibreOffice Calc). Aquí tienes hojas como las de una oficina: escribe <b>fórmulas</b> en las celdas blancas, que empiezan por <b>=</b>, y comprueba el resultado. Las fórmulas están en español (SUMA, SI…), con punto y coma entre argumentos y coma decimal. <button type="button" class="qm" data-help="excel-formula" aria-label="Ayuda: fórmulas">?</button></p>
  <p><b>${hechas_} de ${EMP.hojas.length} hojas resueltas.</b></p>
  ${EMP.hojas.map(hojaHtml).join('')}`;
}
function refrescarHoja(h, cont) {
  const ev = evaluar(crudo(h, escritasDe(h)));
  cont.querySelectorAll('[data-hv]').forEach((el) => { const v = ev.__get(el.dataset.hv); el.textContent = celdaTxt(v); el.classList.toggle('err', esError(v)); el.classList.toggle('n', typeof v === 'number'); });
  cont.querySelectorAll('input[data-hc]').forEach((el) => { if (el !== document.activeElement) { const v = ev.__get(el.dataset.hc); el.value = celdaTxt(v); el.parentElement.classList.toggle('err', esError(v)); } });
}
const hojaDeEl = (el) => { const cont = el.closest('.hoja'); return cont && EMP ? { cont, h: EMP.hojas.find((x) => x.id === cont.dataset.h) } : {}; };

export function renderPracticum(data = {}) {
  EMP = ui.esc ? escenario(ui.esc) : null;
  AY = { ...AYUDA, ...(EMP?.ayuda || {}) };
  if (!EMP) { ui.esc = null; return selectorHtml(data); }
  return oficinaHtml(estadoDe(data, EMP.id));
}

// ---------- eventos ----------
let helpBox = null;
function mostrarAyuda(btn) {
  const a = AY[btn.dataset.help];
  if (!a) return;
  if (!helpBox) {
    helpBox = document.createElement('div');
    helpBox.id = 'helpbox';
    helpBox.setAttribute('role', 'dialog');
    helpBox.hidden = true;
    document.body.append(helpBox);
  }
  helpBox.innerHTML = '<button type="button" class="hb-x" data-help-close aria-label="Cerrar la ayuda">×</button><b></b><div></div>';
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

const tareaAbierta = () => {
  if (!EMP) return null;
  const est = estadoDe(ctxData(), EMP.id);
  return tareaDe(EMP, correoSeleccionado(est).m);
};

function leerForm() {
  const t = tareaAbierta();
  if (!t) return;
  const dr = draft(t);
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

/** ctx: { getData(): object, setData(next: object, done: boolean): void, rerender(top?: boolean): void } */
export function initPracticum(ctx) {
  ctxData = ctx.getData;
  const guardar = (t, patch) => {
    const data = ctx.getData();
    const est = { ...estadoDe(data, EMP.id), [t.id]: { ...patch, intentos: ui.intentos[key(t)] || 0 } };
    const next = conEstado(data, EMP.id, est);
    ctx.setData(next, practicaCompleta(next, ESCENARIOS));
  };
  const guardarHoja = (h, status) => {
    const data = ctx.getData();
    const next = conHoja(data, EMP.id, h.id, { raw: { ...escritasDe(h) }, ...(status ? { status } : { status: hojaDe(data, EMP.id, h.id).status }) });
    ctx.setData(next, practicaCompleta(next, ESCENARIOS));
  };
  document.addEventListener('focusin', (e) => {
    const a = e.target.dataset?.hc; if (!a) return;
    const { cont, h } = hojaDeEl(e.target); if (!h) return;
    const r = escritasDe(h)[a];
    e.target.value = r === undefined ? '' : String(r);
    cont.querySelector('[data-hf-ref]').textContent = a;
    cont.querySelector('[data-hf-txt]').textContent = r ? String(r) : 'vacía';
  });
  document.addEventListener('focusout', (e) => { const { cont, h } = hojaDeEl(e.target); if (h && e.target.dataset?.hc) refrescarHoja(h, cont); });
  document.addEventListener('input', (e) => {
    const a = e.target.dataset?.hc;
    if (a) {
      const { cont, h } = hojaDeEl(e.target); if (!h) return;
      escritasDe(h)[a] = e.target.value;
      cont.querySelector('[data-hf-txt]').textContent = e.target.value || 'vacía';
      refrescarHoja(h, cont);
      return;
    }
 if (e.target.classList?.contains('pr-in')) { leerForm(); totalesVivos(); } });
  document.addEventListener('change', (e) => { if (e.target.dataset?.hc) { const { h } = hojaDeEl(e.target); if (h) guardarHoja(h); } });
  document.addEventListener('change', (e) => { if (e.target.dataset?.prSel === 'mayor') { ui.mayor = e.target.value; ctx.rerender(); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarAyuda(); });
  window.addEventListener('resize', cerrarAyuda);
  document.addEventListener('click', (e) => {
    const h = e.target.closest('[data-help]');
    if (h) { e.preventDefault(); if (helpBox && !helpBox.hidden && helpBox.dataset.for === h.dataset.help) cerrarAyuda(); else mostrarAyuda(h); return; }
    if (!e.target.closest('#helpbox') || e.target.closest('[data-help-close]')) cerrarAyuda();
    const el = e.target.closest('[data-pr]');
    if (!el || !document.querySelector('#contenido [data-practica]')) return;
    const [acc, arg] = el.dataset.pr.split(':');
    if (acc === 'empresa') { ui.esc = arg; EMP = escenario(arg); ui.tab = 'correo'; ui.open = null; return ctx.rerender(true); }
    if (acc === 'salir') { ui.esc = null; EMP = null; ui.open = null; return ctx.rerender(true); }
    if (!EMP) return;
    const est = estadoDe(ctx.getData(), EMP.id);
    if (['hcheck', 'hpista', 'hsol', 'hcsv', 'hreset'].includes(acc)) {
      const h = EMP.hojas.find((x) => x.id === arg); if (!h) return;
      if (acc === 'hpista') { ui.hojaPista[hk(h)] = Math.min((ui.hojaPista[hk(h)] || 0) + 1, h.pistas.length); return ctx.rerender(); }
      if (acc === 'hreset') { ui.hojas[hk(h)] = {}; delete ui.hojaFb[hk(h)]; guardarHoja(h, undefined); return ctx.rerender(); }
      if (acc === 'hsol') { ui.hojas[hk(h)] = { ...h.solucion }; guardarHoja(h, 'ayuda'); return ctx.rerender(); }
      if (acc === 'hcsv') {
        const blob = new Blob(['\ufeff' + aCsv(h, escritasDe(h))], { type: 'text/csv;charset=utf-8' });
        const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = `${EMP.id}-${h.id}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); return;
      }
      const res = corregirHoja(h, escritasDe(h));
      ui.hojaFb[hk(h)] = res;
      if (res.ok) guardarHoja(h, 'ok'); else ui.hojaInt[hk(h)] = (ui.hojaInt[hk(h)] || 0) + 1;
      return ctx.rerender();
    }
    if (acc !== 'choice') leerForm();
    const t = tareaAbierta();
    if (acc === 'tab') { ui.tab = arg; ui.open = null; return ctx.rerender(true); }
    if (acc === 'open') { ui.tab = 'correo'; ui.open = arg; return ctx.rerender(true); }
    if (acc === 'back') { ui.open = null; return ctx.rerender(true); }
    if (acc === 'add') { draft(t).lines.push({ c: '', d: '', h: '' }); return ctx.rerender(); }
    if (acc === 'del') { const dr = draft(t); dr.lines.splice(+arg, 1); if (!dr.lines.length) dr.lines.push({ c: '', d: '', h: '' }); return ctx.rerender(); }
    if (acc === 'choice') { draft(t).choice = +arg; return; }
    if (acc === 'pista') { ui.pistas[key(t)] = Math.min((ui.pistas[key(t)] || 0) + 1, t.pistas.length); return ctx.rerender(); }
    if (acc === 'reset') {
      if (!window.confirm('¿Seguro? Se borrarán todos los asientos de esta empresa.')) return;
      for (const k of Object.keys(ui.drafts)) if (k.startsWith(`${EMP.id}:`)) { delete ui.drafts[k]; delete ui.feedback[k]; delete ui.pistas[k]; delete ui.intentos[k]; }
      ui.open = null; ui.tab = 'correo';
      ctx.setData(conEstado(ctx.getData(), EMP.id, {}), false);
      return ctx.rerender(true);
    }
    if (acc === 'solucion' && t) {
      const books = buildBooks(EMP, est);
      if (t.tipo === 'asiento') guardar(t, { status: 'ayuda', fecha: t.fecha, concepto: t.titulo, lines: solucion(t) });
      else if (t.tipo === 'decision') guardar(t, { status: 'ayuda', choice: t.correcta });
      else guardar(t, { status: 'ayuda', value: numeroEsperado(t, books) });
      return ctx.rerender();
    }
    if (acc === 'check' && t) {
      const dr = draft(t);
      let res;
      if (t.tipo === 'asiento') res = gradeAsiento(t, dr);
      else if (t.tipo === 'decision') res = dr.choice === null ? { ok: false, issues: ['Elige una opción.'] } : dr.choice === t.correcta ? { ok: true } : { ok: false, issues: ['Esa no es la mejor opción: piensa qué consecuencias tendría y qué dice la norma.'] };
      else {
        const n = parseImporte(dr.value);
        const esp = numeroEsperado(t, buildBooks(EMP, est));
        res = Number.isFinite(n) && Math.abs(n - esp) < 0.005 ? { ok: true } : { ok: false, issues: Number.isFinite(n) ? ['Esa cifra no coincide con lo que dicen tus libros. Revisa la pestaña indicada.'] : ['Escribe una cifra, por ejemplo 1.234,50.'] };
      }
      ui.feedback[key(t)] = res;
      if (!res.ok) ui.intentos[key(t)] = (ui.intentos[key(t)] || 0) + 1;
      else if (t.tipo === 'asiento') {
        const num = (x) => (Number.isFinite(parseImporte(x)) ? parseImporte(x) : 0);
        guardar(t, { status: 'ok', fecha: t.fecha, concepto: dr.concepto.trim(), lines: dr.lines.filter((l) => parseCuenta(l.c)).map((l) => ({ c: parseCuenta(l.c), d: num(l.d), h: num(l.h) })) });
      } else if (t.tipo === 'decision') guardar(t, { status: 'ok', choice: dr.choice });
      else guardar(t, { status: 'ok', value: parseImporte(dr.value) });
      return ctx.rerender();
    }
  });
}

export function afterRender() { totalesVivos(); }
