// Empresa 2: Ferretería Casanovas, S.L. (comercio minorista). Junio de 2026, cierre del segundo trimestre.
// Problemas: ventas con ticket en efectivo, devolución a un proveedor, factura duplicada, cobros con tarjeta (TPV),
// descuento por pronto pago, compra de un ordenador (inmovilizado), arqueo de caja y un IVA que sale a COMPENSAR.
// Todo es FICTICIO: nombres, NIF, bancos e importes. Los nombres de las cuentas son los del PGC (Real Decreto 1514/2007).
import { movDoc } from '../practicum-data.js';

const YO = { nombre: 'Ferretería Casanovas, S.L.', nif: 'B-00000020', dom: 'C/ Nou, 18 · Vilafranca del Penedès (Barcelona) · ficticio' };
const ROIG = { nombre: 'Distribuciones Roig, S.A.', nif: 'A-00000030', dom: 'Polígono Industrial Sud, nave 12 · Martorell' };
const GARRIGUES = { nombre: 'Informática Garrigues, S.L.', nif: 'B-00000031', dom: 'C/ Industria, 40 · Vilafranca del Penedès' };
const fac = (o) => ({ tipo: 'factura', data: { tipo: 'FACTURA', iva: 21, ...o } });

const MR1 = { emisor: ROIG, receptor: YO, numero: '2026/0881', fecha: '02/06/2026', lineas: [{ desc: 'Herramienta manual surtida', cant: 100, precio: 12 }, { desc: 'Tornillería y fijaciones', cant: 1, precio: 800 }] };

const DOCS = {
  MR1: fac(MR1),
  MR1B: fac({ ...MR1, fecha: '09/06/2026', tipo: 'FACTURA (copia recibida el 09/06)' }),
  MRECT: fac({ tipo: 'FACTURA RECTIFICATIVA', emisor: ROIG, receptor: YO, numero: '2026/R-014', fecha: '08/06/2026', rectifica: { numero: '2026/0881', fecha: '02/06/2026', motivo: 'devolución de mercancía defectuosa' }, lineas: [{ desc: 'Devolución: 50 martillos defectuosos', cant: 50, precio: -10 }] }),
  MABONO: fac({ tipo: 'FACTURA RECTIFICATIVA', emisor: ROIG, receptor: YO, numero: '2026/R-019', fecha: '20/06/2026', rectifica: { numero: '2026/0795', fecha: '20/05/2026', motivo: 'descuento del 2 % por pago anticipado' }, lineas: [{ desc: 'Descuento por pronto pago (2 % sobre 6.000 €)', cant: 1, precio: -120 }] }),
  MEQ: fac({ emisor: GARRIGUES, receptor: YO, numero: 'G-3320', fecha: '22/06/2026', lineas: [{ desc: 'Ordenador portátil para la gestión de la tienda', cant: 1, precio: 1000 }] }),
  MCAJA: { tipo: 'tabla', data: { titulo: 'Cierre de caja · 05/06/2026', sub: 'Tickets (facturas simplificadas) del día, cobrados en efectivo. IVA del 21 % incluido en el precio.', cols: ['Concepto', 'Importe'], filas: [['Tickets del día (38 tickets)', 605]] } },
  MTPV: { tipo: 'tabla', data: { titulo: 'Liquidación del TPV · ventas con tarjeta del 15/06', sub: 'Terminal de cobro con tarjeta. Las ventas llevan el IVA del 21 % incluido.', cols: ['Concepto', 'Importe'], filas: [['Ventas con tarjeta del día', 1210], ['Comisión del banco', -12.5], ['Abono neto en cuenta', 1197.5]] } },
  MARQ: { tipo: 'tabla', data: { titulo: 'Recuento de caja a 30/06/2026', sub: 'Hecho por Carme al cierre de la tienda', cols: ['Concepto', 'Importe'], filas: [['Billetes', 640], ['Monedas', 109.5]] } },
};

const APERTURA = {
  debe: { 570: 850, 572: 9200, 600: 6000, 472: 1260 },
  haber: { 100: 4000, 400: 7260, 700: 5000, 477: 1050 },
};

const TAREAS = [
  // ---- documentos ----
  { id: 'd1', fase: 'documentos', tipo: 'asiento', fecha: '02/06', titulo: 'Compra de mercancía a Distribuciones Roig',
    resumen: 'Llega la factura de la mercancía que revendemos en la tienda. Todavía no se ha pagado.',
    docs: ['MR1'], ayudas: ['doc-recibida', 'iva-soportado', 'bien-servicio'],
    lineas: [{ c: ['600'], d: 2000, label: 'la compra de la mercancía' }, { c: ['472'], d: 420, label: 'el IVA soportado' }, { c: ['400'], h: 2420, label: 'la deuda con el proveedor' }],
    pistas: ['Es mercancía que se compra para revender: tiene su propia cuenta de compras en el grupo 6.', 'La factura lleva 420 € de IVA, que la tienda podrá deducir.', 'Se debe el total (2.420 €) a un proveedor de bienes, no de servicios.'],
    why: 'Compra de mercaderías (600) y IVA soportado (472) al Debe; la deuda total con el proveedor (400) al Haber: 2.420 €.' },
  { id: 'd2', fase: 'documentos', tipo: 'asiento', fecha: '05/06', titulo: 'Ventas del día con ticket, cobradas en efectivo',
    resumen: 'Carme te pasa el cierre de caja del día: todo se ha cobrado en efectivo y los precios llevan el IVA incluido. Separa la base y el IVA.',
    docs: ['MCAJA'], ayudas: ['ticket', 'caja', 'iva-repercutido'],
    lineas: [{ c: ['570'], d: 605, label: 'el efectivo que entra en caja' }, { c: ['700'], h: 500, label: 'las ventas (sin IVA)' }, { c: ['477'], h: 105, label: 'el IVA repercutido' }],
    pistas: ['El dinero en efectivo va a la cuenta de caja, no al banco.', 'El total de 605 € incluye el IVA: la base es 605 ÷ 1,21.', 'Debe 570 por 605 €; Haber: las ventas por la base y el IVA repercutido por la diferencia.'],
    why: 'Entran 605 € en caja (570 al Debe). Base = 605 ÷ 1,21 = 500 € (ventas, 700) y IVA = 105 € (477), los dos al Haber.' },
  { id: 'd3', fase: 'documentos', tipo: 'asiento', fecha: '08/06', titulo: 'Devolución de mercancía defectuosa al proveedor',
    resumen: 'Parte de la mercancía de Roig llegó defectuosa. Oriol la ha devuelto y el proveedor ha mandado una factura rectificativa. Contabilízala.',
    docs: ['MRECT'], ayudas: ['devolucion', 'iva-soportado'],
    lineas: [{ c: ['400'], d: 605, label: 'la deuda con el proveedor que disminuye' }, { c: ['608', '600'], h: 500, label: 'la compra que se anula' }, { c: ['472'], h: 105, label: 'el IVA soportado que se anula' }],
    pistas: ['Al devolver mercancía debes menos al proveedor: la deuda se carga.', 'La compra se anula: puedes usar la cuenta de devoluciones de compras (608) o abonar directamente en compras (600).', 'El IVA soportado de esa parte también se anula: 105 € al Haber.'],
    why: 'La deuda baja 605 € (400 al Debe), se anula la compra (608 al Haber; 600 también es válida) y se anula el IVA soportado (472 al Haber).' },
  { id: 'd4', fase: 'documentos', tipo: 'decision', fecha: '', titulo: 'Roig te manda la misma factura dos veces',
    resumen: 'Oriol te reenvía otra vez la factura 2026/0881 de Distribuciones Roig. Es idéntica a la que ya contabilizaste. ¿Qué haces?',
    docs: ['MR1', 'MR1B'], ayudas: ['duplicada', 'decision'],
    opciones: ['Contabilizar también la segunda: así no se pierde ninguna', 'Mantener contabilizada solo una y avisar al proveedor para que anule la duplicada', 'Contabilizar la segunda y borrar la primera sin avisar a nadie', 'Pagar las dos y reclamar el exceso más adelante'],
    correcta: 1,
    pistas: ['Compara las dos facturas: ¿qué diferencia hay entre ellas?', 'Si anotas las dos, la deuda y el IVA salen duplicados.', 'Una sola debe quedar anotada; la otra se aclara con el proveedor.'],
    why: 'Es la misma operación enviada dos veces: se contabiliza <b>una sola vez</b> y se avisa a Roig para que anule la duplicada. Si se anotaran las dos, la deuda y el IVA soportado saldrían duplicados. En esta práctica no hay asiento para esta tarea.' },
  // ---- banco ----
  { id: 'b1', fase: 'banco', tipo: 'asiento', fecha: '14/06', titulo: 'Ingreso del efectivo de la caja en el banco',
    resumen: 'Laia lleva 700 € de la caja al banco. Contabiliza el movimiento.',
    docs: [movDoc('14/06', 'INGRESO EFECTIVO EN VENTANILLA', 700)], ayudas: ['doc-extracto', 'caja'],
    lineas: [{ c: ['572'], d: 700, label: 'el dinero que entra en el banco' }, { c: ['570'], h: 700, label: 'el dinero que sale de la caja' }],
    pistas: ['No es una venta: es el mismo dinero que cambia de sitio.', 'Aumenta el banco y disminuye la caja.', 'Debe 572, Haber 570, por 700 €.'],
    why: 'No hay ingreso ni gasto: el dinero pasa de la caja al banco. 572 al Debe y 570 al Haber, 700 €.' },
  { id: 'b2', fase: 'banco', tipo: 'asiento', fecha: '16/06', titulo: 'Ventas con tarjeta: abono del TPV',
    resumen: 'El banco ingresa lo cobrado con tarjeta el día 15, restando su comisión. Contabiliza la venta completa (con IVA) y la comisión.',
    docs: ['MTPV', movDoc('16/06', 'ABONO TPV VENTAS 15/06 (NETO DE COMISION)', 1197.5)], ayudas: ['tpv', 'ticket', 'comision'],
    lineas: [{ c: ['572'], d: 1197.5, label: 'el dinero que entra en el banco' }, { c: ['626'], d: 12.5, label: 'la comisión del banco' }, { c: ['700'], h: 1000, label: 'las ventas (sin IVA)' }, { c: ['477'], h: 210, label: 'el IVA repercutido' }],
    pistas: ['La venta es de 1.210 € con IVA incluido; el banco solo ingresa 1.197,50 €.', 'La diferencia, 12,50 €, es un gasto bancario.', 'Debe: banco por lo ingresado y la comisión. Haber: ventas por 1.000 € e IVA por 210 €.'],
    why: 'Se anota la venta completa: 1.000 € de ventas (700) y 210 € de IVA (477) al Haber. El banco recibe 1.197,50 € (572 al Debe) y la comisión de 12,50 € es gasto (626 al Debe).' },
  { id: 'b3', fase: 'banco', tipo: 'asiento', fecha: '20/06', titulo: 'Pago a Roig con descuento por pronto pago',
    resumen: 'Oriol paga a Roig la factura 2026/0795 de mayo (7.260 €) y consigue un 2 % de descuento por pagar antes. El banco carga 7.114,80 €.',
    docs: ['MABONO', movDoc('20/06', 'TRANSF. DISTRIBUCIONES ROIG · FRA 2026/0795', -7114.8)], ayudas: ['descuento', 'pago', 'doc-extracto'],
    lineas: [{ c: ['400'], d: 7260, label: 'la deuda con el proveedor que se cancela' }, { c: ['572'], h: 7114.8, label: 'el dinero que sale del banco' }, { c: ['606'], h: 120, label: 'el descuento por pronto pago' }, { c: ['472'], h: 25.2, label: 'el IVA soportado que baja' }],
    pistas: ['Se cancela toda la deuda de la factura, aunque se pague menos.', 'La diferencia entre 7.260 y 7.114,80 es el descuento (120 €) más su IVA (25,20 €).', 'Debe 400 por 7.260 €. Haber: banco, descuento y reducción del IVA soportado.'],
    why: 'Se cancela la deuda entera (400 al Debe, 7.260 €). Salen 7.114,80 € del banco (572), el descuento de 120 € se anota en 606 y el IVA soportado baja 25,20 € (472), todo al Haber.' },
  { id: 'b4', fase: 'banco', tipo: 'asiento', fecha: '22/06', titulo: 'Compra de un ordenador para la tienda',
    resumen: 'Laia compra un ordenador portátil y lo paga por transferencia. Se usará varios años.',
    docs: ['MEQ', movDoc('22/06', 'TRANSF. INFORMATICA GARRIGUES · FRA G-3320', -1210)], ayudas: ['inmovilizado', 'iva-soportado', 'doc-extracto'],
    lineas: [{ c: ['217'], d: 1000, label: 'el ordenador (inmovilizado)' }, { c: ['472'], d: 210, label: 'el IVA soportado' }, { c: ['572'], h: 1210, label: 'el dinero que sale del banco' }],
    pistas: ['No es un gasto del mes: es algo que se usará varios años.', 'Un ordenador tiene su propia cuenta en el grupo 2.', 'Debe: el equipo por la base y el IVA soportado. Haber: banco por el total.'],
    why: 'Un bien que dura varios años es inmovilizado: 217 «Equipos para procesos de información» (1.000 €) y IVA soportado (472, 210 €) al Debe; el banco (572) al Haber por 1.210 €.' },
  // ---- cierre ----
  { id: 'c1', fase: 'cierre', tipo: 'numero', fecha: '', titulo: 'Arqueo de caja',
    resumen: 'Carme ha contado la caja a 30/06 (billetes 640 € y monedas 109,50 €). Compáralo con el saldo de la cuenta 570 en el mayor. ¿Cuánto falta? (saldo del mayor menos lo contado)',
    docs: ['MARQ'], ayudas: ['arqueo', 'caja', 'libros'],
    calc: { tipo: 'dif', cuenta: '570', con: 749.5 },
    pistas: ['Suma billetes y monedas para saber lo contado.', 'El saldo de la 570 está en la pestaña «Mayor» o «Balance».', 'Resta lo contado al saldo del mayor.'],
    why: 'El mayor dice 755,00 € (850 + 605 − 700) y se han contado 749,50 €: faltan <b>5,50 €</b>. Antes de regularizarlo hay que investigar de dónde viene la diferencia.' },
  { id: 'c2', fase: 'cierre', tipo: 'numero', fecha: '', titulo: '¿Cuánto debemos aún a Roig?',
    resumen: 'Mira la cuenta 400 Proveedores en el mayor. ¿Cuántos euros quedan pendientes de pagar?',
    docs: [], ayudas: ['libros', 'devolucion'],
    calc: { tipo: 'acreedor', cuenta: '400' },
    pistas: ['Mira la cuenta 400 en la pestaña «Mayor».', 'Queda la compra del día 2 menos lo devuelto.', 'La factura de mayo ya está pagada.'],
    why: 'Queda la compra del día 2 (2.420 €) menos la devolución (605 €): <b>1.815 €</b>.' },
  { id: 'c3', fase: 'cierre', tipo: 'asiento', fecha: '30/06', titulo: 'Liquidación del IVA del trimestre',
    resumen: 'Cierra el trimestre. Mira primero en el mayor si es mayor el IVA repercutido (477) o el soportado (472) y contabiliza la liquidación.',
    docs: [], ayudas: ['iva-resultado', 'compensar', 'liquidacion', 'libros'],
    lineas: [{ c: ['477'], d: 1365, label: 'cancelar el IVA repercutido' }, { c: ['4700'], d: 394.8, label: 'lo que Hacienda nos debe (a compensar)' }, { c: ['472'], h: 1759.8, label: 'cancelar el IVA soportado' }],
    pistas: ['Cada cuenta de IVA se cancela por su saldo: la 477 se carga y la 472 se abona.', 'Esta vez el IVA soportado es mayor que el repercutido: no hay nada que ingresar.', 'La diferencia (394,80 €) es un derecho frente a Hacienda: cuenta 4700 al Debe.'],
    why: 'Soportado 1.759,80 € > repercutido 1.365 €. Se cancelan 477 (Debe) y 472 (Haber) y la diferencia, <b>394,80 €</b>, queda a favor de la empresa en la 4700 (Debe): sale a compensar.' },
  { id: 'c4', fase: 'cierre', tipo: 'numero', fecha: '', titulo: 'Balance de comprobación: ¿cuánto suman los Debe?',
    resumen: 'Con todo contabilizado, mira la pestaña «Balance». ¿Cuánto suman todos los importes de la columna «Suma Debe»?',
    docs: [], ayudas: ['balance', 'libros'],
    calc: { tipo: 'totalDebe' },
    pistas: ['La pestaña «Balance» tiene una fila de totales.', 'Busca el total de «Suma Debe».', 'Debe y Haber tienen que dar lo mismo.'],
    why: 'El total de «Suma Debe» es igual al de «Suma Haber»: prueba de que toda la contabilidad del mes cuadra.' },
];

const GENTE = {
  laia: { nombre: 'Laia Casanovas', rol: 'Gerencia', color: '#1d6f6a' },
  oriol: { nombre: 'Oriol Prats', rol: 'Almacén y compras', color: '#8a4b0f' },
  carme: { nombre: 'Carme Bosch', rol: 'Tienda y caja', color: '#5b3f9a' },
  banco: { nombre: 'Banco Litoral', rol: 'Aviso automático', color: '#1f4e79', mail: 'avisos@banco-litoral.test' },
  gestoria: { nombre: 'Gestoría Alsina', rol: 'Asesoría externa', color: '#9b2c2c', mail: 'trimestres@gestoria-alsina.test' },
  feria: { nombre: 'Feria del Bricolaje', rol: 'Publicidad', color: '#555', mail: 'entradas@feria-bricolaje.test' },
};

const CORREOS = [
  { id: 'i1', de: 'laia', fecha: '01/06', hora: '08:30', asunto: 'Bienvenida: así llevamos la contabilidad en la tienda', info: true,
    cuerpo: `<p>¡Hola y bienvenida!</p><p>Somos una ferretería de barrio con tienda y almacén: vendemos sobre todo a particulares y a pequeñas empresas. Cada día entra dinero en efectivo y por tarjeta, y compramos mercancía a varios proveedores.</p><p>Lo que nos llega (facturas, avisos del banco, dudas del equipo) te lo reenvían a este correo. Tú lo contabilizas en el programa (pestañas Diario, Mayor y Balance) y nos contestas.</p><ul><li>Sin documento no se contabiliza nada.</li><li>Cada asiento lleva la fecha del documento y un concepto claro.</li><li>Los asientos tienen que cuadrar.</li></ul><p>En el Manual tienes las cuentas y, con el botón <b>?</b>, las explicaciones. A cerrar el trimestre entre todos.</p><p>Laia</p>` },
  { id: 'd1', tarea: 'd1', de: 'oriol', fecha: '02/06', hora: '09:20', asunto: 'Factura de Distribuciones Roig: herramienta y tornillería', cuerpo: `<p>Hola:</p><p>Ha llegado la mercancía de Roig y te adjunto su factura. Aún no la hemos pagado. Tiene herramienta manual y tornillería; todo es para vender en la tienda.</p><p>Contabilízala, por favor.</p><p>Oriol</p>`, resp: 'Genial, así tengo claro lo que queda por pagar.' },
  { id: 'd2', tarea: 'd2', de: 'carme', fecha: '05/06', hora: '20:05', asunto: 'Cierre de caja del día 5', cuerpo: `<p>Buenas noches. Te paso el cierre de caja de hoy: 38 tickets, todo cobrado en efectivo. Los precios de la tienda ya llevan el IVA, así que el total es con IVA.</p><p>Carme</p>`, resp: 'Perfecto, mañana abro con la caja cuadrada.' },
  { id: 'i2', de: 'feria', fecha: '06/06', hora: '11:10', asunto: 'Entradas gratis para la Feria del Bricolaje', info: true, publicidad: true, cuerpo: `<p>Invitación para profesionales del sector a la próxima feria. <i>Es publicidad: no requiere ninguna acción de contabilidad.</i></p>` },
  { id: 'd3', tarea: 'd3', de: 'oriol', fecha: '08/06', hora: '10:15', asunto: 'Devolución de martillos defectuosos', cuerpo: `<p>De la compra del día 2, 50 martillos venían rotos y los he devuelto a Roig. Me han mandado la factura rectificativa (adjunta).</p><p>Anótala, que si no el IVA no cuadra.</p><p>Oriol</p>`, resp: 'Gracias. La deuda con Roig ya refleja la devolución.' },
  { id: 'd4', tarea: 'd4', de: 'oriol', fecha: '09/06', hora: '12:40', asunto: 'Roig me ha mandado otra vez la factura 2026/0881', cuerpo: `<p>Me acaba de llegar de nuevo la factura de Roig de la compra del día 2. Te adjunto la que ya tenías y la que ha llegado hoy. ¿Qué hacemos?</p><p>Oriol</p>`, resp: 'Les escribo hoy para que la anulen.' },
  { id: 'b1', tarea: 'b1', de: 'laia', fecha: '14/06', hora: '13:00', asunto: 'He llevado 700 € de la caja al banco', cuerpo: `<p>Esta mañana he ingresado 700 € en efectivo en la cuenta del banco para no acumular dinero en la tienda. Te adjunto el justificante.</p><p>Laia</p>`, resp: 'Gracias, queda anotado.' },
  { id: 'b2', tarea: 'b2', de: 'banco', fecha: '16/06', hora: '08:00', asunto: 'Aviso: abono de su terminal de cobro (TPV)', cuerpo: `<p>Hemos abonado en su cuenta las ventas con tarjeta del 15/06, restada nuestra comisión. Adjuntamos la liquidación y el movimiento.</p>`, resp: null },
  { id: 'b3', tarea: 'b3', de: 'oriol', fecha: '20/06', hora: '11:30', asunto: 'Pagada la factura de mayo de Roig con descuento', cuerpo: `<p>He pagado hoy la factura 2026/0795 de mayo y Roig me ha concedido un 2 % de descuento por pronto pago. Han mandado la rectificativa del descuento (adjunta) y el banco ha cargado 7.114,80 €.</p><p>Oriol</p>`, resp: 'Perfecto: ahorramos 145,20 € con el pronto pago.' },
  { id: 'b4', tarea: 'b4', de: 'laia', fecha: '22/06', hora: '17:15', asunto: 'Ordenador nuevo para la tienda', cuerpo: `<p>He comprado un portátil para llevar la gestión y lo he pagado ya por transferencia. Os adjunto la factura y el cargo.</p><p>Laia</p>`, resp: 'Hecho. Ya aparece en los equipos de la empresa.' },
  { id: 'c1', tarea: 'c1', de: 'laia', fecha: '30/06', hora: '19:00', asunto: 'Arqueo de caja de fin de trimestre', cuerpo: `<p>Carme ha contado la caja al cerrar el trimestre: adjunto el recuento. Compáralo con lo que dice la contabilidad y dime cuánto falta (o sobra).</p><p>Laia</p>`, resp: 'Gracias. Mañana revisamos juntas los tickets del mes.' },
  { id: 'c2', tarea: 'c2', de: 'oriol', fecha: '30/06', hora: '19:20', asunto: '¿Cuánto debemos aún a Roig?', cuerpo: `<p>Antes de cerrar quiero planificar el pago a Roig. ¿Cuánto les debemos todavía según la contabilidad?</p><p>Oriol</p>`, resp: 'Perfecto, lo programo para el mes que viene.' },
  { id: 'c3', tarea: 'c3', de: 'gestoria', fecha: '30/06', hora: '20:00', asunto: 'Liquidación del IVA del segundo trimestre', cuerpo: `<p>Buenas noches. Para preparar el modelo 303 del trimestre necesitamos que dejes contabilizada la liquidación del IVA a 30/06.</p><p>Mira primero en el mayor cuál es mayor, el IVA repercutido (477) o el soportado (472), y haz el asiento que cancela las dos cuentas.</p><p>Gestoría Alsina</p>`, resp: 'Recibido. Os enviamos el borrador cuando lo tengamos.' },
  { id: 'c4', tarea: 'c4', de: 'laia', fecha: '30/06', hora: '20:30', asunto: 'Balance de comprobación', cuerpo: `<p>Último paso: con todo contabilizado, mira la pestaña Balance y dime cuánto suma la columna «Suma Debe». Debe y Haber tienen que dar lo mismo.</p><p>Laia</p>`, resp: 'Perfecto, con esto cerramos el trimestre.' },
];

const FINAL = { id: 'f1', de: 'laia', fecha: '01/07', hora: '09:00', asunto: 'Trimestre cerrado: gracias',
  cuerpo: `<p>Hemos cerrado el segundo trimestre con la contabilidad al día. Lo más importante: este trimestre el IVA que hemos pagado en compras es mayor que el que hemos cobrado en ventas, así que <b>no hay nada que ingresar</b>: salen <b>394,80 €</b> a compensar. La gestoría nos dirá qué hacer con ellos en el modelo 303.</p><p>Gracias por el trabajo: cada mes igual, con la caja cuadrada y los asientos al día.</p><p>Laia</p>` };

const ARCHIVADOR = [
  { carpeta: 'Facturas de proveedores', docs: [['MR1', 'Roig · 2026/0881 · compra del 2 de junio'], ['MR1B', 'Roig · 2026/0881 · copia duplicada']] },
  { carpeta: 'Facturas rectificativas', docs: [['MRECT', 'Roig · 2026/R-014 · devolución'], ['MABONO', 'Roig · 2026/R-019 · descuento por pronto pago']] },
  { carpeta: 'Inversiones', docs: [['MEQ', 'Informática Garrigues · G-3320 · ordenador']] },
  { carpeta: 'Caja y TPV', docs: [['MCAJA', 'Cierre de caja del 5 de junio'], ['MTPV', 'Liquidación del TPV del 15 de junio'], ['MARQ', 'Recuento de caja a 30 de junio']] },
];

export default {
  id: 'comercio',
  empresa: { nombre: YO.nombre, nif: YO.nif, sector: 'Comercio minorista (ferretería)', ciudad: 'Vilafranca del Penedès' },
  anio: 2026,
  periodo: 'junio de 2026',
  cierre: 'segundo trimestre',
  resumen: 'Una ferretería con tienda y almacén. Cobra en efectivo y con tarjeta, compra mercancía para revender, devuelve lo defectuoso y compra un ordenador. Este trimestre el IVA no sale a ingresar.',
  problemas: ['Tickets cobrados en efectivo', 'Devolución a un proveedor', 'Factura duplicada', 'Cobros con tarjeta y comisión', 'Descuento por pronto pago', 'Un ordenador (inmovilizado)', 'Arqueo de caja', 'IVA a compensar'],
  dominio: 'ferreteria-casanovas.test',
  gente: GENTE,
  cuentas: ['100', '217', '400', '410', '430', '4700', '4750', '472', '477', '570', '572', '600', '601', '606', '608', '622', '623', '624', '626', '628', '629', '631', '700', '705'],
  aperturaFecha: '31/05',
  apertura: APERTURA,
  tareas: TAREAS,
  correos: CORREOS,
  final: FINAL,
  archivador: ARCHIVADOR,
  docs: DOCS,
  ayuda: {},
  manual: '<p>En una tienda lo que se compra para revender va a <b>600 Compras de mercaderías</b> y lo que se vende a <b>700 Ventas de mercaderías</b>. Los proveedores de mercancía son <b>400</b>. El dinero en efectivo está en la <b>caja (570)</b> y el de la cuenta corriente en <b>bancos (572)</b>.</p><p>Los tickets llevan el IVA incluido: hay que separarlo dividiendo entre 1,21.</p>',
  esperado: { saldos: { 570: 755, 572: 2772.7, 600: 8000, 217: 1000, 608: -500, 606: -120, 626: 12.5, 700: -6500, 400: -1815, 100: -4000, 4700: 394.8, 472: 0, 477: 0 } },
};
