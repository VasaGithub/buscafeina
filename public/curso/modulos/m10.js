export default {
  id: 'm10',
  title: 'El libro diario: cómo se entra un asiento',
  minutes: 35,
  lead: 'El libro diario es donde se anota, por orden de fechas, cada hecho económico de la empresa. Aprenderás a «entrar» una factura recibida, una emitida, un cobro y una comisión, y a comprobar que cada asiento cuadra.',
  sections: [
    {
      h: 'Qué es un asiento',
      html: `<p>Un <b>asiento</b> es una anotación en el libro diario con tres cosas: la <b>fecha</b>, las <b>cuentas</b> que se mueven y los <b>importes</b>. Cada línea va al <b>Debe</b> o al <b>Haber</b>, y la regla de oro es que <b>la suma del Debe es igual a la suma del Haber</b>. Si no cuadra, el asiento está mal.</p>
<p>Las cuentas son las del Plan General Contable (PGC). Por ejemplo: <b>601</b> Compras de materias primas, <b>472</b> H.P. IVA soportado, <b>400</b> Proveedores, <b>430</b> Clientes, <b>477</b> H.P. IVA repercutido, <b>572</b> Bancos y <b>626</b> Servicios bancarios.</p>`,
    },
    {
      h: 'Cómo se entra una factura recibida (compra o gasto)',
      html: `<ol>
<li><b>Lee la factura</b>: fecha, proveedor, base, IVA y total.</li>
<li><b>Gasto o compra al Debe</b>: la base imponible, en la cuenta que corresponda (601 materias primas, 628 suministros, 623 profesionales…).</li>
<li><b>IVA soportado al Debe</b>: la cuota, en la 472.</li>
<li><b>Total al Haber</b>: lo que se debe al proveedor, en la 400 Proveedores (o en la 410 Acreedores por prestaciones de servicios, si es un servicio).</li>
<li><b>Comprueba</b>: Debe = Haber.</li>
</ol>
<p>Ejemplo con la factura 2026/0412 (1.000 € más 210 € de IVA):</p>
<div class="docslot" data-doc="T-DIARIO-R1"></div>`,
    },
    {
      h: 'Cómo se entra una factura emitida y su cobro',
      html: `<p>En una venta ocurre lo contrario: el cliente nos debe el total (Debe en la 430 Clientes), y se anotan al Haber la venta o el servicio (705 Prestaciones de servicios) y el IVA repercutido (477). Después, al cobrar, se anota el banco al Debe y se cancela al cliente en el Haber.</p>
<div class="docslot" data-doc="T-DIARIO-E2"></div>
<p>Ese es el asiento de la factura 2026-032 (2.500 € más 525 € de IVA). Cuando el cliente paga, el asiento es: 572 Bancos al Debe y 430 Clientes al Haber por el mismo importe.</p>`,
    },
    {
      h: 'Un trozo de libro diario',
      html: `<p>Así se ve un extracto del libro diario del trimestre, con cuatro asientos numerados:</p>
<div class="docslot" data-doc="T-DIARIO-LIBRO"></div>
<p>Fíjate en que cada asiento cuadra por sí mismo, y en que el total del Debe coincide con el del Haber.</p>`,
    },
    {
      h: 'Errores típicos al entrar asientos',
      html: `<ul>
<li><b>IVA en la cuenta equivocada.</b> El IVA de una compra va a la 472 (soportado); el de una venta, a la 477 (repercutido). Si los cambias, el asiento seguirá cuadrando pero la liquidación del IVA saldrá mal.</li>
<li><b>Asiento descuadrado:</b> falta o sobra una línea.</li>
<li><b>Fecha equivocada</b>: el asiento va al periodo que no corresponde.</li>
<li><b>Factura duplicada</b>: la anotas dos veces.</li>
<li><b>Gasto en cuenta que no es</b>: por ejemplo, una comisión del banco en suministros (debe ir a 626).</li>
</ul>
<p>Cuadrar no basta: hay que mirar también que cada cuenta sea la correcta.</p>`,
    },
  ],
  practicas: [
    {
      id: 'p1',
      tipo: 'marcar',
      titulo: 'Un asiento que cuadra, pero está mal',
      enunciado: 'Este es el asiento de la factura E-88213 (suministro eléctrico, 600 € más 126 € de IVA). El Debe y el Haber suman lo mismo, pero hay una línea mal. Pulsa la línea incorrecta y comprueba.',
      docs: ['R2', 'T-DIARIO-R2-ERR'],
      correctas: ['row-1'],
      why: 'El IVA de una compra es <b>soportado</b>: va al Debe de la cuenta <b>472</b>, no de la 477 (que es el IVA repercutido de las ventas). El asiento cuadraba, pero la liquidación del IVA habría salido mal.',
    },
    {
      id: 'p2',
      tipo: 'numero',
      titulo: 'El Debe de la cuenta de clientes',
      enunciado: 'Se emite la factura 2026-033 a Instalaciones Soler (1.500 € más IVA al 21 %). ¿Cuánto va al Debe de la cuenta 430 Clientes, en euros?',
      docs: ['E3'],
      answer: 1815,
      why: 'El cliente debe el <b>total</b>: 1.500,00 + 315,00 de IVA = <b>1.815,00 €</b>. Al Haber irían 1.500 € en la 705 y 315 € en la 477.',
    },
  ],
  example: {
    html: `<p>La comisión de mantenimiento que cobra el banco (18 €) no tiene factura de proveedor: se contabiliza directamente desde el extracto bancario. Se anota el gasto al Debe (626 Servicios bancarios y similares) y se reduce el banco al Haber (572). En este ejemplo no se calcula IVA.</p>
<div class="docslot" data-doc="T-DIARIO-COM"></div>`,
  },
  quiz: [
    {
      q: 'En un asiento, ¿qué debe cumplirse siempre?',
      options: ['Que el Debe sea mayor que el Haber', 'Que la suma del Debe sea igual a la suma del Haber', 'Que lleve siempre tres líneas', 'Que incluya IVA'],
      answer: 1,
      why: 'Es la regla básica de la partida doble: todo asiento cuadra, es decir, el Debe suma lo mismo que el Haber.',
    },
    {
      q: 'En una factura recibida de materiales (1.000 € más 21 % de IVA), ¿qué se anota al Haber?',
      options: ['1.000 € en la 601', '210 € en la 472', '1.210 € en la 400 Proveedores', '210 € en la 477'],
      answer: 2,
      why: 'Al Haber va lo que se debe al proveedor: el total, 1.210 €. La base va al Debe en la 601 y el IVA, al Debe en la 472.',
    },
    {
      q: 'Cobras una factura de un cliente por transferencia. ¿Cuál es el asiento?',
      options: ['Debe 572 Bancos, Haber 430 Clientes', 'Debe 430 Clientes, Haber 572 Bancos', 'Debe 477, Haber 572', 'Debe 601, Haber 430'],
      answer: 0,
      why: 'Entra dinero en el banco (Debe 572) y desaparece la deuda del cliente (Haber 430).',
    },
    {
      q: 'La comisión de mantenimiento del banco, ¿en qué cuenta de gasto se anota?',
      options: ['628 Suministros', '626 Servicios bancarios y similares', '623 Servicios de profesionales independientes', '624 Transportes'],
      answer: 1,
      why: 'La 626 recoge los servicios bancarios y similares, como las comisiones.',
    },
  ],
  sources: [
    { label: 'BOE · Plan General de Contabilidad (Real Decreto 1514/2007): cuadro de cuentas y definiciones', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-19884', checked: '2026-12-09' },
  ],
};
