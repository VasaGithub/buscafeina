// Empresa 3: Prat Arquitectura, S.L.P. (servicios profesionales). Marzo de 2026, cierre del primer trimestre.
// Problemas: un anticipo de cliente, una factura final que descuenta el anticipo, un seguro exento de IVA,
// la cuota de un préstamo (capital e intereses), una tasa municipal y la liquidación del IVA.
// Todo es FICTICIO: nombres, NIF, bancos e importes. Los nombres de las cuentas son los del PGC (Real Decreto 1514/2007).
import { movDoc } from '../practicum-data.js';

const YO = { nombre: 'Prat Arquitectura, S.L.P.', nif: 'B-00000040', dom: 'C/ Balmes, 5, 1º · Igualada (Barcelona) · ficticio' };
const VALLS = { nombre: 'Promociones Valls, S.L.', nif: 'B-00000041', dom: 'Avda. del Parc, 22 · Igualada' };
const RIERA = { nombre: 'Construccions Riera, S.A.', nif: 'A-00000042', dom: 'C/ Ponent, 9 · Igualada' };
const NUVOL = { nombre: 'Núvol Comunicación, S.L.', nif: 'B-00000043', dom: 'C/ Mercat, 3 · Igualada' };
const SERVEIS = { nombre: 'Servicios Garraf, S.A.', nif: 'A-00000044', dom: 'Polígono Les Roques, nave 2 · Vilanova' };
const fac = (o) => ({ tipo: 'factura', data: { tipo: 'FACTURA', iva: 21, ...o } });

const DOCS = {
  SA0: fac({ emisor: YO, receptor: RIERA, numero: 'A-2026-003', fecha: '15/02/2026', lineas: [{ desc: 'Proyecto de reforma de nave industrial', cant: 1, precio: 5000 }] }),
  SA1: fac({ tipo: 'FACTURA DE ANTICIPO', emisor: YO, receptor: VALLS, numero: 'A-2026-007', fecha: '04/03/2026', lineas: [{ desc: 'Anticipo del proyecto de vivienda unifamiliar (pago a cuenta)', cant: 1, precio: 2500 }] }),
  SF: fac({ emisor: YO, receptor: VALLS, numero: 'A-2026-011', fecha: '28/03/2026', lineas: [{ desc: 'Proyecto básico y de ejecución de vivienda unifamiliar', cant: 1, precio: 8000 }] }),
  SP: fac({ emisor: NUVOL, receptor: YO, numero: 'NC-208', fecha: '10/03/2026', lineas: [{ desc: 'Campaña de publicidad en redes y folletos', cant: 1, precio: 600 }] }),
  SS0: fac({ emisor: SERVEIS, receptor: YO, numero: 'SG-4410', fecha: '20/02/2026', lineas: [{ desc: 'Suministros de oficina (luz, agua, internet)', cant: 1, precio: 1500 }] }),
  SSEG: { tipo: 'tabla', data: { titulo: 'Recibo de seguro · responsabilidad civil profesional', sub: 'Mutua Garraf (ficticia) · prima anual. Operación de seguro: sin IVA.', cols: ['Concepto', 'Importe'], filas: [['Prima anual de responsabilidad civil', 400]] } },
  STASA: { tipo: 'tabla', data: { titulo: 'Recibo de tasa municipal · recogida de residuos 2026', sub: 'Recaudación municipal de Vallfosca (ficticia)', cols: ['Concepto', 'Importe'], filas: [['Tasa de recogida de residuos del local', 120]] } },
  SPRES: { tipo: 'tabla', data: { titulo: 'Préstamo · detalle de la cuota de marzo', sub: 'Banco Litoral (ficticio). El importe cargado se reparte así:', cols: ['Concepto', 'Importe'], filas: [['Capital amortizado (parte de la deuda que se devuelve)', 340], ['Intereses del mes', 60]] } },
};

const APERTURA = {
  debe: { 572: 18000, 430: 6050, 472: 315, 628: 1500 },
  haber: { 100: 6000, 410: 1815, 705: 5000, 477: 1050, 170: 8000, 520: 4000 },
};

const TAREAS = [
  // ---- documentos ----
  { id: 'd1', fase: 'documentos', tipo: 'decision', fecha: '', titulo: 'Un cliente paga antes de empezar el trabajo',
    resumen: 'Promociones Valls quiere reservar el proyecto de su vivienda y ha dicho que transferirá 3.025 € hoy como anticipo. Todavía no has empezado. ¿Qué haces con ese dinero?',
    docs: [], ayudas: ['anticipo', 'decision'],
    opciones: ['Esperar a terminar el proyecto y facturar entonces todo junto', 'Facturar el anticipo (con su IVA) y anotarlo como anticipo de cliente, no como ingreso', 'Anotarlo como ingreso sin factura, porque ya es dinero nuestro', 'No anotarlo hasta que pase un mes'],
    correcta: 1,
    pistas: ['El dinero ya está en el banco, pero el trabajo no está hecho: todavía no es un ingreso.', 'La Ley del IVA dice cuándo se devenga el IVA en los pagos anticipados.', 'El IVA se devenga al cobrar, por lo cobrado: hay que facturar y anotar el IVA ya.'],
    why: 'Los pagos anticipados se facturan: el IVA se devenga <b>en el momento del cobro</b>, por lo efectivamente cobrado (art. 75.Dos de la Ley del IVA). El dinero se anota como <b>anticipo de clientes</b> (438), no como ingreso, hasta que el trabajo esté hecho. En esta práctica no hay asiento para esta tarea: el cobro se contabiliza en la tarea del banco.' },
  { id: 'd2', fase: 'documentos', tipo: 'asiento', fecha: '10/03', titulo: 'Factura de publicidad de Núvol Comunicación',
    resumen: 'Llega la factura de una campaña de publicidad. Se pagará más adelante.',
    docs: ['SP'], ayudas: ['doc-recibida', 'iva-soportado', 'bien-servicio'],
    lineas: [{ c: ['627'], d: 600, label: 'el gasto de publicidad' }, { c: ['472'], d: 126, label: 'el IVA soportado' }, { c: ['410'], h: 726, label: 'la deuda con la agencia' }],
    pistas: ['La publicidad tiene su propia cuenta en el grupo 6 (subgrupo 62).', 'La factura lleva 126 € de IVA.', 'Es un servicio: la deuda va a acreedores por prestaciones de servicios.'],
    why: 'Gasto de publicidad (627) e IVA soportado (472) al Debe; la deuda total (410) al Haber: 726 €.' },
  { id: 'd3', fase: 'documentos', tipo: 'asiento', fecha: '28/03', titulo: 'Factura final del proyecto, descontando el anticipo',
    resumen: 'El proyecto de Promociones Valls está terminado. Se factura el total (8.000 € + IVA) y el cliente ya pagó 3.025 € de anticipo (factura A-2026-007: 2.500 € + 525 € de IVA). Contabiliza la factura final.',
    docs: ['SF', 'SA1'], ayudas: ['factura-final', 'anticipo', 'doc-emitida'],
    lineas: [{ c: ['438'], d: 2500, label: 'el anticipo que se cancela' }, { c: ['430'], d: 6655, label: 'lo que aún debe el cliente' }, { c: ['705'], h: 8000, label: 'el ingreso por el proyecto' }, { c: ['477'], h: 1155, label: 'el IVA repercutido que falta por anotar' }],
    pistas: ['El ingreso se reconoce por todo el proyecto: 8.000 €.', 'El IVA total es 1.680 €, pero ya anotaste 525 € cuando cobraste el anticipo.', 'El cliente debe 9.680 − 3.025 = 6.655 €; y el anticipo (2.500 €) se cancela cargando la cuenta de anticipos.'],
    why: 'Se cancela el anticipo (438 al Debe, 2.500 €), el cliente debe el resto (430 al Debe, 6.655 €), el ingreso es el proyecto entero (705 al Haber, 8.000 €) y el IVA repercutido que falta, 1.680 − 525 = 1.155 € (477 al Haber). Debe 9.155 = Haber 9.155.' },
  // ---- banco ----
  { id: 'b1', fase: 'banco', tipo: 'asiento', fecha: '02/03', titulo: 'Cobro de Construccions Riera',
    resumen: 'El cliente paga por transferencia la factura A-2026-003 de febrero.',
    docs: [movDoc('02/03', 'TRANSF. CONSTRUCCIONS RIERA · FRA A-2026-003', 6050), 'SA0'], ayudas: ['doc-extracto', 'cobro'],
    lineas: [{ c: ['572'], d: 6050, label: 'el dinero que entra en el banco' }, { c: ['430'], h: 6050, label: 'la deuda del cliente que desaparece' }],
    pistas: ['Es un cobro de una factura ya contabilizada en febrero.', 'Entra dinero y el cliente deja de deber.', 'Debe 572, Haber 430, por 6.050 €.'],
    why: 'Entra dinero (572 al Debe) y el cliente deja de deber (430 al Haber). El ingreso y el IVA ya se anotaron en febrero.' },
  { id: 'b2', fase: 'banco', tipo: 'asiento', fecha: '04/03', titulo: 'Cobro del anticipo de Promociones Valls',
    resumen: 'Entran los 3.025 € del anticipo. Has emitido la factura de anticipo A-2026-007 (2.500 € + 525 € de IVA). Contabiliza el cobro.',
    docs: [movDoc('04/03', 'TRANSF. PROMOCIONES VALLS · ANTICIPO A-2026-007', 3025), 'SA1'], ayudas: ['anticipo', 'doc-extracto', 'iva-repercutido'],
    lineas: [{ c: ['572'], d: 3025, label: 'el dinero que entra en el banco' }, { c: ['438'], h: 2500, label: 'el anticipo del cliente' }, { c: ['477'], h: 525, label: 'el IVA repercutido del anticipo' }],
    pistas: ['El dinero que entra es el total cobrado: 3.025 €.', 'No es un ingreso todavía: se trata como anticipo de clientes (grupo 4).', 'Pero el IVA sí se devenga ya: 525 € a la cuenta de IVA repercutido.'],
    why: 'Entran 3.025 € (572 al Debe). El trabajo no está hecho, así que 2.500 € son anticipo de clientes (438, Haber) y 525 € son IVA repercutido ya devengado (477, Haber).' },
  { id: 'b3', fase: 'banco', tipo: 'asiento', fecha: '12/03', titulo: 'Recibo del seguro de responsabilidad civil',
    resumen: 'El banco cobra la prima anual del seguro de responsabilidad civil profesional: 400 €.',
    docs: ['SSEG', movDoc('12/03', 'RECIBO MUTUA GARRAF · SEGURO RC', -400)], ayudas: ['seguro', 'doc-extracto'],
    lineas: [{ c: ['625'], d: 400, label: 'el gasto del seguro' }, { c: ['572'], h: 400, label: 'el dinero que sale del banco' }],
    pistas: ['Los seguros tienen su propia cuenta de gasto en el grupo 6.', 'Mira bien el recibo: ¿lleva IVA?', 'Sin IVA soportado: solo hay gasto y banco, por 400 €.'],
    why: 'Las operaciones de seguro están exentas de IVA: no hay IVA soportado. Gasto de primas de seguros (625 al Debe) y salida de dinero (572 al Haber), 400 €.' },
  { id: 'b4', fase: 'banco', tipo: 'asiento', fecha: '15/03', titulo: 'Cuota del préstamo bancario',
    resumen: 'El banco carga 400 € de la cuota del préstamo. De ellos, 340 € devuelven capital (la parte de la deuda a corto plazo) y 60 € son intereses.',
    docs: ['SPRES', movDoc('15/03', 'CUOTA PRESTAMO N.º 00000', -400)], ayudas: ['prestamo', 'doc-extracto'],
    lineas: [{ c: ['520'], d: 340, label: 'el capital que se devuelve' }, { c: ['662'], d: 60, label: 'los intereses' }, { c: ['572'], h: 400, label: 'el dinero que sale del banco' }],
    pistas: ['La cuota se reparte: una parte reduce la deuda y otra es un coste financiero.', 'La parte de capital disminuye la deuda a corto plazo con el banco; los intereses son gasto financiero.', 'Debe 520 por 340 € y 662 por 60 €; Haber 572 por 400 €.'],
    why: 'El capital (340 €) reduce la deuda a corto plazo con el banco (520 al Debe); los intereses (60 €) son gasto financiero (662 al Debe, exentos de IVA) y salen 400 € del banco (572 al Haber).' },
  { id: 'b5', fase: 'banco', tipo: 'asiento', fecha: '18/03', titulo: 'Tasa municipal de basuras',
    resumen: 'El ayuntamiento cobra la tasa anual de recogida de residuos del local: 120 €.',
    docs: ['STASA', movDoc('18/03', 'RECAUDACION MUNICIPAL · TASA RESIDUOS 2026', -120)], ayudas: ['tributo', 'doc-extracto'],
    lineas: [{ c: ['631'], d: 120, label: 'el tributo' }, { c: ['572'], h: 120, label: 'el dinero que sale del banco' }],
    pistas: ['Una tasa no es una factura de un proveedor: no lleva IVA.', 'Los tributos tienen su cuenta de gasto en el grupo 6 (subgrupo 63).', 'Debe 631, Haber 572, por 120 €.'],
    why: 'Las tasas municipales no llevan IVA: gasto en «Otros tributos» (631 al Debe) y salida del banco (572 al Haber), 120 €.' },
  { id: 'b6', fase: 'banco', tipo: 'asiento', fecha: '30/03', titulo: 'Pago de los suministros de febrero',
    resumen: 'El banco carga la factura SG-4410 de Servicios Garraf (1.815 €), que ya estaba contabilizada.',
    docs: ['SS0', movDoc('30/03', 'PAGO SERVICIOS GARRAF · FRA SG-4410', -1815)], ayudas: ['pago', 'doc-extracto', 'bien-servicio'],
    lineas: [{ c: ['410'], d: 1815, label: 'la deuda que se cancela' }, { c: ['572'], h: 1815, label: 'el dinero que sale del banco' }],
    pistas: ['La factura ya se anotó en febrero: ahora solo se paga la deuda.', 'Son suministros, un servicio: la deuda está en acreedores.', 'Debe 410, Haber 572, por 1.815 €.'],
    why: 'Se cancela la deuda con el acreedor (410 al Debe) y sale dinero (572 al Haber). El gasto y el IVA ya se contabilizaron al recibir la factura.' },
  // ---- cierre ----
  { id: 'c1', fase: 'cierre', tipo: 'numero', fecha: '', titulo: 'Conciliación: ¿cuadra tu banco con el extracto?',
    resumen: 'El saldo final del extracto de marzo es de 24.340,00 €. Compáralo con el saldo de la cuenta 572 en el mayor. ¿Cuál es la diferencia (saldo del mayor menos saldo del extracto)?',
    docs: [], ayudas: ['conciliacion', 'libros'],
    calc: { tipo: 'dif', cuenta: '572', con: 24340 },
    pistas: ['El saldo de 572 está en la pestaña «Mayor» o en el «Balance».', 'Si contabilizaste todos los movimientos del banco, no debería quedar diferencia.', 'Si no sale 0, revisa si te falta algún movimiento.'],
    why: 'Con todos los movimientos del banco contabilizados, el saldo de 572 es 24.340,00 €: igual que el extracto. Diferencia: <b>0,00 €</b>.' },
  { id: 'c2', fase: 'cierre', tipo: 'numero', fecha: '', titulo: '¿Cuánto nos debe aún Promociones Valls?',
    resumen: 'Mira la cuenta 430 Clientes en el mayor. ¿Cuántos euros quedan pendientes de cobrar (saldo deudor)?',
    docs: [], ayudas: ['libros', 'factura-final'],
    calc: { tipo: 'deudor', cuenta: '430' },
    pistas: ['Mira la cuenta 430 en la pestaña «Mayor».', 'La factura de Riera ya se cobró.', 'Queda la factura final menos el anticipo.'],
    why: 'Total de la factura final 9.680 € − anticipo cobrado 3.025 € = <b>6.655 €</b> pendientes de cobro.' },
  { id: 'c3', fase: 'cierre', tipo: 'asiento', fecha: '30/03', titulo: 'Liquidación del IVA del primer trimestre',
    resumen: 'Cierra el trimestre: mira los saldos de 477 y 472 en el mayor y contabiliza la liquidación.',
    docs: [], ayudas: ['iva-resultado', 'liquidacion', '4750', 'libros'],
    lineas: [{ c: ['477'], d: 2730, label: 'cancelar el IVA repercutido' }, { c: ['472'], h: 441, label: 'cancelar el IVA soportado' }, { c: ['4750'], h: 2289, label: 'lo que se debe a Hacienda' }],
    pistas: ['Cada cuenta de IVA se cancela por su saldo.', 'Esta vez el repercutido es mayor: sale a ingresar.', 'La diferencia, 2.730 − 441, va a la 4750 al Haber.'],
    why: 'Se cancelan 477 (Debe, 2.730 €) y 472 (Haber, 441 €) y la diferencia, <b>2.289 €</b>, es el IVA a ingresar (4750 al Haber). Incluye el IVA de la factura de anticipo.' },
  { id: 'c4', fase: 'cierre', tipo: 'numero', fecha: '', titulo: 'Balance de comprobación: ¿cuánto suman los Debe?',
    resumen: 'Con todo contabilizado, mira la pestaña «Balance». ¿Cuánto suman todos los importes de la columna «Suma Debe»?',
    docs: [], ayudas: ['balance', 'libros'],
    calc: { tipo: 'totalDebe' },
    pistas: ['La pestaña «Balance» tiene una fila de totales.', 'Busca el total de «Suma Debe».', 'Debe y Haber tienen que dar lo mismo.'],
    why: 'El total de «Suma Debe» es igual al de «Suma Haber»: prueba de que toda la contabilidad del mes cuadra.' },
];

const GENTE = {
  nuria: { nombre: 'Núria Prat', rol: 'Arquitecta y socia directora', color: '#1d6f6a' },
  ferran: { nombre: 'Ferran Gil', rol: 'Administración', color: '#8a4b0f' },
  banco: { nombre: 'Banco Litoral', rol: 'Aviso automático', color: '#1f4e79', mail: 'avisos@banco-litoral.test' },
  gestoria: { nombre: 'Asesores Fontanals', rol: 'Asesoría externa', color: '#9b2c2c', mail: 'trimestres@asesores-fontanals.test' },
  recaudacion: { nombre: 'Recaudación municipal', rol: 'Aviso automático', color: '#555', mail: 'recaudacion@ayto-vallfosca.test' },
  colegio: { nombre: 'Colegio profesional', rol: 'Circular', color: '#555', mail: 'circulares@colegio-profesional.test' },
};

const CORREOS = [
  { id: 'i1', de: 'nuria', fecha: '01/03', hora: '08:30', asunto: 'Bienvenida al estudio', info: true,
    cuerpo: `<p>Hola y bienvenida.</p><p>Somos un estudio de arquitectura: nuestros ingresos son los honorarios de proyectos que facturamos a promotores y constructoras. A veces cobramos antes de terminar y otras después, y eso cambia cómo se contabiliza.</p><p>Lo que llegue (facturas, avisos del banco, dudas) te lo reenviaremos aquí. Tú lo contabilizas y nos contestas. Las normas: sin documento no se anota nada, cada asiento con la fecha del documento, y todo tiene que cuadrar.</p><p>Si dudas, el botón <b>?</b> te lo explica, y en el Manual tienes las cuentas.</p><p>Núria</p>` },
  { id: 'b1', tarea: 'b1', de: 'banco', fecha: '02/03', hora: '08:10', asunto: 'Aviso: abono por transferencia', cuerpo: `<p>Se ha registrado un abono por transferencia a favor de Prat Arquitectura, S.L.P. Adjuntamos el movimiento y la factura que parece corresponder (A-2026-003).</p>`, resp: null },
  { id: 'd1', tarea: 'd1', de: 'nuria', fecha: '03/03', hora: '12:00', asunto: 'Promociones Valls quiere pagar antes de empezar', cuerpo: `<p>Promociones Valls nos ha encargado el proyecto de una vivienda y quiere reservarnos con un pago hoy mismo de 3.025 € a cuenta. Todavía no hemos empezado nada.</p><p>No sé cómo anotarlo ni qué hay que hacer con el IVA. ¿Qué hacemos con ese dinero?</p><p>Núria</p>`, resp: 'Entendido. Emito hoy la factura del anticipo.' },
  { id: 'b2', tarea: 'b2', de: 'ferran', fecha: '04/03', hora: '10:45', asunto: 'Ha entrado el anticipo de Valls', cuerpo: `<p>Ha entrado en el banco la transferencia de 3.025 €. Ya he emitido la factura de anticipo A-2026-007 (2.500 € más 525 € de IVA). Te adjunto el movimiento y la factura.</p><p>Ferran</p>`, resp: 'Perfecto. Queda anotado hasta que terminemos el proyecto.' },
  { id: 'i2', de: 'colegio', fecha: '05/03', hora: '09:00', asunto: 'Circular: jornada de actualización normativa', info: true, publicidad: true, cuerpo: `<p>Se convoca una jornada de formación para colegiados. <i>No requiere ninguna acción de contabilidad.</i></p>` },
  { id: 'd2', tarea: 'd2', de: 'ferran', fecha: '10/03', hora: '11:20', asunto: 'Factura de la campaña de publicidad', cuerpo: `<p>Ha llegado la factura de Núvol por la campaña del estudio. La pagaremos a final de mes. Te la adjunto para contabilizar.</p><p>Ferran</p>`, resp: 'Gracias. Ya está en la lista de pagos pendientes.' },
  { id: 'b3', tarea: 'b3', de: 'ferran', fecha: '12/03', hora: '09:40', asunto: 'Seguro de responsabilidad civil: renovación anual', cuerpo: `<p>El banco ha cargado la renovación del seguro de responsabilidad civil profesional (400 €). Te adjunto el recibo y el cargo.</p><p>Ferran</p>`, resp: 'Hecho. Una cosa menos que vigilar hasta el año que viene.' },
  { id: 'b4', tarea: 'b4', de: 'banco', fecha: '15/03', hora: '08:00', asunto: 'Aviso: cuota de su préstamo', cuerpo: `<p>Hemos cargado la cuota mensual de su préstamo. Le adjuntamos el detalle del reparto entre capital e intereses y el movimiento.</p>`, resp: null },
  { id: 'b5', tarea: 'b5', de: 'recaudacion', fecha: '18/03', hora: '08:00', asunto: 'Cargo de tasa de recogida de residuos', cuerpo: `<p>Se ha cargado en su cuenta la tasa de recogida de residuos del local correspondiente a 2026. Se adjunta el recibo y el movimiento bancario.</p>`, resp: null },
  { id: 'd3', tarea: 'd3', de: 'nuria', fecha: '28/03', hora: '16:00', asunto: 'Proyecto de Valls terminado: a facturar', cuerpo: `<p>Hemos entregado el proyecto de Promociones Valls. Ferran ya ha preparado la factura final (adjunta). Recuerda que nos pagaron 3.025 € a cuenta con la factura de anticipo A-2026-007, también adjunta, así que hay que descontarlos.</p><p>Contabilízala con cuidado, sobre todo el IVA.</p><p>Núria</p>`, resp: 'Genial. Solo les reclamamos el resto.' },
  { id: 'b6', tarea: 'b6', de: 'ferran', fecha: '30/03', hora: '09:30', asunto: 'Pagada la factura de suministros de febrero', cuerpo: `<p>He pagado hoy la factura SG-4410 de Servicios Garraf. Te adjunto la factura y el cargo del banco.</p><p>Ferran</p>`, resp: 'Gracias, queda saldado.' },
  { id: 'c1', tarea: 'c1', de: 'nuria', fecha: '30/03', hora: '17:00', asunto: 'Antes de cerrar: ¿cuadra el banco?', cuerpo: `<p>Necesito saber si el banco de la contabilidad cuadra con el banco real. El saldo final del extracto de marzo es de <b>24.340,00 €</b>. ¿Cuál es la diferencia (saldo del mayor menos saldo del extracto)?</p><p>Núria</p>`, resp: 'Perfecto, nos da tranquilidad.' },
  { id: 'c2', tarea: 'c2', de: 'ferran', fecha: '30/03', hora: '17:20', asunto: '¿Cuánto nos debe aún Valls?', cuerpo: `<p>Voy a llamar a Promociones Valls para el cobro. ¿Cuánto nos debe todavía según la contabilidad?</p><p>Ferran</p>`, resp: 'Gracias, les paso la cifra y la factura.' },
  { id: 'c3', tarea: 'c3', de: 'gestoria', fecha: '30/03', hora: '18:00', asunto: 'Liquidación del IVA del primer trimestre', cuerpo: `<p>Para preparar el modelo 303 del primer trimestre, deja contabilizada la liquidación del IVA a 30/03: mira los saldos del IVA repercutido (477) y del soportado (472) en el mayor y cancela las dos cuentas.</p><p>Asesores Fontanals</p>`, resp: 'Recibido. Os enviamos el borrador del 303.' },
  { id: 'c4', tarea: 'c4', de: 'nuria', fecha: '30/03', hora: '18:30', asunto: 'Balance de comprobación', cuerpo: `<p>Último paso: con todo contabilizado, ¿cuánto suma la columna «Suma Debe» del Balance? Debe y Haber tienen que dar lo mismo.</p><p>Núria</p>`, resp: 'Perfecto, cerramos el trimestre.' },
];

const FINAL = { id: 'f1', de: 'nuria', fecha: '01/04', hora: '09:00', asunto: 'Primer trimestre cerrado: gracias',
  cuerpo: `<p>Cerramos el primer trimestre con todo al día: el banco concilia, Valls nos debe solo el resto de la factura final y el IVA sale a ingresar: <b>2.289 €</b>. La gestoría lo llevará al modelo 303, que se presenta en abril.</p><p>Nos ha servido ver cómo un anticipo cambia el IVA antes de terminar el trabajo. Gracias por el trabajo.</p><p>Núria</p>` };

const ARCHIVADOR = [
  { carpeta: 'Facturas emitidas', docs: [['SA0', 'A-2026-003 · Construccions Riera'], ['SA1', 'A-2026-007 · Anticipo de Promociones Valls'], ['SF', 'A-2026-011 · Factura final de Promociones Valls']] },
  { carpeta: 'Facturas recibidas', docs: [['SS0', 'SG-4410 · Servicios Garraf'], ['SP', 'NC-208 · Núvol Comunicación']] },
  { carpeta: 'Seguros, tributos y préstamos', docs: [['SSEG', 'Recibo del seguro de responsabilidad civil'], ['STASA', 'Tasa municipal de residuos 2026'], ['SPRES', 'Cuota del préstamo de marzo']] },
];

export default {
  id: 'servicios',
  empresa: { nombre: YO.nombre, nif: YO.nif, sector: 'Servicios profesionales (arquitectura)', ciudad: 'Igualada' },
  anio: 2026,
  periodo: 'marzo de 2026',
  cierre: 'primer trimestre',
  resumen: 'Un estudio de arquitectura que cobra antes de terminar un proyecto, paga un seguro, una tasa y un préstamo, y cierra el primer trimestre con el IVA a ingresar.',
  problemas: ['Un anticipo de cliente', 'Factura final que descuenta el anticipo', 'Un seguro exento de IVA', 'Cuota de un préstamo', 'Una tasa municipal', 'IVA a ingresar'],
  dominio: 'prat-arquitectura.test',
  gente: GENTE,
  cuentas: ['100', '170', '217', '400', '410', '430', '438', '4700', '4750', '472', '477', '520', '570', '572', '600', '622', '623', '625', '626', '627', '628', '629', '631', '662', '705'],
  aperturaFecha: '28/02',
  apertura: APERTURA,
  tareas: TAREAS,
  correos: CORREOS,
  final: FINAL,
  archivador: ARCHIVADOR,
  docs: DOCS,
  ayuda: {},
  manual: '<p>Un estudio no vende mercancía: sus ingresos son <b>prestaciones de servicios (705)</b>. Sus gastos de servicios (publicidad, suministros) se deben a <b>acreedores (410)</b>. Lo que un cliente paga antes de que el trabajo esté hecho no es todavía un ingreso: es un <b>anticipo de clientes (438)</b>.</p><p>No todo lleva IVA: los seguros y los intereses de préstamos están exentos, y una tasa municipal no es una operación con IVA.</p>',
  esperado: { saldos: { 572: 24340, 430: 6655, 438: 0, 705: -13000, 477: 0, 472: 0, 4750: -2289, 410: -726, 627: 600, 625: 400, 631: 120, 662: 60, 520: -3660, 170: -8000, 100: -6000 } },
};
