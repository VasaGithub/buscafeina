// Glosario: las palabras técnicas se subrayan con puntos y se explican al pasar el ratón,
// al hacer Ctrl+clic, al tocarlas en el móvil o al enfocarlas con el teclado.
// Importante: el orden importa. Las expresiones largas van antes que las cortas que contienen.
export const TERMS = [
  { re: /Real Decreto-ley/, t: 'Real Decreto-ley', d: 'Norma urgente del Gobierno con fuerza de ley. Después tiene que ser validada por el Congreso.' },
  { re: /Real Decreto/, t: 'Real Decreto', d: 'Norma aprobada por el Gobierno que desarrolla las leyes y concreta cómo se aplican.' },
  { re: /IVA soportado/, t: 'IVA soportado', d: 'El IVA que la empresa paga en las facturas de sus proveedores. Se puede restar del IVA que cobra a sus clientes.' },
  { re: /IVA repercutido|cuotas? repercutidas?|repercutid[oa]s?/, t: 'IVA repercutido', d: 'El IVA que la empresa cobra a sus clientes en las facturas que emite. Después lo ingresa en Hacienda.' },
  { re: /IVA/, t: 'IVA', d: 'Impuesto sobre el Valor Añadido. Se suma al precio de casi todo lo que se vende. La empresa lo cobra al cliente y lo ingresa en Hacienda, restando el que ella misma ha pagado a sus proveedores.' },
  { re: /devengad[oa]s?|devengo/, t: 'Devengado', d: 'Momento en que nace la obligación de pagar un impuesto (por ejemplo, al entregar el producto). El IVA devengado es el IVA de las ventas del periodo.' },
  { re: /deducibles?|deducir/, t: 'Deducible', d: 'Que se puede restar del impuesto que hay que pagar.' },
  { re: /[Bb]ase imponible/, t: 'Base imponible', d: 'Importe sobre el que se calcula un impuesto. En una factura es el precio sin IVA.' },
  { re: /[Tt]ipos? impositivos?/, t: 'Tipo impositivo', d: 'Porcentaje que se aplica a la base imponible. El IVA general es el 21 %.' },
  { re: /[Cc]uotas?/, t: 'Cuota', d: 'Importe del impuesto: la base imponible por el tipo. Por ejemplo, 1.000 € al 21 % son 210 € de cuota.' },
  { re: /autoliquidaci(?:ón|ones)/, t: 'Autoliquidación', d: 'Declaración en la que la propia empresa calcula cuánto debe pagar (o recuperar) y lo ingresa, sin esperar a que Hacienda se lo diga.' },
  { re: /retenciones?|retenid[oa]s?/, t: 'Retención', d: 'Parte de un sueldo o de la factura de un profesional que quien paga descuenta y entrega directamente a Hacienda, a cuenta del IRPF de quien cobra.' },
  { re: /IRPF/, t: 'IRPF', d: 'Impuesto sobre la Renta de las Personas Físicas: el impuesto que pagan las personas por lo que ganan.' },
  { re: /Impuesto sobre Sociedades|Sociedades/, t: 'Impuesto sobre Sociedades', d: 'Impuesto que pagan las empresas con forma de sociedad (S.L., S.A.) sobre sus beneficios.' },
  { re: /pagos? fraccionados?/, t: 'Pago fraccionado', d: 'Adelanto que la empresa paga durante el año a cuenta del Impuesto sobre Sociedades.' },
  { re: /[Mm]odelo 303/, t: 'Modelo 303', d: 'Declaración periódica del IVA (trimestral en la mayoría de pymes): IVA cobrado menos IVA pagado.' },
  { re: /[Mm]odelo 390/, t: 'Modelo 390', d: 'Resumen anual del IVA.' },
  { re: /[Mm]odelo 111/, t: 'Modelo 111', d: 'Declaración de las retenciones de IRPF practicadas a trabajadores y profesionales.' },
  { re: /[Mm]odelo 190/, t: 'Modelo 190', d: 'Resumen anual de las retenciones declaradas en el modelo 111.' },
  { re: /[Mm]odelo 200/, t: 'Modelo 200', d: 'Declaración anual del Impuesto sobre Sociedades.' },
  { re: /[Mm]odelo 202/, t: 'Modelo 202', d: 'Pago fraccionado (adelanto) del Impuesto sobre Sociedades.' },
  { re: /[Mm]odelo 347/, t: 'Modelo 347', d: 'Declaración informativa de las operaciones con clientes y proveedores que superan 3.005,06 € al año.' },
  { re: /[Mm]odelo 349/, t: 'Modelo 349', d: 'Declaración informativa de las operaciones con empresas de otros países de la Unión Europea.' },
  { re: /[Mm]odelos?(?= de impuestos)/, t: 'Modelo', d: 'Cada formulario oficial de Hacienda lleva un número: modelo 303, modelo 111, etc.' },
  { re: /casillas?/, t: 'Casilla', d: 'Cada recuadro numerado de un modelo de impuestos donde se escribe un dato.' },
  { re: /contribuyentes?/, t: 'Contribuyente', d: 'Persona o empresa que paga impuestos.' },
  { re: /AEAT|Agencia Tributaria/, t: 'AEAT', d: 'Agencia Estatal de Administración Tributaria: el organismo de Hacienda que gestiona los impuestos en España.' },
  { re: /BOE/, t: 'BOE', d: 'Boletín Oficial del Estado: el diario oficial donde se publican las leyes y las normas.' },
  { re: /Verifactu|VERI\*FACTU/, t: 'Verifactu', d: 'Sistema de la Agencia Tributaria para que los programas de facturación registren las facturas de modo que no se puedan cambiar sin dejar rastro.' },
  { re: /códigos? QR|QR/, t: 'Código QR', d: 'Cuadrado de puntos que se lee con la cámara del móvil. En una factura con Verifactu deja constancia de que existe y de sus datos esenciales.' },
  { re: /[Ff]acturas? rectificativas?|rectificativas?/, t: 'Factura rectificativa', d: 'Factura que corrige otra ya emitida. No se borra ni se edita la original: se emite una nueva que la identifica y recoge la diferencia.' },
  { re: /[Ff]acturas? simplificadas?/, t: 'Factura simplificada', d: 'Factura con menos datos que la normal. Con carácter general, se puede usar cuando el importe no pasa de 400 € con IVA incluido.' },
  { re: /[Ff]acturas? electrónicas?/, t: 'Factura electrónica', d: 'Factura en formato digital que se envía y se recibe por medios electrónicos, no en papel.' },
  { re: /NIF/, t: 'NIF', d: 'Número de Identificación Fiscal: el número con el que Hacienda identifica a cada persona o empresa.' },
  { re: /[Cc]onciliaci(?:ón|ones)(?: bancarias?)?|conciliar/, t: 'Conciliación bancaria', d: 'Comprobar que los movimientos del banco coinciden con lo anotado en la contabilidad (cobros y pagos de facturas) y explicar las diferencias.' },
  { re: /[Ee]xtracto bancario|extracto/, t: 'Extracto bancario', d: 'Listado de los movimientos de una cuenta del banco en un periodo.' },
  { re: /[Ll]ibro diario/, t: 'Libro diario', d: 'Registro, por orden de fechas, de todos los asientos de la empresa.' },
  { re: /asientos? contables?|asientos?/, t: 'Asiento contable', d: 'Anotación en la contabilidad. Siempre tiene una parte en el Debe y otra en el Haber, y las dos suman lo mismo.' },
  { re: /Plan General Contable|PGC/, t: 'Plan General Contable (PGC)', d: 'Norma que fija las cuentas y las reglas con las que las empresas españolas llevan la contabilidad.' },
  { re: /materias primas/, t: 'Materias primas', d: 'Materiales que la empresa transforma para fabricar lo que vende (por ejemplo, el acero en un taller).' },
  { re: /a ingresar/, t: 'A ingresar', d: 'Importe que hay que pagar a Hacienda.' },
  { re: /a compensar|compensar/, t: 'A compensar', d: 'Cuando el IVA pagado supera al cobrado, la diferencia queda a favor de la empresa para restarla en periodos siguientes (o se puede pedir su devolución).' },
  { re: /totales? de control/, t: 'Total de control', d: 'Una suma que sirve para comprobar que no se ha perdido ni cambiado ningún dato.' },
  { re: /trazabilidad|trazable/, t: 'Trazabilidad', d: 'Poder seguir el rastro de un documento o de un dato desde su origen hasta hoy.' },
  { re: /series?/, t: 'Serie', d: 'Grupo de facturas con su propia numeración correlativa, por ejemplo 2026-R-001 para las rectificativas.' },
  { re: /ERP/, t: 'ERP', d: 'Programa de gestión de la empresa que reúne compras, ventas, almacén y contabilidad.' },
  { re: /IA|inteligencia artificial/, t: 'IA', d: 'Inteligencia artificial: programas que pueden leer, escribir o clasificar como lo haría una persona, aunque pueden equivocarse.' },
  { re: /prompts?/, t: 'Prompt', d: 'La instrucción o pregunta que escribes a una herramienta de IA.' },
  { re: /BUSCARX/, t: 'BUSCARX', d: 'Función de Excel que busca un valor en una columna y devuelve el dato de otra columna de la misma fila.' },
  { re: /SUMAR\.SI\.CONJUNTO/, t: 'SUMAR.SI.CONJUNTO', d: 'Función de Excel que suma los importes que cumplen varias condiciones a la vez.' },
  { re: /RGPD/, t: 'RGPD', d: 'Reglamento General de Protección de Datos: la norma europea que regula cómo se pueden usar los datos personales.' },
  { re: /AEPD/, t: 'AEPD', d: 'Agencia Española de Protección de Datos: el organismo que vigila que se cumpla la protección de datos.' },
  { re: /datos personales/, t: 'Datos personales', d: 'Cualquier dato que identifica a una persona: nombre, NIF, domicilio, teléfono, cuenta bancaria, sueldo…' },
  { re: /[Aa]nonimiz\p{L}*/, t: 'Anonimizar', d: 'Quitar o cambiar los datos que identifican a una persona para que no se la pueda reconocer.' },
  { re: /pymes?/, t: 'Pyme', d: 'Pequeña y mediana empresa.' },
  { re: /S\.L\.P\./, t: 'S.L.P.', d: 'Sociedad Limitada Profesional: empresa de profesionales, por ejemplo una asesoría.' },
  { re: /S\.L\.|S\.A\./, t: 'S.L. / S.A.', d: 'Sociedad Limitada y Sociedad Anónima: dos tipos de empresa.' },
  { re: /SEPE/, t: 'SEPE', d: 'Servicio Público de Empleo Estatal: el organismo del empleo y de la formación para el empleo.' },
  { re: /estimaci(?:ón|ones) objetivas?/, t: 'Estimación objetiva', d: 'Forma de calcular el IRPF de una actividad con parámetros fijados por norma, no con los gastos reales. Es lo que habitualmente se llama «módulos».' },
  { re: /estimaci(?:ón|ones) directas?/, t: 'Estimación directa', d: 'Forma general de calcular el IRPF de una actividad: ingresos reales menos gastos reales.' },
  { re: /estimaci(?:ón|ones) indirectas?/, t: 'Estimación indirecta', d: 'Método que aplica la Administración cuando no puede determinar el rendimiento por otras vías.' },
  { re: /módulos/, t: 'Módulos', d: 'Nombre habitual de los sistemas en los que el rendimiento o las cuotas se calculan con parámetros fijados por norma (estimación objetiva del IRPF y régimen simplificado del IVA).' },
  { re: /régimen(?:es)? (?:simplificado|general|especiales?)/, t: 'Régimen del IVA', d: 'Forma de liquidar el IVA. El general es el normal; el simplificado y los demás especiales se aplican en casos concretos.' },
  { re: /recargo de equivalencia/, t: 'Recargo de equivalencia', d: 'Régimen de comerciantes minoristas: el IVA se paga mediante un recargo que les repercute su proveedor.' },
  { re: /criterio de caja/, t: 'Criterio de caja', d: 'Régimen especial del IVA en el que este se devenga y se deduce cuando se cobra o se paga.' },
  { re: /contribuciones especiales/, t: 'Contribuciones especiales', d: 'Tributo que se paga cuando una obra pública beneficia o aumenta el valor de tus bienes.' },
  { re: /[Ii]mpuestos? (?:directos?|indirectos?)|directos|indirectos?/, t: 'Directo / indirecto', d: 'Los impuestos directos gravan la renta o la riqueza (IRPF, Sociedades). Los indirectos gravan el consumo (IVA).' },
  { re: /[Tt]ributos?|[Tt]asas/, t: 'Tributo', d: 'Ingreso público exigido por una Administración. Se divide en tasas, contribuciones especiales e impuestos.' },
  { re: /Ley General Tributaria/, t: 'Ley General Tributaria', d: 'Ley 58/2003: la norma común de todos los impuestos (plazos, sanciones, prescripción…).' },
  { re: /Debe|Haber/, t: 'Debe y Haber', d: 'Las dos columnas de un asiento. En cada asiento, la suma del Debe es igual a la suma del Haber.' },
  { re: /[Ll]ibro mayor/, t: 'Libro mayor', d: 'Una hoja por cuenta con todos sus movimientos y su saldo. Es el diario reordenado por cuentas.' },
  { re: /pasa(?:r)? a mayor/, t: 'Pasar a mayor', d: 'Copiar cada línea de un asiento en la hoja de su cuenta del libro mayor.' },
  { re: /saldos? (?:deudor|acreedor)/, t: 'Saldo deudor / acreedor', d: 'Deudor: la cuenta tiene más Debe que Haber. Acreedor: tiene más Haber que Debe.' },
  { re: /saldos?/, t: 'Saldo', d: 'Lo que queda en una cuenta: la diferencia entre su Debe y su Haber.' },
  { re: /balance de comprobaci(?:ón)|sumas y saldos/, t: 'Balance de comprobación', d: 'Lista de todas las cuentas con su Debe, su Haber y su saldo. Sirve para comprobar que el Debe total es igual al Haber total.' },
  { re: /partida doble/, t: 'Partida doble', d: 'Regla básica de la contabilidad: cada hecho económico se anota dos veces, en el Debe de unas cuentas y en el Haber de otras, por el mismo importe.' },
  { re: /gestor[ií]as?/, t: 'Gestoría', d: 'Empresa o profesional que prepara y presenta los impuestos y papeles de otra empresa.' },
  { re: /cuadro de cuentas|plan de cuentas|planes? contables?/, t: 'Plan de cuentas', d: 'Catálogo oficial de cuentas, con su número y su nombre, que las empresas usan para anotar sus operaciones. En España, el del Plan General de Contabilidad.' },
  { re: /cargar|cargad[oa]s?|se carga(?:rá)?/, t: 'Cargar', d: 'Anotar un importe en el Debe de una cuenta.' },
  { re: /abonar|abonad[oa]s?|se abona(?:rá)?/, t: 'Abonar', d: 'Anotar un importe en el Haber de una cuenta.' },
  { re: /certificado de profesionalidad/, t: 'Certificado de profesionalidad', d: 'Título oficial que acredita que sabes hacer un trabajo concreto.' },
];

const MASTER = new RegExp('(?<![\\p{L}\\p{N}_])(?:' + TERMS.map((t) => '(' + t.re.source + ')').join('|') + ')(?![\\p{L}\\p{N}_])', 'gu');

// Devuelve las apariciones de términos en un texto: [{ start, end, term }]
export function findTerms(text) {
  const out = [];
  for (const m of text.matchAll(MASTER)) {
    const idx = m.slice(1).findIndex((g) => g !== undefined);
    out.push({ start: m.index, end: m.index + m[0].length, term: TERMS[idx] });
  }
  return out;
}

const SKIP = 'button, input, textarea, select, option, datalist, h1, a, script, style, pre, .pr-form, .gl, .practica .doc, .quiz .opt, #tip';

// Envuelve en <span class="gl"> los términos del texto visible (solo en navegador).
export function glossarize(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.nodeValue.trim() && !n.parentElement.closest(SKIP)) nodes.push(n);
  }
  for (const node of nodes) {
    const hits = findTerms(node.nodeValue);
    if (!hits.length) continue;
    const frag = document.createDocumentFragment();
    let pos = 0;
    for (const h of hits) {
      if (h.start > pos) frag.append(node.nodeValue.slice(pos, h.start));
      const s = document.createElement('span');
      s.className = 'gl';
      s.tabIndex = 0;
      s.dataset.gl = String(TERMS.indexOf(h.term));
      s.textContent = node.nodeValue.slice(h.start, h.end);
      frag.append(s);
      pos = h.end;
    }
    if (pos < node.nodeValue.length) frag.append(node.nodeValue.slice(pos));
    node.replaceWith(frag);
  }
}

// Burbuja de explicación: ratón, Ctrl+clic, toque en móvil y teclado.
export function initTips() {
  const tip = document.createElement('div');
  tip.id = 'tip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  document.body.append(tip);
  let current = null;

  const hide = () => { tip.hidden = true; current = null; };
  const show = (el) => {
    const term = TERMS[+el.dataset.gl];
    if (!term) return;
    current = el;
    tip.innerHTML = `<b></b><span></span>`;
    tip.firstChild.textContent = term.t;
    tip.lastChild.textContent = term.d;
    tip.hidden = false;
    const r = el.getBoundingClientRect();
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    let left = Math.min(Math.max(8, r.left), window.innerWidth - w - 8);
    let top = r.bottom + 8;
    if (top + h > window.innerHeight - 8) top = Math.max(8, r.top - h - 8);
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  };
  const term = (e) => e.target.closest?.('.gl');

  document.addEventListener('mouseover', (e) => { const el = term(e); if (el && el !== current) show(el); });
  document.addEventListener('mouseout', (e) => { const el = term(e); if (el && !el.contains(e.relatedTarget)) hide(); });
  document.addEventListener('focusin', (e) => { const el = term(e); if (el) show(el); });
  document.addEventListener('focusout', (e) => { if (term(e)) hide(); });
  document.addEventListener('click', (e) => {
    const el = term(e);
    if (el) show(el); else hide();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  window.addEventListener('scroll', hide, { passive: true });
}
