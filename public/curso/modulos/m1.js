export default {
  id: 'm1',
  title: 'Repaso fiscal con un caso real',
  minutes: 40,
  lead: 'Lo que una empresa espera que sepas de impuestos si llevas la contabilidad, trabajado con facturas reales de ejemplo: qué se declara, con qué modelo y cómo se refleja en los asientos.',
  sections: [
    {
      h: 'Los modelos que más se preguntan',
      html: `<table class="tabla">
<tr><th>Impuesto</th><th>Modelo</th><th>Qué es</th></tr>
<tr><td>IVA</td><td><b>303</b></td><td>Autoliquidación periódica (trimestral en la mayoría de pymes).</td></tr>
<tr><td>IVA</td><td><b>390</b></td><td>Resumen anual del IVA.</td></tr>
<tr><td>IRPF</td><td><b>111</b></td><td>Retenciones de trabajadores y profesionales (trimestral o mensual).</td></tr>
<tr><td>IRPF</td><td><b>190</b></td><td>Resumen anual de las retenciones del 111.</td></tr>
<tr><td>Sociedades</td><td><b>200</b></td><td>Declaración anual del Impuesto sobre Sociedades.</td></tr>
<tr><td>Sociedades</td><td><b>202</b></td><td>Pagos fraccionados a cuenta del impuesto.</td></tr>
<tr><td>Informativa</td><td><b>347</b></td><td>Operaciones con clientes y proveedores que superan 3.005,06 € al año.</td></tr>
<tr><td>Informativa</td><td><b>349</b></td><td>Operaciones con empresas de otros países de la UE.</td></tr>
</table>
<p>Fíjate en el patrón: el <b>303</b> y el <b>111</b> se presentan durante el año y tienen un resumen anual (<b>390</b> y <b>190</b>).</p>`,
    },
    {
      h: 'Plazos: qué decir con seguridad',
      html: `<p>Con carácter general, el 303 trimestral se presenta del <b>1 al 20 de abril, julio y octubre</b>, y el del cuarto trimestre en enero. El pago fraccionado del Impuesto sobre Sociedades (modelo 202) se hace en los <b>primeros 20 días naturales de abril, octubre y diciembre</b>.</p>
<p class="aviso">Para el resto de plazos, en una entrevista basta con decir: «lo confirmo siempre en el calendario del contribuyente de la Agencia Tributaria». Es lo que hace un buen profesional. Los plazos pueden moverse si el último día cae en festivo o fin de semana.</p>`,
    },
    {
      h: 'El caso que usaremos en todo el curso',
      html: `<p><b>Talleres Ejemplo Anoia, S.L.</b> es un taller metálico <b>inventado</b> de Igualada. Trabajaremos con sus facturas y su banco del <b>tercer trimestre de 2026</b>. Los documentos son reales en formato y contenido, pero los nombres, NIF, direcciones e importes son <b>ficticios</b>: nada de lo que verás corresponde a una empresa o persona real.</p>
<p class="aviso">Cada documento lleva la marca «EJEMPLO · DATOS FICTICIOS». Es una buena costumbre: así nunca se confunde un ejemplo con un documento verdadero.</p>`,
    },
    {
      h: 'Una factura recibida, campo a campo',
      html: `<p>Esta es una factura de un proveedor de la empresa:</p>
<div class="docslot" data-doc="R1"></div>
<p>Según el Reglamento de facturación (Real Decreto 1619/2012, artículo 6), toda factura debe incluir, entre otros datos:</p>
<ul>
<li>número y, en su caso, serie (la numeración es correlativa dentro de cada serie);</li>
<li>fecha de expedición;</li>
<li>nombre o razón social del que emite y del destinatario, y el NIF de quien emite;</li>
<li>domicilio de ambos;</li>
<li>descripción de la operación, precio unitario sin impuesto y descuentos;</li>
<li>tipo o tipos de IVA aplicados y la <b>cuota repercutida, anotada por separado</b>;</li>
<li>la fecha de la operación, si es distinta de la de expedición.</li>
</ul>
<p>Hay un caso especial: la <b>factura simplificada</b> puede expedirse, con carácter general, cuando el importe no pasa de <b>400 € con IVA incluido</b> (artículo 4). Lleva menos datos (artículo 7).</p>`,
    },
    {
      h: 'Cómo se contabiliza',
      html: `<p>La factura anterior (1.000 € más 210 € de IVA al 21 %, total 1.210 €) se registra así:</p>
<div class="docslot" data-doc="T-DIARIO-R1"></div>
<ul>
<li><b>601</b> Compras de materias primas: el gasto, sin IVA.</li>
<li><b>472</b> H.P. IVA soportado: el IVA que podrás deducir.</li>
<li><b>400</b> Proveedores: lo que se debe, con IVA.</li>
</ul>
<p>Las cuentas del Plan General Contable (Real Decreto 1514/2007) que usa el curso son las habituales; si tu empresa trabaja con subcuentas propias, adáptalas a tu plan.</p>`,
    },
    {
      h: '¿Cuánto tiempo hay que guardar las facturas?',
      html: `<p>Hay tres plazos distintos y conviene no mezclarlos:</p>
<ul>
<li><b>Normativa fiscal: el plazo de prescripción, que es de cuatro años.</b> El Reglamento de facturación (artículo 19) obliga a conservar las facturas recibidas y las copias de las emitidas durante el plazo previsto en la Ley General Tributaria, y su artículo 66 fija en <b>cuatro años</b> la prescripción del derecho de la Administración a liquidar.</li>
<li><b>Normativa mercantil: seis años.</b> El Código de Comercio (artículo 30) obliga a los empresarios a conservar libros, correspondencia, documentación y justificantes <b>seis años</b>, contados desde el último asiento realizado en los libros.</li>
<li><b>Caso especial: diez años.</b> El artículo 66 bis de la Ley General Tributaria permite a Hacienda comprobar hasta diez años después las bases o cuotas pendientes de compensar y las deducciones pendientes de aplicar.</li>
</ul>
<p>En la práctica, una empresa suele guardar la documentación <b>al menos seis años</b>, y más si tiene bases o cuotas pendientes de compensar. Si dudas en un caso concreto, consulta a tu asesor o a la Agencia Tributaria.</p>`,
    },
  ],
  practicas: [
    {
      id: 'p1',
      tipo: 'marcar',
      titulo: 'Revisa una factura antes de contabilizarla',
      enunciado: 'Esta factura emitida por Talleres Ejemplo Anoia tiene fallos. Pulsa sobre todos los campos que están mal o faltan y luego comprueba.',
      docs: ['F-ERR'],
      correctas: ['fecha', 'receptor-dom', 'cuota', 'total'],
      why: 'Falta la <b>fecha de expedición</b> y el <b>domicilio del cliente</b> (artículo 6 del Real Decreto 1619/2012). Además la <b>cuota está mal calculada</b>: el 21 % de 2.000 € son 420 €, no 400 €, y por eso el <b>total</b> también es incorrecto (debería ser 2.420 €).',
    },
    {
      id: 'p2',
      tipo: 'numero',
      titulo: 'Suma el IVA soportado del trimestre',
      enunciado: 'Estas son las facturas recibidas por la empresa en el tercer trimestre. ¿Cuánto IVA soportado suman (en euros)?',
      docs: ['T-RECIBIDAS-S'],
      answer: 493.5,
      why: 'IVA de cada factura: 210,00 + 126,00 + 94,50 + 63,00 = <b>493,50 €</b>. Ese será el IVA soportado a deducir en el modelo 303.',
    },
  ],
  example: {
    html: `<p>Resumen del caso: de las cuatro facturas recibidas del trimestre, la de 1.000 € es materia prima, la de 600 € es electricidad, la de 450 € es transporte y la de 300 € es asesoría. En el módulo 7 las usaremos para cerrar el trimestre completo.</p>`,
  },
  quiz: [
    {
      q: '¿Qué modelo es el resumen anual de las retenciones de IRPF que se declaran trimestralmente en el 111?',
      options: ['Modelo 190', 'Modelo 347', 'Modelo 349', 'Modelo 390'],
      answer: 0,
      why: 'El 190 resume cada año las retenciones del 111. El 390 es el resumen anual del IVA, el 347 informa de operaciones con terceros y el 349 de operaciones dentro de la UE.',
    },
    {
      q: 'Recibes una factura de un proveedor con IVA. ¿En qué cuenta registras ese IVA?',
      options: ['477 IVA repercutido', '472 IVA soportado', '4751 retenciones practicadas', '400 Proveedores'],
      answer: 1,
      why: 'El IVA de las facturas recibidas va al 472 (soportado), porque es IVA que podrás deducir. El 477 es el IVA de las facturas que emites.',
    },
    {
      q: '¿A partir de qué importe anual con un mismo cliente o proveedor hay que incluirlo en el modelo 347?',
      options: ['300,51 €', '3.005,06 €', '6.000 €', '30.050,61 €'],
      answer: 1,
      why: 'El umbral del modelo 347 es 3.005,06 € al año (IVA incluido), por cliente o proveedor. Compruébalo siempre en la página oficial del modelo por si cambia.',
    },
    {
      q: '¿Hasta qué importe, con IVA incluido, se puede expedir con carácter general una factura simplificada?',
      options: ['150 €', '400 €', '1.000 €', '3.000 €'],
      answer: 1,
      why: 'El artículo 4.1 del Reglamento de facturación fija 400 € con IVA incluido con carácter general. El límite de 3.000 € solo vale para actividades concretas que enumera el propio artículo.',
    },
  ],
  sources: [
    { label: 'BOE · Reglamento de facturación (Real Decreto 1619/2012): artículos 4, 6, 7 y 19', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696', checked: '2026-12-09' },
    { label: 'BOE · Ley General Tributaria (Ley 58/2003): artículos 66 y 66 bis', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186', checked: '2026-12-09' },
    { label: 'BOE · Código de Comercio: artículo 30 (conservación de la documentación)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1885-6627', checked: '2026-12-09' },
    { label: 'AEAT · Manual práctico del IVA 2026: plazos de presentación', url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-iva-2026/capitulo-08-gestion-iva/autoliquidaciones-iva/plazos-presentacion.html', checked: '2026-12-09' },
    { label: 'AEAT · Manual de Sociedades: plazo del modelo 202', url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-sociedades-2025/capitulo-15-pago-fraccionado-is-2026/pago-fraccionado-is-2026/plazo-presentacion-modelo-202.html', checked: '2026-12-09' },
    { label: 'AEAT · Modelo 347', url: 'https://sede.agenciatributaria.gob.es/Sede/procedimientos/GI27.shtml', checked: '2026-12-09' },
  ],
};
