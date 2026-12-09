export default {
  id: 'm3',
  title: 'Qué puede hacer la IA en contabilidad',
  minutes: 30,
  lead: 'La IA es muy buena con tareas repetitivas que trabajan con texto y documentos. Aquí ves dónde ayuda de verdad y dónde no debes fiarte de ella.',
  sections: [
    {
      h: 'Dónde ayuda',
      html: `<ul>
<li><b>Leer facturas</b>: extrae fecha, proveedor, base, IVA y total de un PDF o una foto.</li>
<li><b>Proponer la cuenta contable</b> de un gasto según su descripción.</li>
<li><b>Conciliar el banco</b>: empareja movimientos con facturas por importe, fecha y concepto.</li>
<li><b>Detectar rarezas</b>: facturas duplicadas, importes que no cuadran con el IVA, proveedores nuevos con importes altos.</li>
<li><b>Redactar y resumir</b>: correos a proveedores, reclamaciones de pago, resúmenes de un cierre.</li>
</ul>`,
    },
    {
      h: 'Dónde no te puede sustituir',
      html: `<ul>
<li><b>Decidir el criterio fiscal</b>: si un gasto es deducible o cómo tributa una operación dudosa.</li>
<li><b>Dar un plazo, un modelo o un artículo como definitivo</b>: puede inventarlo o dar uno desactualizado.</li>
<li><b>Presentar declaraciones</b> sin que una persona las revise y las firme.</li>
</ul>
<p class="aviso">Regla de oro: la IA <b>propone</b>, tú <b>compruebas y decides</b>. Tu experiencia es lo que da valor al resultado.</p>`,
    },
  ],
  example: {
    html: `<p>Llega por correo la factura en PDF de un proveedor de Igualada. La herramienta propone: fecha 3 de diciembre, base 450 €, IVA 94,50 €, total 544,50 €, cuenta 629 (otros servicios).</p>
<p><b>Tu revisión:</b> sumas la base y el IVA, comparas el total con el PDF, compruebas el NIF y verificas que la cuenta es la que usa tu empresa. Si algo no cuadra, lo corriges antes de contabilizar.</p>`,
  },
  quiz: [
    {
      q: 'Una herramienta de IA extrae los datos de una factura. ¿Qué debes hacer antes de contabilizarla?',
      options: ['Nada: la IA no se equivoca con los números', 'Comprobar que base + IVA = total y revisar el NIF y la cuenta', 'Pedirle que repita el resultado hasta que salga igual', 'Contabilizarla y revisarla en el cierre'],
      answer: 1,
      why: 'La IA puede leer mal un importe o un NIF. Revisar que los números cuadran antes de contabilizar es lo que evita errores que luego llegan a las declaraciones.',
    },
    {
      q: '¿Cuál de estas tareas es la mejor candidata para apoyarte en la IA?',
      options: ['Decidir si un gasto es deducible en un caso dudoso', 'Emparejar cientos de movimientos del banco con facturas', 'Firmar la declaración del IVA', 'Responder a un requerimiento de Hacienda sin revisarlo'],
      answer: 1,
      why: 'Emparejar movimientos es repetitivo y fácil de verificar. Las decisiones fiscales dudosas y las firmas son responsabilidad de una persona.',
    },
    {
      q: 'La IA te dice con total seguridad un plazo de presentación. ¿Qué haces?',
      options: ['Lo uso, suena convincente', 'Lo contrasto con el calendario de la Agencia Tributaria', 'Le pregunto otra vez y me quedo con la respuesta más repetida', 'Lo apunto y lo confirmo cuando llegue la fecha'],
      answer: 1,
      why: 'La IA puede dar plazos inventados o antiguos con mucha seguridad. La fuente oficial es la única que cuenta.',
    },
  ],
  sources: [],
};
