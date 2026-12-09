export default {
  id: 'm12',
  title: 'Conciliación bancaria paso a paso',
  minutes: 35,
  lead: 'Comprobar que el saldo del banco y el de la contabilidad coinciden, y explicar con documentos cada diferencia. Primero se aprende a mano; en el módulo de IA y Excel verás cómo acelerarlo.',
  sections: [
    {
      h: 'Qué es y para qué sirve',
      html: `<p>La <b>conciliación bancaria</b> compara el <b>extracto del banco</b> con el <b>mayor de la cuenta 572 Bancos</b> de la contabilidad. En teoría los dos saldos deberían ser iguales, pero casi nunca lo son: hay movimientos que están en un lado y no en el otro. Conciliar es encontrarlos y explicarlos, uno por uno.</p>
<p>Sirve para detectar comisiones sin contabilizar, cobros o pagos que faltan, duplicados e importes mal anotados, y para cerrar cada trimestre con un saldo de banco fiable.</p>`,
    },
    {
      h: 'Por qué los saldos no coinciden',
      html: `<ul>
<li><b>Movimientos del banco que aún no están en la contabilidad:</b> comisiones, intereses, recibos domiciliados o cobros que no se habían anotado.</li>
<li><b>Movimientos de la contabilidad que aún no están en el banco:</b> una transferencia o un cheque emitido que el banco todavía no ha cargado.</li>
<li><b>Diferencias de importe:</b> se pagó 1.200 € de una factura de 1.210 €, o se anotó una cifra con los dígitos cambiados.</li>
<li><b>Duplicados o errores:</b> el mismo cobro anotado dos veces.</li>
</ul>`,
    },
    {
      h: 'El método, en cinco pasos',
      html: `<ol>
<li><b>Comprueba el saldo inicial.</b> El del extracto y el del mayor al empezar el periodo deben coincidir (o debes saber por qué no).</li>
<li><b>Empareja</b> cada movimiento del extracto con su asiento (por importe, fecha y concepto o número de factura) y márcalo.</li>
<li><b>Lista lo que queda sin emparejar</b> en cada lado.</li>
<li><b>Contabiliza lo que falte</b> (por ejemplo, la comisión: Debe 626, Haber 572) o anota una partida pendiente.</li>
<li><b>Comprueba</b> que, tras ajustar, el saldo contable coincide con el del banco. Guarda la hoja de conciliación como justificante.</li>
</ol>
<p>Ejemplo sencillo: la contabilidad dice 5.000 €, el banco 4.950 € y la única diferencia es una comisión de 50 € que no estaba anotada. Se contabiliza la comisión y los dos saldos pasan a ser 4.950 €.</p>`,
    },
    {
      h: 'Un asiento para cada diferencia',
      html: `<p>Una diferencia solo queda resuelta cuando se explica con un documento (factura, extracto, contrato) y, si procede, con un asiento. Por ejemplo, la comisión de mantenimiento del banco se contabiliza así:</p>
<div class="docslot" data-doc="T-DIARIO-COM"></div>
<p>Si el banco ha cargado un importe distinto del de la factura, no se «redondea»: se deja la diferencia pendiente en la cuenta del proveedor (400) hasta aclararla.</p>`,
    },
  ],
  practicas: [
    {
      id: 'p1',
      tipo: 'numero',
      titulo: 'Saldo según la contabilidad',
      enunciado: 'Este es el mayor de la cuenta 572 de septiembre sin la columna de saldo (saldo inicial incluido en el Debe). ¿Cuál es el saldo contable a fin de mes, en euros?',
      docs: ['T-MAYOR-572-S'],
      answer: 19094.5,
      why: '12.500 + 4.840 + 3.025 = 20.365 de Debe, menos 726 + 544,50 = 1.270,50 de Haber: <b>19.094,50 €</b>.',
    },
    {
      id: 'p2',
      tipo: 'numero',
      titulo: 'Diferencia con el banco',
      enunciado: 'El saldo contable es 19.094,50 €. Según el extracto de septiembre, el banco tiene 17.826,60 €. ¿Cuál es la diferencia a explicar, en euros?',
      docs: ['T-EXTRACTO'],
      answer: 1267.9,
      why: '19.094,50 − 17.826,60 = <b>1.267,90 €</b>. Se explica con tres movimientos del banco sin contabilizar: la comisión (18), el pago de la factura 2026/0412 (1.200) y el recibo de servicios online (49,90).',
    },
    {
      id: 'p3',
      tipo: 'numero',
      titulo: 'Lo que queda por pagar de una factura',
      enunciado: 'El banco ha cargado 1.200 € al pagar la factura 2026/0412 de Suministros Industriales Camps. ¿Cuánto queda pendiente de pagar de esa factura, en euros?',
      docs: ['R1'],
      answer: 10,
      why: 'La factura es de 1.210 € (1.000 + 210 de IVA) y se pagaron 1.200: <b>10,00 €</b> de diferencia que hay que aclarar con el proveedor (descuento, error o resto pendiente).',
    },
  ],
  example: {
    html: `<p>Esta es la hoja de conciliación terminada del caso. Parte del saldo contable, resta lo que el banco ya ha cargado y no está contabilizado, y llega al saldo del extracto:</p>
<div class="docslot" data-doc="T-CONC"></div>
<p>Con los tres asientos que faltan (la comisión, el pago de la factura y el recibo) la contabilidad y el banco quedan en 17.826,60 €.</p>`,
  },
  quiz: [
    {
      q: 'La conciliación bancaria compara…',
      options: ['Las facturas emitidas con las recibidas', 'El extracto del banco con el mayor de la cuenta 572', 'El IVA con el IRPF', 'Las nóminas con los pagos'],
      answer: 1,
      why: 'Se compara el saldo y los movimientos del banco con lo que dice la contabilidad en la cuenta de bancos (572).',
    },
    {
      q: 'El banco cobra una comisión de 18 € que no estaba anotada. ¿Qué haces?',
      options: ['Nada, es poco importe', 'La contabilizas: Debe 626, Haber 572', 'Cambias el saldo inicial', 'Se la reclamas al cliente'],
      answer: 1,
      why: 'Es un gasto financiero que reduce el banco. Se anota al Debe de 626 Servicios bancarios y al Haber de 572.',
    },
    {
      q: 'Has emitido una transferencia el día 30 y el banco la carga el día 2 del mes siguiente. ¿Qué ocurre en la conciliación del día 30?',
      options: ['Es un error grave', 'Es una partida pendiente: está en contabilidad y aún no en el banco', 'Hay que borrar el asiento', 'Es un cobro duplicado'],
      answer: 1,
      why: 'Es un caso habitual de diferencia temporal: el movimiento está en un lado y todavía no en el otro. Se anota como pendiente y desaparece al llegar al banco.',
    },
    {
      q: '¿Qué debes hacer si un pago del banco no coincide con el importe de la factura?',
      options: ['Redondear la factura', 'Dejar la diferencia pendiente y aclararla con el proveedor', 'Ignorarlo', 'Cambiar la factura'],
      answer: 1,
      why: 'No se retoca ni se redondea nada: se deja la diferencia pendiente hasta tener un documento que la explique.',
    },
  ],
  sources: [
    { label: 'BOE · Plan General de Contabilidad (Real Decreto 1514/2007): cuadro de cuentas y definiciones', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-19884', checked: '2026-12-09' },
  ],
};
