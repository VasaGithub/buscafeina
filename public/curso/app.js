import { MODULES } from './modulos/index.js';
import { emptyProgress, markDone, saveAnswer, mergeProgress, encodeCode, decodeCode, percent } from './lib.js';
import { icon } from './icons.js';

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

const state = { progress: store.load(), current: 'm1', panel: null, msg: '', code: '', sync: { mode: 'local', text: 'Guardado en este aparato' }, remote: null };

const modIndex = (id) => MODULES.findIndex((m) => m.id === id);
const isDone = (id) => Boolean(state.progress.modules[id]?.done);
const answers = (id) => state.progress.modules[id]?.answers || {};

function update(next) {
  state.progress = next;
  store.save(next);
  state.remote?.push?.(next);
}

// ---------- vistas ----------
function renderSide() {
  const pct = percent(state.progress, MODULES.length);
  const done = MODULES.filter((m) => isDone(m.id)).length;
  $('#indice').innerHTML = `
    <h2>Tu avance</h2>
    <div class="progress">${done} de ${MODULES.length} módulos · ${pct} %<div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div></div>
    ${MODULES.map((m, i) => `<button class="it ${m.id === state.current ? 'on' : ''} ${isDone(m.id) ? 'done' : ''}" type="button" data-go="${m.id}" ${m.id === state.current ? 'aria-current="page"' : ''}>
      <span class="state">${isDone(m.id) ? icon('circle-check') : m.id === state.current ? icon('circle-dot') : icon('circle')}</span>
      <span>${i + 1}. ${esc(m.title)}</span></button>`).join('')}
    <div class="tools">
      <button class="btn btn-primary" type="button" data-panel="cloud">${icon('cloud', 20)} ${state.sync.mode === 'cloud' ? 'Mi cuenta' : 'Guardar en la nube'}</button>
      <button class="btn btn-soft" type="button" data-panel="save">${icon('download', 20)} Guardar mi progreso</button>
      <button class="btn btn-soft" type="button" data-panel="restore">${icon('upload', 20)} Recuperar mi progreso</button>
    </div>`;
  $('#btnMenu').innerHTML = `${icon('menu', 22)} Módulos`;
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

function panelHtml() {
  if (state.panel === 'cloud') {
    if (state.sync.mode === 'cloud') {
      return `<section class="panel"><h2 class="sec" style="margin-top:0">Mi cuenta</h2>
        <p>Has entrado como <b>${esc(state.sync.email || '')}</b>. Tu progreso se guarda solo en la nube y lo verás igual en el ordenador y en el móvil.</p>
        <p><button class="btn btn-soft" type="button" data-signout>Salir</button> <button class="btn btn-soft" type="button" data-panel="">Cerrar</button></p>
        <p class="msg" role="status">${esc(state.msg)}</p></section>`;
    }
    return `<section class="panel"><h2 class="sec" style="margin-top:0">Guardar en la nube</h2>
      <p>Escribe tu correo y te enviaremos un enlace. Al pulsarlo, entras sin contraseña y tu progreso queda guardado para verlo desde cualquier aparato.</p>
      <p><input id="mail" type="email" autocomplete="email" inputmode="email" placeholder="tu@correo.com" aria-label="Tu correo electrónico" value="${esc(state.email || '')}" style="font:inherit;width:100%;max-width:26em;min-height:52px;padding:8px 12px;border:2px solid var(--line);border-radius:10px"></p>
      <p><button class="btn btn-primary" type="button" data-signin ${state.remote ? '' : 'disabled'}>Enviarme el enlace</button> <button class="btn btn-soft" type="button" data-panel="">Cerrar</button></p>
      <p class="msg" role="status">${esc(state.remote ? state.msg : 'La nube no está disponible ahora mismo. Tu progreso se guarda en este aparato.')}</p></section>`;
  }
  if (state.panel === 'save') {
    return `<section class="panel"><h2 class="sec" style="margin-top:0">Guardar mi progreso</h2>
      <p>Copia este código y guárdalo (por ejemplo, envíatelo por correo). Sirve para recuperar tu avance en otro aparato.</p>
      <textarea readonly id="codeOut" aria-label="Código de progreso">${esc(encodeCode(state.progress))}</textarea>
      <p><button class="btn btn-primary" type="button" data-copy>${icon('copy', 20)} Copiar código</button> <button class="btn btn-soft" type="button" data-panel="">Cerrar</button></p>
      <p class="msg" role="status">${esc(state.msg)}</p></section>`;
  }
  if (state.panel === 'restore') {
    return `<section class="panel"><h2 class="sec" style="margin-top:0">Recuperar mi progreso</h2>
      <p>Pega aquí el código que guardaste. Se une a lo que ya tienes: no se pierde nada.</p>
      <textarea id="codeIn" aria-label="Pega aquí tu código">${esc(state.code)}</textarea>
      <p><button class="btn btn-primary" type="button" data-restore>Recuperar</button> <button class="btn btn-soft" type="button" data-panel="">Cerrar</button></p>
      <p class="msg" role="status">${esc(state.msg)}</p></section>`;
  }
  return '';
}

function renderMain() {
  const i = modIndex(state.current);
  const m = MODULES[i];
  const allDone = MODULES.every((x) => isDone(x.id));
  $('#contenido').innerHTML = `
    <span class="chip ${isDone(m.id) ? 'ok' : ''}">${isDone(m.id) ? 'Módulo hecho' : `Módulo ${i + 1} de ${MODULES.length}`} · ${m.minutes} min</span>
    <h1>${esc(m.title)}</h1>
    <p class="lead">${esc(m.lead)}</p>
    ${panelHtml()}
    ${m.sections.map((s) => `<h2 class="sec">${esc(s.h)}</h2>${s.html}`).join('')}
    <div class="ejemplo"><h3>Ejemplo práctico</h3>${m.example.html}</div>
    ${quizHtml(m)}
    ${m.sources.length ? `<div class="fuentes"><b>Fuentes oficiales</b><ul>${m.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ${icon('external-link', 16)}</a> (comprobado el ${esc(s.checked)})</li>`).join('')}</ul>
      <p>Este curso se ha elaborado con ayuda de IA. Antes de aplicar plazos o normas en un trabajo real, contrástalos con la Agencia Tributaria o el BOE.</p></div>`
      : '<div class="fuentes"><p>Este curso se ha elaborado con ayuda de IA. Antes de aplicar plazos o normas en un trabajo real, contrástalos con la Agencia Tributaria o el BOE.</p></div>'}
    <div class="nav">
      ${i > 0 ? `<button class="btn btn-soft" type="button" data-go="${MODULES[i - 1].id}">${icon('chevron-left', 20)} Anterior</button>` : '<span></span>'}
      ${i < MODULES.length - 1 ? `<button class="btn btn-primary" type="button" data-go="${MODULES[i + 1].id}">Siguiente: ${esc(MODULES[i + 1].title)} ${icon('chevron-right', 20)}</button>` : ''}
    </div>
    ${allDone ? `<div class="fin"><span class="chip ok">¡Curso completado!</span><p>Ya puedes incluirlo en tu currículum.</p></div>` : ''}`;
}

function render({ keepScroll = false } = {}) {
  const y = window.scrollY;
  renderSide();
  renderMain();
  if (keepScroll) window.scrollTo(0, y);
}

// ---------- navegación ----------
function go(id) {
  if (modIndex(id) < 0) return;
  state.current = id; state.panel = null; state.msg = '';
  history.replaceState(null, '', `#${id}`);
  closeMenu();
  render();
  window.scrollTo(0, 0);
  $('#contenido').focus({ preventScroll: true });
}
const openMenu = () => { $('#indice').classList.add('open'); $('#scrim').hidden = false; $('#btnMenu').setAttribute('aria-expanded', 'true'); };
function closeMenu() { $('#indice').classList.remove('open'); $('#scrim').hidden = true; $('#btnMenu').setAttribute('aria-expanded', 'false'); }

document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-go],[data-q],[data-panel],[data-copy],[data-restore],[data-signin],[data-signout],#btnMenu,#scrim');
  if (!el) return;
  if (el.dataset.signin !== undefined) {
    const mail = $('#mail').value.trim();
    state.email = mail;
    if (!/^\S+@\S+\.\S+$/.test(mail)) { state.msg = 'Escribe un correo válido, por ejemplo nombre@correo.com.'; return render({ keepScroll: true }); }
    try { await state.remote.signIn(mail); state.msg = 'Listo. Revisa tu correo (mira también en «No deseado») y pulsa el enlace.'; } catch { state.msg = 'No se ha podido enviar el enlace. Espera unos minutos y vuelve a intentarlo.'; }
    return render({ keepScroll: true });
  }
  if (el.dataset.signout !== undefined) { await state.remote.signOut(); state.panel = null; state.msg = ''; return render(); }
  if (el.id === 'btnMenu') return $('#indice').classList.contains('open') ? closeMenu() : openMenu();
  if (el.id === 'scrim') return closeMenu();
  if (el.dataset.go) return go(el.dataset.go);
  if (el.dataset.panel !== undefined) { state.panel = el.dataset.panel || null; state.msg = ''; closeMenu(); render(); if (state.panel) $('#contenido').scrollIntoView(); return; }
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

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

// ---------- sincronización en la nube (opcional) ----------
async function startSync() {
  try {
    const mod = await import('./sync.js');
    state.remote = await mod.initSync({
      getLocal: () => state.progress,
      onRemote: (remote) => { const m = mergeProgress(state.progress, remote); state.progress = m; store.save(m); render({ keepScroll: true }); },
      onStatus: (s) => { const was = state.sync.mode; state.sync = s; if (state.panel === 'cloud' && was !== s.mode) { state.msg = ''; render({ keepScroll: true }); } else renderSide(); },
    });
    if (state.panel === 'cloud') render({ keepScroll: true });
  } catch { /* sin nube: se queda en local */ }
}

state.current = modIndex(location.hash.slice(1)) >= 0 ? location.hash.slice(1) : (MODULES.find((m) => !isDone(m.id)) || MODULES[0]).id;
render();
startSync();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
