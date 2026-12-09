export default {
  id: 'm11',
  title: 'El libro mayor y el balance de comprobación',
  minutes: 30,
  lead: 'El diario ordena los asientos por fecha. El mayor los reordena por cuenta, para ver de un vistazo cuánto se ha movido y qué saldo queda en cada una. Aprenderás a pasar del diario al mayor, a calcular saldos y a comprobar que todo cuadra.',
  sections: [
    {
      h: 'Diario y mayor: dos formas de mirar lo mismo',
      html: `<ul>
<li><b>Libro diario:</b> todos los asientos, por orden de fechas. Responde a «¿qué pasó el 14 de julio?».</li>
<li><b>Libro mayor:</b> una hoja por cuenta, con todos sus movimientos. Responde a «¿cuánto nos deben los clientes?» o «¿cuánto IVA hemos soportado?».</li>
</ul>
<p>Cada línea de un asiento aparece una vez en el diario y otra vez en el mayor de su cuenta. Por eso se dice que se <b>«pasa a mayor»</b>: cada línea se copia en la hoja de la cuenta con su fecha, su concepto y su importe, al Debe o al Haber.</p>`,
    },
    {
      h: 'Cómo se lee una cuenta de mayor',
      html: `<p>Una cuenta de mayor tiene Debe, Haber y <b>saldo</b>. Las cuentas de IVA soportado y de clientes aumentan al Debe; las de proveedores y IVA repercutido, al Haber. El saldo se calcula acumulando línea a línea:</p>
<ul>
<li>Si la cuenta tiene más Debe que Haber, su saldo es <b>deudor</b> (Debe − Haber).</li>
<li>Si tiene más Haber que Debe, su saldo es <b>acreedor</b> (Haber − Debe).</li>
</ul>
<p>Esta es la cuenta del IVA soportado del trimestre. Cada línea es una factura recibida (las del módulo 1) y el saldo final, <b>493,50 €</b>, es el IVA que se podrá deducir:</p>
<div class="docslot" data-doc="T-MAYOR-472"></div>`,
    },
    {
      h: 'La cuenta de clientes: cuánto nos deben',
      html: `<p>La cuenta 430 Clientes sube con cada factura emitida (Debe) y baja con cada cobro (Haber). El saldo es lo que aún falta por cobrar:</p>
<div class="docslot" data-doc="T-MAYOR-430"></div>
<p>La cuenta se queda con 1.815 € de saldo deudor: es la factura 2026-033, todavía sin cobrar. Una cuenta de clientes que no baja con los cobros es una pista de que falta contabilizar algo (módulo 12).</p>`,
    },
    {
      h: 'El balance de comprobación (de sumas y saldos)',
      html: `<p>El <b>balance de comprobación</b> es una lista con todas las cuentas del mayor, con la suma de su Debe, la suma de su Haber y su saldo. Sirve para comprobar que no se ha roto la partida doble: <b>la suma de todos los Debe tiene que ser igual a la suma de todos los Haber</b>, y la de los saldos deudores igual a la de los acreedores.</p>
<p>Si no coincide, hay un asiento descuadrado, una línea no pasada a mayor o un saldo mal calculado. Se busca la diferencia empezando por las cuentas con más movimiento.</p>`,
    },
  ],
  practicas: [
    {
      id: 'p1',
      tipo: 'numero',
      titulo: 'Total del Debe de una cuenta',
      enunciado: 'Mira el mayor de la cuenta 430 Clientes (sin la columna de saldo). ¿Cuánto suma la columna Debe, en euros?',
      docs: ['T-MAYOR-430-S'],
      answer: 9680,
      why: '4.840 + 3.025 + 1.815 = <b>9.680,00 €</b> son las tres facturas emitidas del trimestre. Los cobros (7.865 €) suman en el Haber.',
    },
    {
      id: 'p2',
      tipo: 'numero',
      titulo: 'Saldo de una cuenta',
      enunciado: 'En esa cuenta, el Debe suma 9.680 € y el Haber 7.865 €. ¿Cuál es el saldo (deudor), en euros?',
      docs: ['T-MAYOR-430-S'],
      answer: 1815,
      why: '9.680 − 7.865 = <b>1.815,00 €</b> de saldo deudor: lo que los clientes todavía nos deben.',
    },
    {
      id: 'p3',
      tipo: 'marcar',
      titulo: 'Encuentra el saldo mal calculado',
      enunciado: 'Este balance de comprobación parcial tiene un saldo mal calculado. Pulsa la cuenta equivocada y comprueba.',
      docs: ['T-BALANCE-ERR'],
      correctas: ['row-2'],
      why: 'La cuenta 477 tiene solo Haber (1.680 €), así que su saldo acreedor es <b>1.680,00 €</b>, no 1.860,00 €. Dos cifras intercambiadas: un error muy típico.',
    },
  ],
  example: {
    html: `<p>Antes de liquidar el IVA se mira el mayor de la 472 (soportado) y el de la 477 (repercutido): sus saldos tienen que coincidir con los totales de los libros de facturas (493,50 € y 1.680,00 €). Si no, hay una factura sin contabilizar o con otra cuenta.</p>`,
  },
  quiz: [
    {
      q: '¿Qué diferencia hay entre el libro diario y el libro mayor?',
      options: ['El diario va por cuentas y el mayor por fechas', 'El diario va por fechas y el mayor por cuentas', 'Son lo mismo', 'El mayor solo lleva el IVA'],
      answer: 1,
      why: 'El diario ordena los asientos por fecha. El mayor agrupa los movimientos de cada cuenta.',
    },
    {
      q: 'Una cuenta tiene 5.000 € de Debe y 3.200 € de Haber. ¿Qué saldo tiene?',
      options: ['1.800 € deudor', '1.800 € acreedor', '8.200 € deudor', '3.200 € acreedor'],
      answer: 0,
      why: 'Hay más Debe que Haber: 5.000 − 3.200 = 1.800 €, saldo deudor.',
    },
    {
      q: '¿Para qué sirve el balance de comprobación?',
      options: ['Para presentar el IVA', 'Para comprobar que el Debe total es igual al Haber total', 'Para emitir facturas', 'Para calcular el Impuesto sobre Sociedades'],
      answer: 1,
      why: 'Si la suma de todos los Debe no coincide con la de todos los Haber, hay un fallo en algún asiento o en el paso a mayor.',
    },
  ],
  sources: [
    { label: 'BOE · Plan General de Contabilidad (Real Decreto 1514/2007): cuadro de cuentas y definiciones', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-19884', checked: '2026-12-09' },
  ],
};
