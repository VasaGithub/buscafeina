export default {
  id: 'm14',
  title: 'Los planes contables: el cuadro de cuentas',
  minutes: 30,
  lead: 'Toda la contabilidad se apoya en un plan de cuentas. Aquí aprenderás cómo está organizado el Plan General de Contabilidad, cómo leer el número de una cuenta y cómo encontrar la cuenta adecuada para cada operación.',
  sections: [
    {
      h: 'Qué es un plan contable',
      html: `<p>Un <b>plan contable</b> es el catálogo oficial de cuentas que las empresas usan para anotar sus operaciones, con un número y un nombre para cada una, y las reglas para usarlas. Gracias a él, dos empresas distintas llaman igual a las mismas cosas y sus contabilidades se pueden leer y comparar.</p>
<p>En España el referente es el <b>Plan General de Contabilidad (PGC)</b>, aprobado por el Real Decreto 1514/2007. Contiene cinco partes: marco conceptual, normas de registro y valoración, cuentas anuales, <b>cuadro de cuentas</b> y definiciones y relaciones contables. En el curso usamos las dos últimas.</p>
<p>El propio real decreto indica que se aprueba aparte un <b>Plan General de Contabilidad de PYMES</b>, que pueden aplicar las empresas que cumplan las condiciones que se fijan en su norma. Para saber cuál te corresponde, consulta la norma vigente o pregunta a tu asesor; aquí trabajamos con el plan general.</p>`,
    },
    {
      h: 'Los nueve grupos',
      html: `<p>El cuadro de cuentas se divide en <b>nueve grupos</b>, y el primer número de cada cuenta indica a cuál pertenece:</p>
<div class="docslot" data-doc="T-GRUPOS"></div>
<p>Los grupos 1 a 5 son las cuentas de <b>balance</b> (lo que la empresa tiene y debe). Los grupos 6 y 7 recogen <b>gastos e ingresos</b> y forman la cuenta de pérdidas y ganancias.</p>`,
    },
    {
      h: 'Cómo leer el número de una cuenta',
      html: `<p>Los dígitos van de lo general a lo concreto. Tomemos la 4750:</p>
<ul>
<li><b>4</b>: grupo 4, acreedores y deudores por operaciones comerciales.</li>
<li><b>47</b>: subgrupo «Administraciones públicas».</li>
<li><b>475</b>: cuenta «Hacienda Pública, acreedora por conceptos fiscales».</li>
<li><b>4750</b>: desglose de la anterior, «Hacienda Pública, acreedora por IVA».</li>
</ul>
<p>Igual ocurre con la 623, «Servicios de profesionales independientes»: grupo 6 (gastos), subgrupo 62 (servicios exteriores), cuenta 623. El propio plan prevé que las empresas adapten y desglosen sus cuentas a las características de su actividad cuando necesitan más detalle, manteniendo la estructura de grupos y subgrupos.</p>`,
    },
    {
      h: 'Las cuentas que más usarás',
      html: `<table class="tabla">
<tr><th>Cuenta</th><th>Para qué sirve</th></tr>
<tr><td><b>400</b> Proveedores</td><td>Deudas por compras de mercancías y otros bienes</td></tr>
<tr><td><b>410</b> Acreedores por prestaciones de servicios</td><td>Deudas con quien nos presta servicios (transporte, asesoría, electricidad…)</td></tr>
<tr><td><b>430</b> Clientes</td><td>Lo que nos deben los clientes por ventas y servicios</td></tr>
<tr><td><b>472</b> H.P. IVA soportado</td><td>IVA de las compras, que se podrá deducir</td></tr>
<tr><td><b>477</b> H.P. IVA repercutido</td><td>IVA de las ventas, que hay que ingresar</td></tr>
<tr><td><b>572</b> Bancos</td><td>Dinero en cuentas corrientes</td></tr>
<tr><td><b>601</b> Compras de materias primas</td><td>Materiales que se transforman</td></tr>
<tr><td><b>623 / 624 / 626 / 628 / 629</b></td><td>Profesionales, transportes, servicios bancarios, suministros, otros servicios</td></tr>
<tr><td><b>705</b> Prestaciones de servicios</td><td>Ingresos por servicios prestados</td></tr>
</table>`,
    },
    {
      h: 'Cómo elegir la cuenta: tres preguntas',
      html: `<ol>
<li><b>¿Qué es?</b> Una compra, un servicio, una venta, un cobro, un pago, un impuesto.</li>
<li><b>¿Es un bien o un servicio?</b> Un material se anota en el 60x y se debe al proveedor (400); un servicio se anota en el 62x y se debe al acreedor (410).</li>
<li><b>¿Hay IVA?</b> Si compras, 472; si vendes, 477.</li>
</ol>
<p>Si no estás segura, busca el nombre en el cuadro de cuentas del PGC (hay un enlace en las fuentes) y lee su definición: dice qué recoge y cuándo se carga o se abona.</p>`,
    },
  ],
  practicas: [
    {
      id: 'p1',
      tipo: 'marcar',
      titulo: 'Qué grupo es cada cuenta',
      enunciado: 'En la tabla, pulsa las filas cuyo ejemplo del caso corresponde a un GASTO o a un INGRESO (grupos 6 y 7) y comprueba.',
      docs: ['T-GRUPOS'],
      correctas: ['row-5', 'row-6'],
      why: 'Los grupos <b>6 (Compras y gastos)</b> y <b>7 (Ventas e ingresos)</b> recogen los gastos y los ingresos. Los demás ejemplos son cuentas de balance.',
    },
  ],
  example: {
    html: `<p>Te llega una factura de <b>Asesoría Casals</b> por el asesoramiento mensual. Con las tres preguntas: es un <b>servicio</b> de un profesional (62x → 623), se debe a un <b>acreedor</b> (410) y lleva <b>IVA soportado</b> (472). En el siguiente módulo verás cómo se reparte entre Debe y Haber.</p>`,
  },
  quiz: [
    {
      q: '¿Qué indica el primer dígito del número de una cuenta?',
      options: ['El año de creación', 'El grupo del plan al que pertenece', 'El importe', 'El tipo de IVA'],
      answer: 1,
      why: 'El cuadro de cuentas se organiza en nueve grupos y el primer dígito indica a cuál pertenece.',
    },
    {
      q: 'Una cuenta que empieza por 6 o por 7 recoge…',
      options: ['Deudas a largo plazo', 'Gastos e ingresos', 'Existencias', 'Dinero en el banco'],
      answer: 1,
      why: 'El grupo 6 es de compras y gastos, y el 7 de ventas e ingresos.',
    },
    {
      q: 'Recibes la factura de una empresa de transporte. ¿Qué cuenta de acreedor usas, y por qué?',
      options: ['400, porque es una compra', '410, porque es un servicio', '430, porque es una factura', '572, porque pagas'],
      answer: 1,
      why: 'Las deudas con quien presta servicios se anotan en la 410. La 400 es para proveedores de mercancías y bienes.',
    },
    {
      q: '¿Dónde se pueden consultar los nombres y definiciones oficiales de las cuentas?',
      options: ['Solo en la factura', 'En el cuadro de cuentas y las definiciones del PGC, publicado en el BOE', 'En el extracto del banco', 'En la web del proveedor'],
      answer: 1,
      why: 'El cuarto y quinto apartado del PGC contienen el cuadro de cuentas y las definiciones y relaciones contables.',
    },
  ],
  sources: [
    { label: 'BOE · Plan General de Contabilidad (Real Decreto 1514/2007): cuadro de cuentas y definiciones', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-19884', checked: '2026-12-09' },
  ],
};
