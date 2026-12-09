export default {
  id: 'm1',
  title: 'Repaso fiscal para entrevistas',
  minutes: 35,
  lead: 'Lo que una empresa espera que sepas de impuestos si llevas la contabilidad: qué se declara, con qué modelo y cómo se relaciona con los asientos.',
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
      h: 'Cómo se refleja en la contabilidad',
      html: `<ul>
<li><b>472</b> Hacienda Pública, IVA soportado: el IVA de las facturas que recibes.</li>
<li><b>477</b> Hacienda Pública, IVA repercutido: el IVA de las facturas que emites.</li>
<li><b>4751</b> Hacienda Pública, acreedora por retenciones practicadas: lo retenido a trabajadores y profesionales y pendiente de ingresar.</li>
<li><b>4750 / 4700</b> Hacienda Pública, acreedora o deudora por IVA: el resultado de la liquidación.</li>
</ul>`,
    },
  ],
  example: {
    html: `<p>Recibes la factura de un proveedor: base <b>1.000 €</b> más IVA general del <b>21 %</b> (210 €). Total <b>1.210 €</b>.</p>
<table class="tabla"><tr><th>Debe</th><th>Haber</th></tr>
<tr><td>600 Compras ........ 1.000</td><td></td></tr>
<tr><td>472 H.P. IVA soportado ........ 210</td><td></td></tr>
<tr><td></td><td>400 Proveedores ........ 1.210</td></tr></table>
<p>Esos 210 € se restarán del IVA repercutido cuando liquides el modelo 303.</p>`,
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
  ],
  sources: [
    { label: 'AEAT · Manual práctico del IVA 2026: plazos de presentación', url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-iva-2026/capitulo-08-gestion-iva/autoliquidaciones-iva/plazos-presentacion.html', checked: '2026-12-09' },
    { label: 'AEAT · Manual de Sociedades: plazo del modelo 202', url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-sociedades-2025/capitulo-15-pago-fraccionado-is-2026/pago-fraccionado-is-2026/plazo-presentacion-modelo-202.html', checked: '2026-12-09' },
    { label: 'AEAT · Modelo 347', url: 'https://sede.agenciatributaria.gob.es/Sede/procedimientos/GI27.shtml', checked: '2026-12-09' },
  ],
};
