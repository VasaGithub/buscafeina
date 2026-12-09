export default {
  id: 'm15',
  title: 'Debe y Haber: la regla de las cuentas',
  minutes: 30,
  lead: 'Saber si una cuenta se carga o se abona es lo que más cuesta al empezar. Aquí lo convertimos en una regla clara, con ejemplos del caso, para que puedas deducirlo en vez de memorizarlo.',
  sections: [
    {
      h: 'Debe y Haber no son «bueno» y «malo»',
      html: `<p><b>Debe</b> y <b>Haber</b> son simplemente los dos lados de una cuenta, como la columna izquierda y la derecha. En el PGC se dice <b>«cargar»</b> una cuenta cuando se anota en el Debe y <b>«abonar»</b> cuando se anota en el Haber.</p>
<p>Ni uno significa «entra dinero» ni el otro «sale dinero»: depende de la cuenta. Por eso conviene aprender cómo se mueve cada tipo.</p>`,
    },
    {
      h: 'La regla: cada tipo de cuenta sube por un lado',
      html: `<table class="tabla">
<tr><th>Tipo de cuenta</th><th>Ejemplos</th><th>Aumenta en…</th><th>Disminuye en…</th></tr>
<tr><td><b>Lo que la empresa tiene o le deben</b></td><td>572 Bancos, 430 Clientes, 472 IVA soportado</td><td>Debe</td><td>Haber</td></tr>
<tr><td><b>Lo que la empresa debe</b></td><td>400 Proveedores, 410 Acreedores, 477 IVA repercutido, 4750 Hacienda acreedora, 100 Capital</td><td>Haber</td><td>Debe</td></tr>
<tr><td><b>Gastos</b></td><td>601, 623, 624, 626, 628, 629</td><td>Debe</td><td>(al cerrar el ejercicio)</td></tr>
<tr><td><b>Ingresos</b></td><td>705 Prestaciones de servicios</td><td>Haber</td><td>(al cerrar el ejercicio)</td></tr>
</table>
<p>Es lo que dicen las definiciones del PGC. Por ejemplo, la 430 «se cargará por las ventas realizadas», la 400 «se abonará por la recepción de remesas de los proveedores» y la 572 «se cargará a la entrada de los medios líquidos y se abonará a su salida».</p>`,
    },
    {
      h: 'Todos los movimientos del caso, en una tabla',
      html: `<div class="docslot" data-doc="T-NATURALEZA"></div>
<p>Si te lo sabes, no hace falta recordar cada asiento: lo deduces. Una compra de servicios con IVA, por ejemplo: aumenta un <b>gasto</b> (Debe), aumenta el <b>IVA soportado</b> (Debe) y aumenta lo que <b>debes</b> al acreedor (Haber). Debe 363 = Haber 363.</p>`,
    },
    {
      h: 'Cómo comprobar que lo has hecho bien',
      html: `<ol>
<li><b>Cuadra el asiento</b>: el Debe suma lo mismo que el Haber.</li>
<li><b>Mira los saldos</b>: ¿tiene sentido el saldo? Bancos con saldo acreedor (negativo) o Clientes con saldo acreedor son una pista de error.</li>
<li><b>Comprueba el sentido común</b>: una compra aumenta gasto y deuda; un cobro reduce lo que te deben y aumenta el banco.</li>
</ol>`,
    },
  ],
  practicas: [
    {
      id: 'p1',
      tipo: 'marcar',
      titulo: 'Qué cuentas se cargan al comprar un servicio',
      enunciado: 'Recibes la factura del asesor: 300 € más 63 € de IVA. En la tabla, pulsa las dos filas de cuentas que se CARGAN (van al Debe) y comprueba.',
      docs: ['T-CUENTAS-R4'],
      correctas: ['row-0', 'row-1'],
      why: 'El gasto (623) y el IVA soportado (472) van al <b>Debe</b>; lo que se debe al acreedor (410) va al <b>Haber</b> por el total, 363 €.',
    },
    {
      id: 'p2',
      tipo: 'numero',
      titulo: 'Un cobro del banco',
      enunciado: 'El cliente Carrocerías Modelo paga la factura de 4.840 €. ¿Qué importe va al Debe de la cuenta 572 Bancos, en euros?',
      docs: ['E1'],
      answer: 4840,
      why: 'Entra dinero en el banco: <b>572 al Debe por 4.840 €</b> y 430 Clientes al Haber por el mismo importe, porque el cliente ya no nos debe nada.',
    },
  ],
  example: {
    html: `<p>Una forma útil de repasar: cuando dudes, pregúntate <b>«¿qué ha aumentado?»</b> y colócalo en su lado. Pago de la comisión del banco: aumenta el gasto 626 (Debe) y disminuye el banco 572 (Haber). Cobro de un cliente: aumenta el banco (Debe) y disminuye lo que te debe el cliente (Haber).</p>`,
  },
  quiz: [
    {
      q: 'La cuenta 430 Clientes, ¿en qué lado aumenta?',
      options: ['Haber', 'Debe', 'En los dos', 'En ninguno'],
      answer: 1,
      why: 'Se carga por las ventas realizadas (aumenta lo que los clientes nos deben) y se abona cuando cobran.',
    },
    {
      q: 'Recibes una factura de materiales de 1.210 € (1.000 € más 210 € de IVA). ¿Qué va al Haber?',
      options: ['601 por 1.000 €', '472 por 210 €', '400 por 1.210 €', '572 por 1.210 €'],
      answer: 2,
      why: 'Aumenta lo que debes al proveedor, y las deudas aumentan en el Haber, por el total.',
    },
    {
      q: 'Pagas esa factura por transferencia. ¿Qué asiento es?',
      options: ['Debe 400, Haber 572', 'Debe 572, Haber 400', 'Debe 601, Haber 572', 'Debe 472, Haber 400'],
      answer: 0,
      why: 'Disminuye la deuda con el proveedor (Debe en 400) y sale dinero del banco (Haber en 572).',
    },
    {
      q: 'Una cuenta de ingresos, como la 705, ¿cuándo se abona?',
      options: ['Al pagar una factura', 'Al prestar un servicio o realizar una venta', 'Al conciliar el banco', 'Nunca'],
      answer: 1,
      why: 'Los ingresos se anotan en el Haber cuando se presta el servicio o se hace la venta.',
    },
  ],
  sources: [
    { label: 'BOE · Plan General de Contabilidad (Real Decreto 1514/2007): definiciones y relaciones contables', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-19884', checked: '2026-12-09' },
  ],
};
