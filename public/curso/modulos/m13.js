export default {
  id: 'm13',
  title: 'Preparar la documentación fiscal para la gestoría',
  minutes: 30,
  lead: 'Cómo reunir, ordenar y enviar cada trimestre lo que una gestoría o un asesor necesita para preparar los impuestos, sin vueltas ni correcciones de última hora.',
  sections: [
    {
      h: 'Qué suele pedir una gestoría',
      html: `<p>Cada gestoría trabaja a su manera, así que <b>pregunta siempre qué formato y qué fechas prefiere</b>. Lo habitual es que necesite, para cada trimestre:</p>
<ul>
<li>Las <b>facturas emitidas</b> y su listado (libro de facturas emitidas).</li>
<li>Las <b>facturas recibidas</b> y su listado (libro de facturas recibidas).</li>
<li>Los <b>extractos bancarios</b> de todos los meses del trimestre.</li>
<li>Otros justificantes: nóminas, seguros sociales, recibos de alquiler, tickets de gastos.</li>
<li>Información sobre cambios: altas, bajas, inversiones, préstamos.</li>
</ul>`,
    },
    {
      h: 'Ordena antes de enviar',
      html: `<p>Una carpeta ordenada ahorra tiempo y errores. Un esquema sencillo es una carpeta por trimestre con subcarpetas:</p>
<pre>2026-3T/
  Emitidas/    2026-031_CarroceriasModelo.pdf
  Recibidas/   2026-07-08_SuministrosIndustriales_2026-0412.pdf
  Bancos/      2026-07_extracto.pdf   2026-08_extracto.pdf   2026-09_extracto.pdf
  Otros/       nominas, seguros sociales, alquiler
  Resumen.xlsx</pre>
<p>Reglas útiles: <b>un archivo por factura</b>, con la fecha, el proveedor o cliente y el número en el nombre; <b>nada duplicado</b>; y <b>todos los meses completos</b>.</p>`,
    },
    {
      h: 'Revisa antes de enviar: lista de comprobación',
      html: `<ol>
<li><b>Numeración correlativa</b> en las facturas emitidas, sin saltos; las rectificativas, con su propia serie (módulo 1).</li>
<li><b>Cada factura completa</b>: fecha, datos de emisor y receptor, base, IVA y total. Si falta un dato, pídela corregida.</li>
<li><b>Totales de control</b>: suma de bases y de cuotas de cada libro, para que el resumen se pueda comprobar rápido.</li>
<li><b>Bancos conciliados</b> hasta el último día del trimestre (módulo 12).</li>
<li><b>Sin datos de más</b>: envía solo lo necesario.</li>
</ol>
<div class="docslot" data-doc="T-ENVIO"></div>`,
    },
    {
      h: 'La hoja resumen',
      html: `<p>Un resumen de una página facilita la revisión: bases y cuotas de emitidas y de recibidas, y el resultado que sale de restar. No es el modelo oficial: es el cuadre previo (módulo 7).</p>
<div class="docslot" data-doc="T-HOJA303"></div>`,
    },
    {
      h: 'Enviar con seguridad y a tiempo',
      html: `<ul>
<li><b>Datos personales:</b> las facturas llevan nombres, NIF y domicilios. Usa el canal que te indique la gestoría (plataforma segura, carpeta compartida con acceso controlado) y evita mandar documentos por vías que no controlas. Repasa el módulo 6.</li>
<li><b>Fechas:</b> los plazos de presentación de cada modelo están en el módulo 1. Envía los documentos con margen: la gestoría necesita tiempo para revisarlos y, si hay errores, para que los corrijas.</li>
<li><b>Una sola versión:</b> si corriges algo, avisa claramente de qué archivo sustituye a cuál.</li>
<li><b>Confirmación:</b> pide acuse de recibo y guarda copia de lo enviado.</li>
</ul>`,
    },
  ],
  practicas: [
    {
      id: 'p1',
      tipo: 'marcar',
      titulo: 'Revisa la carpeta antes de enviarla',
      enunciado: 'Esta es la carpeta del 3T de Talleres Ejemplo Anoia. Pulsa los dos elementos que NO se deberían enviar tal cual y comprueba.',
      docs: ['T-ENVIO'],
      correctas: ['row-2', 'row-3'],
      why: 'Faltan los extractos de <b>julio y agosto</b> (hay que enviar todos los meses del trimestre) y la <b>factura 2026-034 está incompleta</b> (sin fecha ni domicilio, ver módulo 1): hay que corregirla antes.',
    },
    {
      id: 'p2',
      tipo: 'numero',
      titulo: 'Totales de control del libro de recibidas',
      enunciado: 'Para la hoja resumen necesitas la suma de las bases imponibles del libro de facturas recibidas. ¿Cuánto es, en euros?',
      docs: ['T-RECIBIDAS-S'],
      answer: 2350,
      why: '1.000 + 600 + 450 + 300 = <b>2.350,00 €</b> de base. Con el 21 % de IVA, 493,50 € de cuota soportada.',
    },
  ],
  example: {
    html: `<p>Un mensaje sencillo para acompañar el envío: «Os envío la carpeta del 3T 2026 con facturas emitidas y recibidas, extractos de julio a septiembre y la hoja resumen. Las bases suman 8.000 € en emitidas y 2.350 € en recibidas. La factura 2026-034 está en corrección y os la mando en cuanto la tenga completa. ¿Me confirmáis la recepción?»</p>`,
  },
  quiz: [
    {
      q: '¿Qué conviene preguntar a la gestoría antes de enviar la documentación?',
      options: ['Nada, se envía lo que sea', 'El formato, el canal y las fechas que prefiere', 'Si puede dejar de revisar nada', 'Cuánto IVA pagará la competencia'],
      answer: 1,
      why: 'Cada gestoría tiene su método. Preguntarlo evita reenvíos y retrasos.',
    },
    {
      q: 'Al enviar las facturas por correo o por una plataforma, ¿qué debes cuidar especialmente?',
      options: ['Los nombres de archivo graciosos', 'Que los datos personales viajen por un canal seguro', 'Que todo esté en un único PDF enorme', 'Enviar las facturas dos veces'],
      answer: 1,
      why: 'Las facturas contienen datos personales (nombres, NIF, domicilios). Usa el canal seguro que te indique la gestoría.',
    },
    {
      q: 'Detectas que una factura emitida no tiene fecha. ¿Qué haces antes de enviar la carpeta?',
      options: ['La envías igual', 'La corriges o emites la rectificación correspondiente y la envías completa', 'La borras', 'Le pones la fecha que quieras'],
      answer: 1,
      why: 'Una factura incompleta no cumple el Reglamento de facturación. Se corrige o se rectifica por el procedimiento adecuado antes de enviarla.',
    },
  ],
  sources: [
    { label: 'AEPD · Sumario de recomendaciones sobre el uso de IA generativa', url: 'https://www.aepd.es/guias/sumario-recomendaciones-iag-aepd.pdf', checked: '2026-12-09' },
  ],
};
