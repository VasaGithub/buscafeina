export default {
  id: 'm7',
  title: 'Caso práctico: cierre del tercer trimestre',
  minutes: 45,
  lead: 'Un cierre trimestral completo con los libros de facturas de la empresa del caso: del libro de facturas a la liquidación del IVA y su asiento, marcando en qué pasos puede ayudar la IA y en cuáles mandas tú.',
  sections: [
    {
      h: 'El orden de un cierre trimestral',
      html: `<ol>
<li><b>Conciliar bancos</b> hasta el último día del trimestre (módulo 5). <i>La IA ayuda a emparejar movimientos.</i></li>
<li><b>Revisar facturas</b> pendientes, duplicadas o sin contabilizar. <i>La IA ayuda a detectar rarezas.</i></li>
<li><b>Cuadrar el IVA</b>: libros de facturas frente al saldo de las cuentas 477 y 472. <i>La revisión es tuya.</i></li>
<li><b>Cuadrar retenciones</b>: lo retenido en nóminas y a profesionales frente al 4751.</li>
<li><b>Presentar</b> los modelos (303, 111, y 349 si hay operaciones UE) dentro de plazo. <i>La firma es de una persona.</i></li>
<li><b>Contabilizar la liquidación</b> y el pago.</li>
</ol>`,
    },
    {
      h: 'Los libros del trimestre',
      html: `<p>Estas son las facturas emitidas y recibidas por Talleres Ejemplo Anoia entre julio y septiembre de 2026:</p>
<div class="docslot" data-doc="T-EMITIDAS"></div>
<div class="docslot" data-doc="T-RECIBIDAS"></div>`,
    },
    {
      h: 'La hoja de trabajo del IVA',
      html: `<p>Antes de rellenar el modelo 303 conviene tener una hoja de cuadre. El IVA <b>devengado</b> (el de tus facturas emitidas) se anota en las casillas 07, 08 y 09 (base imponible y cuota al tipo del 21 %). El IVA <b>soportado deducible</b> va en el bloque de casillas 28 a 39, que recoge las bases y las cuotas deducibles de las operaciones corrientes y de los bienes de inversión. El <b>resultado de la liquidación</b> aparece en la casilla 71 (será «a ingresar» si es positivo). Todo ello, según las instrucciones oficiales del modelo 303. Revisa siempre las instrucciones del periodo para ubicar cada dato.</p>
<div class="docslot" data-doc="T-HOJA303"></div>`,
    },
    {
      h: 'El asiento de liquidación',
      html: `<p>Al liquidar, se cancelan las cuentas de IVA y la diferencia se lleva a Hacienda Pública acreedora (4750) si hay que ingresar, o deudora (4700) si sale a compensar o devolver. Cuando se paga, se carga la 4750 contra bancos.</p>
<div class="docslot" data-doc="T-DIARIO-3T"></div>`,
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
  practicas: [
    {
      id: 'p1',
      tipo: 'numero',
      titulo: 'IVA devengado del trimestre',
      enunciado: 'Con las tres facturas emitidas, ¿cuánto IVA devengado (cuota repercutida) hay en el trimestre, en euros?',
      docs: ['T-EMITIDAS-S'],
      answer: 1680,
      why: '840,00 + 525,00 + 315,00 = <b>1.680,00 €</b> (el 21 % de la base total de 8.000 €).',
    },
    {
      id: 'p2',
      tipo: 'numero',
      titulo: 'Resultado de la liquidación',
      enunciado: 'IVA devengado 1.680,00 € y IVA soportado 493,50 € (lo sumaste en el módulo 1). ¿Cuánto hay que ingresar, en euros?',
      docs: ['T-RECIBIDAS-S'],
      answer: 1186.5,
      why: '1.680,00 − 493,50 = <b>1.186,50 € a ingresar</b>. Como el devengado supera al soportado, el resultado es a ingresar.',
    },
  ],
  example: {
    html: `<p>Si en otro trimestre el IVA soportado fuese mayor que el devengado, el resultado sería <b>a compensar</b> (o a devolver, si se solicita) y la diferencia iría a la cuenta 4700 Hacienda Pública deudora por IVA.</p>`,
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
  sources: [
    { label: 'AEAT · Instrucciones del modelo 303 (2026)', url: 'https://sede.agenciatributaria.gob.es/Sede/todas-gestiones/impuestos-tasas/iva/modelo-303-iva-autoliquidacion_/instrucciones-2026.html', checked: '2026-12-09' },
  ],
};
