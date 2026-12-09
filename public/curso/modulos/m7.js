export default {
  id: 'm7',
  title: 'Casos prácticos: cierre de trimestre',
  minutes: 40,
  lead: 'Un cierre trimestral paso a paso, con un caso numérico y marcando en qué pasos puede ayudar la IA y en cuáles tienes que mandar tú.',
  sections: [
    {
      h: 'El orden de un cierre trimestral',
      html: `<ol>
<li><b>Conciliar bancos</b> hasta el último día del trimestre. <i>La IA ayuda a emparejar movimientos.</i></li>
<li><b>Revisar facturas</b> pendientes, duplicadas o sin contabilizar. <i>La IA ayuda a detectar rarezas.</i></li>
<li><b>Cuadrar el IVA</b>: saldo de 477 y 472 frente a los libros de facturas. <i>La revisión es tuya.</i></li>
<li><b>Cuadrar retenciones</b>: lo retenido en nóminas y a profesionales frente al 4751.</li>
<li><b>Presentar</b> los modelos (303, 111, y 349 si hay operaciones UE) dentro de plazo. <i>La firma es de una persona.</i></li>
<li><b>Contabilizar la liquidación</b> y el pago.</li>
</ol>`,
    },
    {
      h: 'Con y sin IA: dónde se nota el ahorro',
      html: `<table class="tabla">
<tr><th>Paso</th><th>Sin IA</th><th>Con IA (revisada)</th></tr>
<tr><td>Conciliación</td><td>Emparejar a mano o con filtros</td><td>La IA propone, tú validas las dudas</td></tr>
<tr><td>Facturas raras</td><td>Revisión visual</td><td>Aviso de duplicados e importes atípicos</td></tr>
<tr><td>Cuadre del IVA</td><td>Comparar listados</td><td>Igual: se revisa con totales de control</td></tr>
</table>`,
    },
  ],
  example: {
    html: `<p>Al cierre del trimestre: IVA repercutido (477) = <b>8.400 €</b>, IVA soportado (472) = <b>5.250 €</b>. Sin otras regularizaciones:</p>
<p><b>8.400 − 5.250 = 3.150 €</b> a ingresar en el modelo 303.</p>
<table class="tabla"><tr><th>Debe</th><th>Haber</th></tr>
<tr><td>477 H.P. IVA repercutido ..... 8.400</td><td></td></tr>
<tr><td></td><td>472 H.P. IVA soportado ..... 5.250</td></tr>
<tr><td></td><td>4750 H.P. acreedora por IVA ..... 3.150</td></tr></table>
<p>Cuando se paga, se carga la 4750 contra bancos.</p>`,
  },
  quiz: [
    {
      q: 'IVA repercutido del trimestre: 6.000 €. IVA soportado deducible: 4.200 €. ¿Cuál es el resultado, sin otras regularizaciones?',
      options: ['1.800 € a ingresar', '1.800 € a compensar', '10.200 € a ingresar', '4.200 € a ingresar'],
      answer: 0,
      why: 'Repercutido menos soportado: 6.000 − 4.200 = 1.800 €. Como el repercutido es mayor, resulta a ingresar.',
    },
    {
      q: 'En la contabilización de la liquidación del IVA, ¿qué cuentas se cancelan?',
      options: ['400 y 410', '477 y 472', '600 y 700', '4751 y 640'],
      answer: 1,
      why: 'Se cancelan 477 (repercutido) y 472 (soportado), y la diferencia va a 4750 (a ingresar) o 4700 (a compensar o devolver).',
    },
    {
      q: '¿Qué paso del cierre debe seguir en manos de una persona, aunque uses IA?',
      options: ['Ordenar el extracto del banco', 'Revisar los totales y firmar la presentación de los modelos', 'Redactar un correo a un proveedor', 'Resumir las facturas del trimestre'],
      answer: 1,
      why: 'La revisión final y la presentación son responsabilidad tuya. La IA puede preparar el trabajo, pero no firmar por ti.',
    },
  ],
  sources: [],
};
