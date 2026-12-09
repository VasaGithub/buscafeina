import { MODULES } from './modulos/index.js';
import { emptyProgress, markDone, saveAnswer, savePracticum, mergeProgress, encodeCode, decodeCode, percent } from './lib.js';
import { cargar as cargarApar, guardar as guardarApar, iniciar as iniciarApar, DEFAULTS as APAR0 } from './apariencia.js';
import { renderPracticum, initPracticum, afterRender } from './practicum.js';
import { icon } from './icons.js';
import { renderDoc } from './docs.js';
import { DOCS } from './casos.js';
import { glossarize, initTips } from './glosario.js';

const KEY = 'curso:progress';
const $ = (s) => document.querySelector(s);
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- almacenamiento local ----------
const store = {
  load() {
    try { const v = JSON.parse(localStorage.getItem(KEY)); return v?.v === 1 ? v : emptyProgress(); } catch { return emptyProgress(); }
  },
  save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* sin almacenamiento */ } },
};

const state = { progress: store.load(), current: 'm1', msg: '', code: '', sync: { mode: 'local', text: 'Guardado en este aparato' }, remote: null, practice: {}, apar: cargarApar() };
const reaplicarApar = iniciarApar(() => state.apar);

const modIndex = (id) => MODULES.findIndex((m) => m.id === id);
const isDone = (id) => Boolean(state.progress.modules[id]?.done);
const PRACTICA = 'practica';
const AJUSTES = 'ajustes';
const esRuta = (id) => id === PRACTICA || id === AJUSTES || modIndex(id) >= 0;
const answers = (id) => state.progress.modules[id]?.answers || {};

function update(next) {
  state.progress = next;
  store.save(next);
  state.remote?.push?.(next);
}

// ---------- vistas ----------
function renderSide() {
  const total = MODULES.length + 1;
  const pct = percent(state.progress, total);
  const done = MODULES.filter((m) => isDone(m.id)).length + (isDone(PRACTICA) ? 1 : 0);
  $('#indice').innerHTML = `
    <h2>Tu avance</h2>
    <div class="progress">${done} de ${total} partes · ${pct} %<div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div></div>
    ${MODULES.map((m, i) => `<button class="it ${m.id === state.current ? 'on' : ''} ${isDone(m.id) ? 'done' : ''}" type="button" data-go="${m.id}" ${m.id === state.current ? 'aria-current="page"' : ''}>
      <span class="state">${isDone(m.id) ? icon('circle-check') : m.id === state.current ? icon('circle-dot') : icon('circle')}</span>
      <span>${i + 1}. ${esc(m.title)}</span></button>`).join('')}
    <button class="it ${PRACTICA === state.current ? 'on' : ''} ${isDone(PRACTICA) ? 'done' : ''}" type="button" data-go="${PRACTICA}" ${PRACTICA === state.current ? 'aria-current="page"' : ''}>
      <span class="state">${isDone(PRACTICA) ? icon('circle-check') : PRACTICA === state.current ? icon('circle-dot') : icon('circle')}</span>
      <span>${total}. Práctica final: lleva la contabilidad</span></button>
    <div class="tools">
      <button class="it ${AJUSTES === state.current ? 'on' : ''}" type="button" data-go="${AJUSTES}" ${AJUSTES === state.current ? 'aria-current="page"' : ''}>
        <span class="state">${icon('sliders')}</span><span>Ajustes y guardado</span></button>
    </div>`;
  menuLabel();
  $('#sync').innerHTML = `${icon(state.sync.mode === 'cloud' ? 'cloud' : 'cloud-off', 18)} ${esc(state.sync.text)}`;
}

function quizHtml(m) {
  const given = answers(m.id);
  return `<section class="quiz" aria-label="Comprueba lo aprendido"><h2 class="sec">Comprueba lo aprendido</h2>
  ${m.quiz.map((q, qi) => {
    const a = given[qi];
    return `<div class="q"><p class="t">${qi + 1}. ${esc(q.q)}</p>
      ${q.options.map((o, oi) => {
        const cls = a === undefined ? '' : oi === q.answer ? 'right' : oi === a ? 'wrong' : '';
        return `<button class="opt ${cls}" type="button" data-q="${qi}" data-o="${oi}" ${a !== undefined ? 'disabled' : ''}>${esc(o)}</button>`;
      }).join('')}
      ${a !== undefined ? `<p class="why"><b>${a === q.answer ? '¡Correcto!' : 'No es esa.'}</b> ${esc(q.why)}</p>` : ''}</div>`;
  }).join('')}</section>`;
}

const pKey = (m, p) => m.id + ':' + p.id;
function practicasHtml(m) {
  if (!m.practicas?.length) return '';
  return '<section class="practicas" aria-label="Practica con documentos"><h2 class="sec">Practica con documentos</h2>' + m.practicas.map((p) => {
    const saved = answers(m.id)[p.id];
    const st = state.practice[pKey(m, p)] || { sel: [], value: '', checked: false };
    const checked = st.checked || (saved !== undefined && !st.retry);
    const good = st.checked ? st.good : saved === 1;
    const docs = p.docs.map((d) => '<div class="docwrap">' + renderDoc(DOCS[d], p.tipo === 'marcar' ? { hot: true, sel: st.sel, checked, correctas: p.correctas } : {}) + '</div>').join('');
    const input = p.tipo === 'numero'
      ? '<p><label>Tu respuesta (en euros): <input class="num" id="pn-' + p.id + '" inputmode="decimal" autocomplete="off" value="' + esc(st.value) + '" ' + (checked ? 'disabled' : '') + '></label></p>'
      : '<p class="hint">' + (checked ? '' : 'Pulsa sobre los campos que creas que están mal. Vuelve a pulsar para quitar la marca.') + '</p>';
    const btn = checked
      ? '<button class="btn btn-soft" type="button" data-retry="' + esc(pKey(m, p)) + '">Volver a intentarlo</button>'
      : '<button class="btn btn-primary" type="button" data-check="' + esc(pKey(m, p)) + '">Comprobar</button>';
    const out = checked ? '<p class="why ' + (good ? 'ok' : 'ko') + '"><b>' + (good ? '¡Bien hecho!' : 'Casi. Revisa la explicación.') + '</b> ' + p.why + '</p>' : '';
    return '<div class="practica" data-pk="' + esc(pKey(m, p)) + '"><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.enunciado) + '</p>' + docs + input + '<p>' + btn + '</p>' + out + '</div>';
  }).join('') + '</section>';
}
function hydrateDocs() {
  document.querySelectorAll('.docslot[data-doc]').forEach((el) => { const d = DOCS[el.dataset.doc]; el.innerHTML = d ? renderDoc(d) : ''; });
}

const btnAp = (k, v, txt) => `<button class="btn btn-soft" type="button" data-ap="${k}:${v}" aria-pressed="${state.apar[k] === v}">${txt}</button>`;
const swAp = (k, t, d) => `<label class="apar-sw"><input type="checkbox" data-apsw="${k}" ${state.apar[k] ? 'checked' : ''}><span><b>${t}</b><small>${d}</small></span></label>`;
function aparienciaHtml() {
  return `<section class="panel" style="margin-top:0"><h2 class="sec" style="margin-top:0">Apariencia</h2>
    <p>Los cambios se aplican al momento y se guardan en este aparato.</p>
    <h3>Tema</h3><div class="apar-grupo" role="group" aria-label="Tema">${btnAp('tema', 'auto', 'Automático')}${btnAp('tema', 'claro', 'Claro')}${btnAp('tema', 'oscuro', 'Oscuro')}</div>
    <p><small>«Automático» sigue lo que tenga elegido tu móvil u ordenador.</small></p>
    <h3>Tamaño de la letra</h3><div class="apar-grupo" role="group" aria-label="Tamaño de la letra">${btnAp('tamano', 'pequeno', 'Pequeña')}${btnAp('tamano', 'normal', 'Normal')}${btnAp('tamano', 'grande', 'Grande')}${btnAp('tamano', 'enorme', 'Muy grande')}</div>
    <h3>Lectura</h3>
    ${swAp('contraste', 'Alto contraste', 'Colores más marcados, bordes negros y enlaces subrayados.')}
    ${swAp('espaciado', 'Más espacio entre líneas', 'Texto más aireado, más fácil de seguir.')}
    ${swAp('sencilla', 'Letra sencilla en los títulos', 'Sin los adornos de la letra con serifas.')}
    ${swAp('quieto', 'Reducir animaciones', 'Quita transiciones y desplazamientos suaves.')}
    <p class="apar-prev">Así se verá el texto: «El IVA soportado se resta del IVA repercutido».</p>
    <p><button class="btn btn-soft" type="button" data-ap="reset">Restablecer la apariencia</button></p></section>`;
}

function ajustesHtml() {
  const cloud = state.sync.mode === 'cloud';
  const nube = cloud
    ? `<section class="panel"><h2 class="sec" style="margin-top:0">Mi cuenta</h2>
        <p>Has entrado como <b>${esc(state.sync.email || '')}</b>. Tu progreso se guarda solo en la nube y lo verás igual en el ordenador y en el móvil.</p>
        <p><button class="btn btn-soft" type="button" data-signout>Salir</button></p></section>`
    : `<section class="panel"><h2 class="sec" style="margin-top:0">Guardar en la nube</h2>
        <p>Escribe tu correo y te enviaremos un enlace. Al pulsarlo, entras sin contraseña y tu progreso queda guardado para verlo desde cualquier aparato.</p>
        <p><input id="mail" type="email" autocomplete="email" inputmode="email" placeholder="tu@correo.com" aria-label="Tu correo electrónico" value="${esc(state.email || '')}" style="font:inherit;width:100%;max-width:26em;min-height:52px;padding:8px 12px;border:2px solid var(--line);border-radius:10px"></p>
        <p><button class="btn btn-primary" type="button" data-signin ${state.remote ? '' : 'disabled'}>Enviarme el enlace</button></p>
        <p class="msg" role="status">${esc(state.remote ? state.msg : 'La nube no está disponible ahora mismo. Tu progreso se guarda en este aparato.')}</p></section>`;
  const manual = cloud ? '' : `<section class="panel"><h2 class="sec" style="margin-top:0">Guardar mi progreso</h2>
      <p>Copia este código y guárdalo (por ejemplo, envíatelo por correo). Sirve para recuperar tu avance en otro aparato.</p>
      <textarea readonly id="codeOut" aria-label="Código de progreso">${esc(encodeCode(state.progress))}</textarea>
      <p><button class="btn btn-primary" type="button" data-copy>${icon('copy', 20)} Copiar código</button></p></section>
    <section class="panel"><h2 class="sec" style="margin-top:0">Recuperar mi progreso</h2>
      <p>Pega aquí el código que guardaste. Se une a lo que ya tienes: no se pierde nada.</p>
      <textarea id="codeIn" aria-label="Pega aquí tu código">${esc(state.code)}</textarea>
      <p><button class="btn btn-primary" type="button" data-restore>Recuperar</button></p>
      <p class="msg" role="status">${esc(state.msg)}</p></section>`;
  return `<span class="chip">Ajustes</span><h1>Ajustes</h1>
    ${aparienciaHtml()}
    <p class="lead">Aquí eliges cómo se guarda tu progreso. Siempre se guarda en este aparato; con la nube también lo tendrás en el resto.</p>
    ${nube}${manual}`;
}

function renderMain() {
  if (state.current === AJUSTES) { $('#contenido').innerHTML = ajustesHtml(); return; }
  if (state.current === PRACTICA) { $('#contenido').innerHTML = renderPracticum(state.progress.modules[PRACTICA]?.data || {}); return; }
  const i = modIndex(state.current);
  const m = MODULES[i];
  const allDone = MODULES.every((x) => isDone(x.id)) && isDone(PRACTICA);
  $('#contenido').innerHTML = `
    <span class="chip ${isDone(m.id) ? 'ok' : ''}">${isDone(m.id) ? 'Módulo hecho' : `Módulo ${i + 1} de ${MODULES.length}`} · ${m.minutes} min</span>
    <h1>${esc(m.title)}</h1>
    <p class="lead">${esc(m.lead)}</p>
    <p class="gl-help"><span class="gl-demo">Palabra subrayada</span> = te la explico: pasa el ratón por encima, pulsa Ctrl y haz clic, o tócala en el móvil.</p>
    ${m.sections.map((s) => `<h2 class="sec">${esc(s.h)}</h2>${s.html}`).join('')}
    <div class="ejemplo"><h3>Ejemplo práctico</h3>${m.example.html}</div>
    ${practicasHtml(m)}
    ${quizHtml(m)}
    ${m.sources.length ? `<div class="fuentes"><b>Fuentes oficiales</b><ul>${m.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ${icon('external-link', 16)}</a> (comprobado el ${esc(s.checked)})</li>`).join('')}</ul>
      <p>Este curso se ha elaborado con ayuda de IA. Antes de aplicar plazos o normas en un trabajo real, contrástalos con la Agencia Tributaria o el BOE.</p></div>`
      : '<div class="fuentes"><p>Este curso se ha elaborado con ayuda de IA. Antes de aplicar plazos o normas en un trabajo real, contrástalos con la Agencia Tributaria o el BOE.</p></div>'}
    <div class="nav">
      ${i > 0 ? `<button class="btn btn-soft" type="button" data-go="${MODULES[i - 1].id}">${icon('chevron-left', 20)} Anterior</button>` : '<span></span>'}
      ${i < MODULES.length - 1 ? `<button class="btn btn-primary" type="button" data-go="${MODULES[i + 1].id}">Siguiente: ${esc(MODULES[i + 1].title)} ${icon('chevron-right', 20)}</button>` : `<button class="btn btn-primary" type="button" data-go="${PRACTICA}">Siguiente: Práctica final ${icon('chevron-right', 20)}</button>`}
    </div>
    ${allDone ? `<div class="fin"><span class="chip ok">¡Curso completado!</span><p>Ya puedes incluirlo en tu currículum.</p></div>` : ''}`;
}

function render({ keepScroll = false } = {}) {
  const y = window.scrollY;
  renderSide();
  renderMain();
  hydrateDocs();
  glossarize($('#contenido'));
  if (state.current === PRACTICA) afterRender();
  if (keepScroll) window.scrollTo(0, y);
}

// ---------- navegación ----------
function go(id) {
  if (!esRuta(id)) return;
  state.current = id; state.msg = '';
  history.replaceState(null, '', `#${id}`);
  closeMenu();
  render();
  window.scrollTo(0, 0);
  $('#contenido').focus({ preventScroll: true });
}
const desk = window.matchMedia('(min-width: 861px)');
const SIDE_KEY = 'curso:side-hidden';
const sideHidden = () => { try { return localStorage.getItem(SIDE_KEY) === '1'; } catch { return false; } };
function menuLabel() {
  const b = $('#btnMenu');
  document.body.classList.toggle('side-hidden', sideHidden());
  b.innerHTML = desk.matches ? `${icon('menu', 22)} ${sideHidden() ? 'Mostrar el índice' : 'Ocultar el índice'}` : `${icon('menu', 22)} Módulos`;
  b.setAttribute('aria-expanded', String(desk.matches ? !sideHidden() : $('#indice').classList.contains('open')));
}
const openMenu = () => { $('#indice').classList.add('open'); $('#scrim').hidden = false; $('#btnMenu').setAttribute('aria-expanded', 'true'); };
function closeMenu() { $('#indice').classList.remove('open'); $('#scrim').hidden = true; menuLabel(); }

document.addEventListener('click', async (e) => {
  const hotEl = e.target.closest('[data-hot]');
  if (hotEl) return toggleHot(hotEl);
  const el = e.target.closest('[data-check],[data-retry],[data-go],[data-q],[data-ap],[data-copy],[data-restore],[data-signin],[data-signout],#btnMenu,#scrim');
  if (!el) return;
  if (el.dataset.check) return checkPractice(el.dataset.check);
  if (el.dataset.retry) { state.practice[el.dataset.retry] = { sel: [], value: '', checked: false, retry: true }; return render({ keepScroll: true }); }
  if (el.dataset.signin !== undefined) {
    const mail = $('#mail').value.trim();
    state.email = mail;
    if (!/^\S+@\S+\.\S+$/.test(mail)) { state.msg = 'Escribe un correo válido, por ejemplo nombre@correo.com.'; return render({ keepScroll: true }); }
    try { await state.remote.signIn(mail); state.msg = 'Listo. Revisa tu correo (mira también en «No deseado») y pulsa el enlace.'; } catch { state.msg = 'No se ha podido enviar el enlace. Espera unos minutos y vuelve a intentarlo.'; }
    return render({ keepScroll: true });
  }
  if (el.dataset.signout !== undefined) { await state.remote.signOut(); state.msg = ''; return render(); }
  if (el.id === 'btnMenu') { if (desk.matches) { try { localStorage.setItem(SIDE_KEY, sideHidden() ? '0' : '1'); } catch { /* sin almacenamiento */ } return menuLabel(); } return $('#indice').classList.contains('open') ? closeMenu() : openMenu(); }
  if (el.id === 'scrim') return closeMenu();
  if (el.dataset.ap) {
    if (el.dataset.ap === 'reset') state.apar = { ...APAR0 };
    else { const [k, v] = el.dataset.ap.split(':'); state.apar = { ...state.apar, [k]: v }; }
    guardarApar(state.apar); reaplicarApar(); return render({ keepScroll: true });
  }
  if (el.dataset.go) return go(el.dataset.go);
  if (el.dataset.q !== undefined) {
    const m = MODULES[modIndex(state.current)];
    let p = saveAnswer(state.progress, m.id, +el.dataset.q, +el.dataset.o);
    if (m.quiz.every((_, qi) => p.modules[m.id].answers[qi] !== undefined)) p = markDone(p, m.id);
    update(p); return render({ keepScroll: true });
  }
  if (el.dataset.copy !== undefined) {
    const t = $('#codeOut').value;
    try { await navigator.clipboard.writeText(t); state.msg = 'Código copiado.'; } catch { $('#codeOut').select(); state.msg = 'Selecciónalo y cópialo con Ctrl+C.'; }
    return render({ keepScroll: true });
  }
  if (el.dataset.restore !== undefined) {
    state.code = $('#codeIn').value;
    try { update(mergeProgress(state.progress, decodeCode(state.code))); state.msg = 'Listo: tu progreso se ha recuperado.'; state.code = ''; } catch (err) { state.msg = err.message; }
    return render({ keepScroll: true });
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-hot]')) { e.preventDefault(); toggleHot(e.target); }
});

function findPractice(key) {
  const [mid, pid] = key.split(':');
  const m = MODULES[modIndex(mid)];
  return { m, p: m.practicas.find((x) => x.id === pid) };
}
function toggleHot(el) {
  const key = el.closest('.practica')?.dataset.pk;
  if (!key) return;
  const { m, p } = findPractice(key);
  const st = state.practice[key] ||= { sel: [], value: '', checked: false };
  if (st.checked || (answers(m.id)[p.id] !== undefined && !st.retry)) return;
  const id = el.dataset.hot;
  st.sel = st.sel.includes(id) ? st.sel.filter((x) => x !== id) : [...st.sel, id];
  render({ keepScroll: true });
}
function checkPractice(key) {
  const { m, p } = findPractice(key);
  const st = state.practice[key] ||= { sel: [], value: '', checked: false };
  let good;
  if (p.tipo === 'numero') {
    st.value = document.getElementById('pn-' + p.id).value;
    const n = parseFloat(st.value.replace(/\./g, '').replace(',', '.').replace('−', '-'));
    good = Number.isFinite(n) && Math.abs(n - p.answer) < 0.005;
  } else {
    good = [...st.sel].sort().join('|') === [...p.correctas].sort().join('|');
  }
  st.checked = true; st.good = good;
  update(saveAnswer(state.progress, m.id, p.id, good ? 1 : 0));
  render({ keepScroll: true });
}

// ---------- sincronización en la nube (opcional) ----------
async function startSync() {
  try {
    const mod = await import('./sync.js');
    state.remote = await mod.initSync({
      getLocal: () => state.progress,
      onRemote: (remote) => { const m = mergeProgress(state.progress, remote); state.progress = m; store.save(m); render({ keepScroll: true }); },
      onStatus: (s) => { const was = state.sync.mode; state.sync = s; if (state.current === AJUSTES && was !== s.mode) { state.msg = ''; render({ keepScroll: true }); } else renderSide(); },
    });
    if (state.current === AJUSTES) render({ keepScroll: true });
  } catch { /* sin nube: se queda en local */ }
}

state.current = esRuta(location.hash.slice(1)) ? location.hash.slice(1) : (MODULES.find((m) => !isDone(m.id)) || MODULES[0]).id;
render();
initTips();
initPracticum({
  getData: () => state.progress.modules[PRACTICA]?.data || {},
  setData: (data, done) => update(savePracticum(state.progress, data, done)),
  rerender: (top) => { render({ keepScroll: !top }); if (top) window.scrollTo(0, 0); },
});
startSync();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

// Si la ventana cambia de tamaño, el menú lateral se adapta: en pantallas anchas va fijo, en estrechas se cierra.
desk.addEventListener('change', () => { closeMenu(); menuLabel(); });

// El aviso de guardado de la barra superior lleva a Ajustes (y los enlaces con # funcionan al volver atrás).
window.addEventListener('hashchange', () => { const id = location.hash.slice(1); if (esRuta(id) && id !== state.current) go(id); });

// Barra de lectura: avanza en % a medida que se baja por el módulo.
function actualizaLectura() {
  const barra = $('#lectura');
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const pct = state.current === AJUSTES || total <= 8 ? 0 : Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100)));
  barra.hidden = state.current === AJUSTES;
  $('#pct').textContent = barra.hidden ? '' : `${state.current === PRACTICA ? 'Esta práctica' : 'Este módulo'}: ${pct} %`;
  $('#pct').title = 'Lo que llevas leído de esta página (no del curso completo)';
  barra.firstElementChild.style.width = `${pct}%`;
  barra.setAttribute('aria-valuenow', String(pct));
}
let lecturaPendiente = false;
const pideLectura = () => { if (lecturaPendiente) return; lecturaPendiente = true; requestAnimationFrame(() => { lecturaPendiente = false; actualizaLectura(); }); };
window.addEventListener('scroll', pideLectura, { passive: true });
window.addEventListener('resize', pideLectura);
new ResizeObserver(pideLectura).observe($('#contenido'));
actualizaLectura();

document.addEventListener('change', (e) => {
  const k = e.target.dataset?.apsw;
  if (!k) return;
  state.apar = { ...state.apar, [k]: e.target.checked };
  guardarApar(state.apar); reaplicarApar(); actualizaLectura();
});
