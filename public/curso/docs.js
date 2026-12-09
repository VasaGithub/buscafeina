// Generador de documentos de ejemplo (facturas, extractos, libros, asientos, chats de IA).
// Todos los datos son FICTICIOS. Cada documento lleva la marca "EJEMPLO · DATOS FICTICIOS".
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
export function fmt(n) {
  const neg = n < 0;
  const [int, dec] = Math.abs(round2(n)).toFixed(2).split('.');
  return (neg ? '−' : '') + int.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + dec;
}
export const eur = (n) => fmt(n) + ' €';

export function totales(f) {
  const base = round2(f.lineas.reduce((s, l) => s + l.cant * l.precio, 0));
  const cuota = f.cuota ?? round2((base * f.iva) / 100);
  const total = f.total ?? round2(base + cuota);
  return { base, cuota, total };
}

// Un campo "marcable": en modo práctica se puede pulsar; después de comprobar se colorea.
function hot(o, id, inner) {
  if (!o.hot) return inner;
  const sel = (o.sel || []).includes(id);
  const ok = (o.correctas || []).includes(id);
  let cls = 'hot';
  if (o.checked) cls += ok ? (sel ? ' ok' : ' miss') : sel ? ' bad' : '';
  else if (sel) cls += ' sel';
  return `<span class="${cls}" data-hot="${esc(id)}" tabindex="0" role="button" aria-pressed="${sel}">${inner}</span>`;
}
const blank = '<i class="blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</i>';
const val = (v) => (v == null || v === '' ? blank : esc(v));

// QR ilustrativo (no verificable): patrón fijo con los tres cuadros de esquina.
function qrSvg() {
  const n = 21;
  let cells = '';
  const finder = (x, y) => x < 7 && y < 7 ? (x === 0 || x === 6 || y === 0 || y === 6 || (x > 1 && x < 5 && y > 1 && y < 5)) : false;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const f = finder(x, y) || finder(n - 1 - x, y) || finder(x, n - 1 - y);
      const inFinderZone = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
      const pseudo = ((x * 7 + y * 13 + x * y) % 5) < 2;
      if (f || (!inFinderZone && pseudo)) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
  }
  return `<svg class="qr" viewBox="-1 -1 23 23" width="92" height="92" role="img" aria-label="Código QR ilustrativo, ficticio"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/>${cells}</svg>`;
}

function factura(f, o) {
  const t = totales(f);
  const parte = (p, k) => `<div class="part"><b>${hot(o, k, esc(p.nombre))}</b><br>NIF: ${esc(p.nif)}<br>${p.dom == null ? hot(o, k + '-dom', blank) : hot(o, k + '-dom', esc(p.dom))}</div>`;
  const rec = f.receptor;
  return `<div class="doc doc-factura"><div class="wm" aria-hidden="true">EJEMPLO · DATOS FICTICIOS</div>
  <div class="doc-head">
    <div class="part"><b>${hot(o, 'emisor', esc(f.emisor.nombre))}</b><br>NIF: ${esc(f.emisor.nif)}<br>${esc(f.emisor.dom)}</div>
    <div class="doc-title"><b>${esc(f.tipo || 'FACTURA')}</b><br>Nº ${hot(o, 'numero', val(f.numero))}<br>Fecha: ${hot(o, 'fecha', val(f.fecha))}${f.fechaOperacion ? `<br>Fecha de la operación: ${esc(f.fechaOperacion)}` : ''}</div>
  </div>
  <div class="part cliente"><small>Cliente</small><br><b>${hot(o, 'receptor-nombre', esc(rec.nombre))}</b><br>NIF: ${hot(o, 'receptor-nif', val(rec.nif))}<br>${hot(o, 'receptor-dom', val(rec.dom))}</div>
  ${f.rectifica ? `<p class="rect">Rectifica la factura <b>${esc(f.rectifica.numero)}</b> de fecha ${esc(f.rectifica.fecha)}. Motivo: ${esc(f.rectifica.motivo)}. Importes: <b>diferencia</b> respecto a la factura rectificada.</p>` : ''}
  <table class="lineas"><thead><tr><th>Descripción</th><th class="n">Cant.</th><th class="n">Precio</th><th class="n">Importe</th></tr></thead><tbody>
  ${f.lineas.map((l) => `<tr><td>${hot(o, 'lineas', esc(l.desc))}</td><td class="n">${l.cant}</td><td class="n">${fmt(l.precio)}</td><td class="n">${fmt(l.cant * l.precio)}</td></tr>`).join('')}
  </tbody></table>
  <table class="tot"><tr><td>Base imponible</td><td>${fmt(t.base)} €</td></tr>
  <tr><td>${hot(o, 'iva', `IVA ${f.iva == null ? '' : f.iva + ' %'}`)}</td><td>${hot(o, 'cuota', fmt(t.cuota) + ' €')}</td></tr>
  <tr class="grand"><td>TOTAL</td><td>${hot(o, 'total', fmt(t.total) + ' €')}</td></tr></table>
  ${f.qr ? `<div class="verifactu">${qrSvg()}<p><b>VERI*FACTU</b><br><small>QR ilustrativo: no es verificable. Es un dibujo de ejemplo.</small></p></div>` : ''}
  ${f.nota ? `<p class="nota">${esc(f.nota)}</p>` : ''}
  </div>`;
}

function tabla(d, o) {
  const num = (c) => /importe|debe|haber|base|cuota|total|saldo|cobro|pago/i.test(c);
  return `<div class="doc doc-tabla"><div class="wm" aria-hidden="true">EJEMPLO · DATOS FICTICIOS</div>
  <p class="doc-cap"><b>${esc(d.titulo)}</b>${d.sub ? `<br><small>${esc(d.sub)}</small>` : ''}</p>
  <table class="lineas"><thead><tr>${d.cols.map((c) => `<th${num(c) ? ' class="n"' : ''}>${esc(c)}</th>`).join('')}</tr></thead><tbody>
  ${d.filas.map((r, i) => {
    const id = `row-${i}`;
    const row = `<tr>${r.map((c, j) => `<td${num(d.cols[j]) ? ' class="n"' : ''}>${typeof c === 'number' ? fmt(c) : esc(c)}</td>`).join('')}</tr>`;
    if (!o.hot) return row;
    const sel = (o.sel || []).includes(id);
    const ok = (o.correctas || []).includes(id);
    let cls = 'hot';
    if (o.checked) cls += ok ? (sel ? ' ok' : ' miss') : sel ? ' bad' : '';
    else if (sel) cls += ' sel';
    return row.replace('<tr>', `<tr class="${cls}" data-hot="${id}" tabindex="0" role="button" aria-pressed="${sel}">`);
  }).join('')}
  </tbody>${d.pie ? `<tfoot><tr>${d.pie.map((c, j) => `<td${num(d.cols[j]) ? ' class="n"' : ''}><b>${typeof c === 'number' ? fmt(c) : esc(c)}</b></td>`).join('')}</tr></tfoot>` : ''}</table>
  ${d.nota ? `<p class="nota">${esc(d.nota)}</p>` : ''}</div>`;
}

function chat(c, o) {
  return `<div class="doc doc-chat"><div class="wm" aria-hidden="true">EJEMPLO · DATOS FICTICIOS</div>
  <div class="bub you"><b>Tú escribes</b><p>${esc(c.prompt).replace(/\n/g, '<br>')}</p></div>
  <div class="bub ia"><b>Respuesta de la herramienta (ejemplo)</b>${c.texto ? `<p>${esc(c.texto).replace(/\n/g, '<br>')}</p>` : ''}${c.tabla ? tabla(c.tabla, o).replace('<div class="wm" aria-hidden="true">EJEMPLO · DATOS FICTICIOS</div>', '') : ''}${c.nota ? `<p>${esc(c.nota)}</p>` : ''}</div></div>`;
}

export function renderDoc(spec, o = {}) {
  if (spec.tipo === 'factura') return factura(spec.data, o);
  if (spec.tipo === 'tabla') return tabla(spec.data, o);
  if (spec.tipo === 'chat') return chat(spec.data, o);
  return '';
}
