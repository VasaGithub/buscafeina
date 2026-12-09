// Empresa 1: Talleres Boixader, S.L. (taller metalúrgico). Septiembre de 2026, cierre del tercer trimestre.
// Problemas: facturas recibidas y emitidas, cobros y pagos, un pago parcial, un recibo sin factura y una factura con errores.
// Todo es FICTICIO: nombres, NIF, bancos e importes. Los nombres de las cuentas son los del PGC (Real Decreto 1514/2007).
import { DOCS, EMPRESA } from '../casos.js';
import { movDoc } from '../practicum-data.js';

const APERTURA = {
  debe: { 572: 12500, 430: 7865, 472: 336, 601: 1000, 628: 600 },
  haber: { 100: 12500, 400: 1210, 410: 726, 705: 6500, 477: 1365 },
};

const mov = (fecha, concepto, importe) => movDoc(fecha, concepto, importe);

const SALDO_EXTRACTO = 17826.6;

// Cada tarea: asiento (hay que construirlo), decision (hay que elegir qué hacer) o numero (hay que calcular).
// «c» son las cuentas aceptadas para esa línea; «label» describe la línea sin dar la cuenta.
const TAREAS = [
  // ---- Fase 1: documentos del mes ----
  {
    id: 'd1', fase: 'documentos', tipo: 'asiento', fecha: '02/09',
    titulo: 'Factura recibida de Transportes Serra',
    resumen: 'Llega una factura del transportista. Contabilízala el día de su fecha.',
    docs: ['R3'], ayudas: ['doc-recibida', 'bien-servicio', 'iva-soportado'],
    lineas: [{ c: ['624'], d: 450, label: 'el gasto de transporte' }, { c: ['472'], d: 94.5, label: 'el IVA soportado' }, { c: ['410'], h: 544.5, label: 'la deuda con el transportista' }],
    pistas: ['Es un servicio de transporte: el gasto se anota en una cuenta del grupo 6.', 'La factura lleva 94,50 € de IVA: es IVA que la empresa podrá deducir.', 'Lo que se debe al transportista es el total (base más IVA). Como es un servicio, no un material, va a la cuenta de acreedores por prestaciones de servicios.'],
    why: 'Gasto (624) y IVA soportado (472) al Debe; la deuda total con el acreedor (410) al Haber. Debe 544,50 = Haber 544,50.',
  },
  {
    id: 'd2', fase: 'documentos', tipo: 'asiento', fecha: '18/09',
    titulo: 'Factura emitida a Instalaciones Soler',
    resumen: 'Tu empresa emite una factura por un mantenimiento anual. Contabiliza la venta.',
    docs: ['E3'], ayudas: ['doc-emitida', 'iva-repercutido'],
    lineas: [{ c: ['430'], d: 1815, label: 'lo que debe el cliente' }, { c: ['705'], h: 1500, label: 'el ingreso por el servicio' }, { c: ['477'], h: 315, label: 'el IVA repercutido' }],
    pistas: ['El cliente todavía no ha pagado: nos debe el total, y eso va a una cuenta de clientes.', 'El servicio prestado es un ingreso (grupo 7). El IVA que cobras al cliente es del Estado, no tuyo.', 'Debe: 430 por el total. Haber: el ingreso por la base y el IVA repercutido por la cuota.'],
    why: 'El cliente nos debe 1.815 € (430 al Debe). Se reconocen 1.500 € de ingreso (705) y 315 € de IVA repercutido (477) al Haber.',
  },
  {
    id: 'd3', fase: 'documentos', tipo: 'asiento', fecha: '30/09',
    titulo: 'Factura recibida de Asesoría Casals',
    resumen: 'Llega la factura del asesoramiento mensual. Contabilízala.',
    docs: ['R4'], ayudas: ['doc-recibida', 'bien-servicio', 'iva-soportado'],
    lineas: [{ c: ['623'], d: 300, label: 'el gasto de asesoría' }, { c: ['472'], d: 63, label: 'el IVA soportado' }, { c: ['410'], h: 363, label: 'la deuda con la asesoría' }],
    pistas: ['El asesoramiento es un servicio de un profesional independiente.', 'Un profesional independiente tiene su propia cuenta en el grupo 6 (subgrupo 62).', 'Total a deber: 300 + 63 de IVA.'],
    why: 'Gasto de profesional (623) y IVA soportado (472) al Debe; la deuda con el acreedor (410) al Haber por 363 €.',
  },
  {
    id: 'd4', fase: 'documentos', tipo: 'decision', fecha: '',
    titulo: 'Una factura que iba a salir con errores',
    resumen: 'Antes de enviarla a un cliente, revisas la factura 2026-034 que ha preparado un compañero. Decide qué haces.',
    docs: ['F-ERR'], ayudas: ['decision-erronea', 'doc-emitida'],
    opciones: [
      'Contabilizarla tal cual, que el cliente ya se dará cuenta',
      'No enviarla ni contabilizarla: pedir que se corrija (fecha, domicilio del cliente y cuota del IVA) y contabilizar la versión correcta',
      'Contabilizarla solo por la base, sin IVA',
      'Borrarla y no hacer nada más',
    ],
    correcta: 1,
    pistas: ['Revisa primero qué datos obligatorios faltan (módulo 1).', 'Una factura con la cuota mal calculada y sin fecha no se puede enviar tal cual.', 'La solución es corregir antes de emitir, no esconder el error.'],
    why: 'Falta la <b>fecha</b> y el <b>domicilio del cliente</b>, y la <b>cuota está mal</b>: el 21 % de 2.000 € son 420 €, no 400 €. Se corrige antes de emitirla y se contabiliza la versión correcta. En esta práctica no hay asiento para ella.',
  },
  // ---- Fase 2: movimientos del banco ----
  {
    id: 'b1', fase: 'banco', tipo: 'asiento', fecha: '02/09',
    titulo: 'Cobro de Carrocerías Pujol',
    resumen: 'El cliente paga por transferencia la factura 2026-031.',
    docs: [mov('02/09', 'TRANSF. CARROCERIAS PUJOL · FRA 2026-031', 4840), 'E1'], ayudas: ['doc-extracto', 'cobro'],
    lineas: [{ c: ['572'], d: 4840, label: 'el dinero que entra en el banco' }, { c: ['430'], h: 4840, label: 'la deuda del cliente que desaparece' }],
    pistas: ['Entra dinero: el banco aumenta, y el banco se anota en la cuenta 572.', 'El cliente ya no debe nada: la cuenta de clientes disminuye.', 'Debe 572, Haber 430, mismo importe.'],
    why: 'Entra dinero (572 al Debe) y el cliente deja de deber (430 al Haber).',
  },
  {
    id: 'b2', fase: 'banco', tipo: 'asiento', fecha: '05/09',
    titulo: 'Recibo de Energía Llevant',
    resumen: 'El banco cobra el recibo de la factura E-88213 (agosto), que ya está contabilizada.',
    docs: [mov('05/09', 'RECIBO ENERGIA LLEVANT · FRA E-88213', -726), 'R2'], ayudas: ['doc-extracto', 'pago', 'bien-servicio'],
    lineas: [{ c: ['410'], d: 726, label: 'la deuda que se cancela' }, { c: ['572'], h: 726, label: 'el dinero que sale del banco' }],
    pistas: ['La factura ya se anotó en agosto: ahora solo se paga la deuda.', 'La electricidad es un servicio: la deuda está en la misma cuenta de acreedores donde se anotó.', 'Debe: la deuda con el acreedor (410). Haber: el banco.'],
    why: 'Se cancela la deuda (410 al Debe) y sale dinero (572 al Haber). El gasto y el IVA ya se contabilizaron al recibir la factura.',
  },
  {
    id: 'b3', fase: 'banco', tipo: 'asiento', fecha: '10/09',
    titulo: 'Pago a Transportes Serra',
    resumen: 'Pagas la factura T-2217 que contabilizaste al principio de la práctica.',
    docs: [mov('10/09', 'PAGO TRANSPORTES SERRA · FRA T-2217', -544.5), 'R3'], ayudas: ['doc-extracto', 'pago', 'bien-servicio'],
    lineas: [{ c: ['410'], d: 544.5, label: 'la deuda que se cancela' }, { c: ['572'], h: 544.5, label: 'el dinero que sale del banco' }],
    pistas: ['Usa la misma cuenta de acreedor con la que contabilizaste la factura.', 'Disminuye la deuda y disminuye el banco.', 'Debe 410, Haber 572, por 544,50 €.'],
    why: 'Se cancela la deuda con el transportista (410 al Debe) y sale dinero del banco (572 al Haber).',
  },
  {
    id: 'b4', fase: 'banco', tipo: 'asiento', fecha: '12/09',
    titulo: 'Cobro de Maquinaria Ferrer',
    resumen: 'El cliente paga la factura 2026-032.',
    docs: [mov('12/09', 'TRANSF. MAQUINARIA FERRER · FRA 2026-032', 3025), 'E2'], ayudas: ['doc-extracto', 'cobro'],
    lineas: [{ c: ['572'], d: 3025, label: 'el dinero que entra en el banco' }, { c: ['430'], h: 3025, label: 'la deuda del cliente que desaparece' }],
    pistas: ['Es un cobro, igual que el del día 2.', 'Entra dinero y el cliente deja de deber.', 'Debe 572, Haber 430, por 3.025 €.'],
    why: 'Entra dinero (572 al Debe) y el cliente deja de deber el total de la factura (430 al Haber).',
  },
  {
    id: 'b5', fase: 'banco', tipo: 'asiento', fecha: '15/09',
    titulo: 'Comisión de mantenimiento del banco',
    resumen: 'El banco ha cobrado una comisión. No hay factura: sale solo en el extracto. En este ejemplo no se calcula IVA.',
    docs: [mov('15/09', 'COMISION MANTENIMIENTO CUENTA', -18)], ayudas: ['doc-extracto', 'comision'],
    lineas: [{ c: ['626'], d: 18, label: 'el gasto bancario' }, { c: ['572'], h: 18, label: 'el dinero que sale del banco' }],
    pistas: ['Es un gasto de servicios bancarios (grupo 6, subgrupo 62).', 'Sale dinero del banco.', 'Debe 626, Haber 572, por 18 €.'],
    why: 'Gasto de servicios bancarios (626 al Debe) y salida de dinero (572 al Haber).',
  },
  {
    id: 'b6', fase: 'banco', tipo: 'asiento', fecha: '20/09',
    titulo: 'Pago parcial a Suministros Industriales',
    resumen: 'El banco carga 1.200 € para pagar la factura 2026/0412, que es de 1.210 €. Contabiliza lo que ha pasado en el banco.',
    docs: [mov('20/09', 'PAGO SUMINISTROS INDUSTRIALES CAMPS · FRA 2026/0412', -1200), 'R1'], ayudas: ['doc-extracto', 'pago', 'parcial', 'bien-servicio'],
    lineas: [{ c: ['400'], d: 1200, label: 'la parte de la deuda que se paga' }, { c: ['572'], h: 1200, label: 'el dinero que sale del banco' }],
    pistas: ['Se anota lo que realmente se ha pagado, no lo que dice la factura.', 'Son materiales (proveedores), no un servicio.', 'Debe 400 por 1.200 € y Haber 572 por 1.200 €. Quedarán 10 € por aclarar.'],
    why: 'Se anota lo realmente pagado: 400 al Debe y 572 al Haber por 1.200 €. Los 10 € restantes siguen en la cuenta del proveedor hasta aclararse.',
  },
  {
    id: 'b7', fase: 'banco', tipo: 'asiento', fecha: '28/09',
    titulo: 'Recibo «servicios online» sin factura',
    resumen: 'El banco cobra 49,90 € de un recibo y no tienes la factura. De momento anótalo como gasto sin IVA deducible: sin factura no se puede deducir.',
    docs: [mov('28/09', 'RECIBO SERVICIOS ONLINE 09-2026', -49.9)], ayudas: ['doc-extracto', 'sin-factura'],
    lineas: [{ c: ['629'], d: 49.9, label: 'el gasto (otros servicios)' }, { c: ['572'], h: 49.9, label: 'el dinero que sale del banco' }],
    pistas: ['Es un servicio que no encaja en transportes, bancos, suministros ni profesionales.', 'Hay una cuenta «Otros servicios» en el grupo 6.', 'Debe 629, Haber 572, por 49,90 €. Y reclama la factura al proveedor.'],
    why: 'Se anota provisionalmente como otros servicios (629) sin IVA deducible, a falta del documento justificativo. Hay que reclamar la factura.',
  },
  // ---- Fase 3: cierre ----
  {
    id: 'c1', fase: 'cierre', tipo: 'numero', fecha: '',
    titulo: 'Conciliación: ¿cuadra tu banco con el extracto?',
    resumen: 'Mira el saldo de la cuenta 572 en tu libro mayor y compáralo con el saldo final del extracto: 17.826,60 €. ¿Cuál es la diferencia (saldo del mayor menos saldo del extracto)?',
    docs: [], ayudas: ['conciliacion', 'libros'],
    calc: { tipo: 'dif', cuenta: '572', con: SALDO_EXTRACTO },
    pistas: ['El saldo de 572 está en la pestaña «Mayor» o en el «Balance».', 'Si has contabilizado todos los movimientos del extracto, no debería quedar diferencia.', 'Si no te sale 0, repasa si te falta algún movimiento del banco.'],
    why: 'Con los siete movimientos del extracto contabilizados, el saldo de la cuenta 572 es 17.826,60 €: igual que el del banco. Diferencia: <b>0,00 €</b>.',
  },
  {
    id: 'c2', fase: 'cierre', tipo: 'numero', fecha: '',
    titulo: 'La deuda pendiente con Suministros Industriales',
    resumen: 'Mira la cuenta 400 Proveedores en el mayor. ¿Cuántos euros quedan pendientes (saldo acreedor)?',
    docs: [], ayudas: ['parcial', 'libros'],
    calc: { tipo: 'acreedor', cuenta: '400' },
    pistas: ['Mira la cuenta 400 en la pestaña «Mayor».', 'Se anotaron 1.210 € de deuda y se pagaron 1.200 €.', 'Es la diferencia entre las dos cifras.'],
    why: '1.210 − 1.200 = <b>10,00 €</b> pendientes: hay que aclararlos con el proveedor (descuento, error o resto).',
  },
  {
    id: 'c3', fase: 'cierre', tipo: 'asiento', fecha: '30/09',
    titulo: 'Liquidación del IVA del tercer trimestre',
    resumen: 'Cierra el trimestre: mira los saldos de 477 (IVA repercutido) y 472 (IVA soportado) en el mayor y contabiliza la liquidación. Si el repercutido es mayor, la diferencia es a ingresar.',
    docs: [], ayudas: ['liquidacion', '4750', 'libros'],
    lineas: [{ c: ['477'], d: 1680, label: 'cancelar el IVA repercutido' }, { c: ['472'], h: 493.5, label: 'cancelar el IVA soportado' }, { c: ['4750'], h: 1186.5, label: 'lo que se debe a Hacienda' }],
    pistas: ['Al liquidar se cancelan las dos cuentas de IVA: cada una por su saldo.', 'La 477 tiene saldo acreedor (se carga para cancelarla) y la 472 saldo deudor (se abona).', 'La diferencia, 1.680 − 493,50, es lo que se debe a Hacienda por IVA: cuenta 4750 al Haber.'],
    why: 'Se cancelan 477 (Debe, 1.680 €) y 472 (Haber, 493,50 €) y la diferencia, <b>1.186,50 €</b>, es el IVA a ingresar en la 4750 (Haber): es el resultado del modelo 303.',
  },
  {
    id: 'c4', fase: 'cierre', tipo: 'numero', fecha: '',
    titulo: 'Balance de comprobación: ¿cuánto suman los Debe?',
    resumen: 'Con todo contabilizado, mira la pestaña «Balance». ¿Cuánto suman todos los importes de la columna «Suma Debe»? (Debe y Haber tienen que dar lo mismo.)',
    docs: [], ayudas: ['balance', 'libros'],
    calc: { tipo: 'totalDebe' },
    pistas: ['La pestaña «Balance» muestra una fila por cuenta y una fila de totales.', 'Busca el total de la columna «Suma Debe».', 'Si «Suma Debe» y «Suma Haber» no coinciden, hay un asiento descuadrado.'],
    why: 'El total de «Suma Debe» es igual al de «Suma Haber»: es la prueba de que toda la contabilidad del mes cuadra.',
  },
];
const GENTE = {
  marta: { nombre: 'Marta Boixader', rol: 'Gerencia', color: '#1d6f6a' },
  jordi: { nombre: 'Jordi Pons', rol: 'Administración y compras', color: '#8a4b0f' },
  pau: { nombre: 'Pau Mas', rol: 'Comercial', color: '#5b3f9a' },
  banco: { mail: 'avisos@banco-mediterraneo.test', nombre: 'Banco Mediterráneo', rol: 'Aviso automático', color: '#1f4e79' },
  gestoria: { mail: 'trimestres@gestoria-vidal.test', nombre: 'Gestoría Vidal', rol: 'Asesoría externa', color: '#9b2c2c' },
  papeleria: { mail: 'ofertas@papeleria-roca.test', nombre: 'Papelería Roca', rol: 'Publicidad', color: '#555' },
};

// tarea: id de la tarea de TAREAS que este correo plantea. info: correo sin tarea. resp: lo que contesta quien escribe al terminar.
const CORREOS = [
  { id: 'i1', de: 'marta', fecha: '01/09', hora: '08:40', asunto: 'Bienvenida al puesto de contabilidad', info: true,
    cuerpo: `<p>¡Buenos días y bienvenida!</p>
      <p>A partir de hoy llevas la contabilidad de la empresa. Funcionamos así: lo que llega (facturas, avisos del banco, dudas del equipo) te lo reenviamos a este correo. Tú lo contabilizas en el programa, que verás en las pestañas <b>Diario</b>, <b>Mayor</b> y <b>Balance</b>, y nos contestas cuando esté hecho.</p>
      <p>Tres normas de la casa:</p>
      <ul><li>No se contabiliza nada sin su documento. Si falta, lo reclamas.</li><li>Cada asiento lleva la <b>fecha del documento</b> y un concepto que se entienda dentro de un año.</li><li>Los asientos tienen que cuadrar siempre: lo que va al Debe va igual al Haber.</li></ul>
      <p>Si algo no lo tienes claro, el botón <b>?</b> te explica los conceptos, y en el <b>Manual</b> tienes un resumen de las cuentas. Mucho ánimo.</p><p>Marta</p>` },
  { id: 'd1', tarea: 'd1', de: 'jordi', fecha: '02/09', hora: '09:15', asunto: 'Factura de Transportes Serra (pendiente de contabilizar)',
    cuerpo: `<p>Hola:</p><p>Te paso la factura del transportista que nos llegó esta mañana. Está pendiente de contabilizar y todavía no la hemos pagado: lo hará el banco más adelante.</p><p>Regístrala con la fecha que lleva la factura. Fíjate en qué cuenta tienes que usar para lo que le debemos, porque no es la misma para materiales que para servicios.</p><p>Gracias, Jordi</p>`,
    resp: 'Perfecto, queda registrada. Me la apunto como pendiente de pago.' },
  { id: 'b1', tarea: 'b1', de: 'banco', fecha: '02/09', hora: '11:02', asunto: 'Aviso: abono en su cuenta',
    cuerpo: `<p>Se ha registrado un <b>abono por transferencia</b> en la cuenta de Talleres Boixader, S.L. En el adjunto tiene el movimiento y, además, la factura emitida que corresponde (2026-031) por si le sirve para revisarlo.</p><p>Este mensaje es un aviso automático y no admite respuesta.</p>`,
    resp: null },
  { id: 'i2', de: 'papeleria', fecha: '03/09', hora: '10:30', asunto: 'Septiembre: 20 % en tóner y papel', info: true, publicidad: true,
    cuerpo: `<p>Aprovecha nuestras ofertas de vuelta al cole en tóner y papel de oficina. Válido hasta fin de mes.</p><p><i>Este correo es publicidad: no requiere ninguna acción de contabilidad.</i></p>` },
  { id: 'b2', tarea: 'b2', de: 'banco', fecha: '05/09', hora: '08:05', asunto: 'Aviso: recibo cargado en su cuenta',
    cuerpo: `<p>Hemos cargado en su cuenta un <b>recibo domiciliado</b> de Energía Llevant. Adjuntamos el movimiento del extracto y la factura de agosto a la que corresponde.</p><p>Esa factura la contabilizó usted en agosto, así que el cargo es el pago de lo que ya figuraba como deuda.</p>`,
    resp: null },
  { id: 'd2', tarea: 'd2', de: 'pau', fecha: '18/09', hora: '17:20', asunto: 'Mantenimiento anual para Instalaciones Soler: ya está facturado',
    cuerpo: `<p>Hola, ya hemos terminado el mantenimiento anual en Instalaciones Soler y he emitido la factura (te la adjunto). Todavía no han pagado.</p><p>¿Puedes contabilizarla? Es una venta: acuérdate de que lleva IVA y de dónde va cada parte.</p><p>Pau</p>`,
    resp: 'Genial, así lo tengo en el listado de clientes pendientes. Te aviso cuando entre el cobro.' },
  { id: 'b3', tarea: 'b3', de: 'jordi', fecha: '10/09', hora: '12:10', asunto: 'He pagado la factura del transportista',
    cuerpo: `<p>He pagado hoy por transferencia la factura de Transportes Serra (la T-2217, la que registraste a principio de mes). Te adjunto el apunte del banco y la factura.</p><p>Contabiliza el pago.</p><p>Jordi</p>`,
    resp: 'Gracias. Ya no queda nada pendiente con el transportista.' },
  { id: 'b4', tarea: 'b4', de: 'banco', fecha: '12/09', hora: '09:40', asunto: 'Aviso: abono en su cuenta',
    cuerpo: `<p>Se ha registrado un <b>abono por transferencia</b> en su cuenta. Adjuntamos el movimiento y la factura emitida con la que parece corresponder (2026-032).</p>`,
    resp: null },
  { id: 'b5', tarea: 'b5', de: 'marta', fecha: '15/09', hora: '13:25', asunto: 'Una comisión del banco que no reconozco',
    cuerpo: `<p>Mirando el banco veo un cargo de comisión de mantenimiento. No tenemos factura, solo sale en el extracto (te lo adjunto).</p><p>Anótalo. Para este ejercicio no calcules IVA sobre la comisión, así que contabilízalo por el importe completo.</p><p>Marta</p>`,
    resp: 'Entendido, gracias. Se lo comentaré al banco por si se puede negociar.' },
  { id: 'b6', tarea: 'b6', de: 'jordi', fecha: '20/09', hora: '10:50', asunto: 'Pago al proveedor de suministros: ojo con el importe',
    cuerpo: `<p>He pagado a Suministros Industriales, pero el banco ha cargado <b>1.200 €</b> y la factura era de <b>1.210 €</b>: les he pagado solo una parte por un descuadre de existencias. Te dejo el movimiento y la factura.</p><p>Contabiliza lo que ha pasado en el banco, no lo que dice la factura entera.</p><p>Jordi</p>`,
    resp: 'Vale, queda lo que falta por pagar. Se lo reclamarán a mi nombre si hace falta.' },
  { id: 'b7', tarea: 'b7', de: 'marta', fecha: '28/09', hora: '16:05', asunto: 'Recibo de «servicios online» sin factura',
    cuerpo: `<p>El banco ha cobrado 49,90 € de unos «servicios online» y no encuentro la factura. Te adjunto el movimiento.</p><p>De momento anótalo como gasto, sin deducir IVA: sin factura no se puede deducir. Ya le pediré la factura al proveedor.</p><p>Marta</p>`,
    resp: 'Gracias. Reclamaré la factura y, cuando llegue, la corregimos.' },
  { id: 'd3', tarea: 'd3', de: 'marta', fecha: '30/09', hora: '08:30', asunto: 'Factura de la asesoría (Asesoría Casals)',
    cuerpo: `<p>Ha llegado la factura de la asesoría del mes. Pásala a contabilidad hoy, que cerramos trimestre.</p><p>Marta</p>`,
    resp: 'Recibido. Una cosa menos antes del cierre.' },
  { id: 'd4', tarea: 'd4', de: 'jordi', fecha: '30/09', hora: '09:10', asunto: 'Revisa la 2026-034 antes de que salga',
    cuerpo: `<p>He preparado esta factura para un cliente nuevo y quiero que le eches un ojo antes de enviarla, porque creo que falta algo. Dime qué hacemos con ella (la tienes adjunta).</p><p>Jordi</p>`,
    resp: 'Gracias por pararla a tiempo: una factura con errores es un problema luego.' },
  { id: 'c1', tarea: 'c1', de: 'marta', fecha: '30/09', hora: '12:00', asunto: 'Conciliación del banco antes de cerrar',
    cuerpo: `<p>Antes de cerrar el trimestre necesito saber si el banco de la contabilidad cuadra con el banco real. Compara el saldo de la cuenta de bancos en el libro mayor con el saldo final del extracto, que es de <b>17.826,60 €</b>.</p><p>Dime la diferencia (saldo del mayor menos saldo del extracto).</p><p>Marta</p>`,
    resp: 'Perfecto, eso nos da tranquilidad para el cierre.' },
  { id: 'c2', tarea: 'c2', de: 'jordi', fecha: '30/09', hora: '12:40', asunto: '¿Cuánto debemos aún a Suministros Industriales?',
    cuerpo: `<p>Me preguntan desde Suministros Industriales cuánto les debemos todavía. Mira en el mayor la cuenta de proveedores y dime la cifra pendiente.</p><p>Jordi</p>`,
    resp: 'Gracias, se lo comunico y programo el resto del pago.' },
  { id: 'c3', tarea: 'c3', de: 'gestoria', fecha: '30/09', hora: '15:00', asunto: 'Liquidación del IVA del tercer trimestre',
    cuerpo: `<p>Buenas tardes. Para preparar el modelo 303 del tercer trimestre necesitamos que dejes contabilizada la liquidación del IVA.</p><p>Mira en el mayor los saldos del IVA repercutido (477) y del IVA soportado (472). Contabiliza el asiento del 30/09 que los cierra: si el repercutido es mayor, la diferencia es a ingresar y se queda como deuda con Hacienda.</p><p>Gestoría Vidal</p>`,
    resp: 'Recibido. Con esto preparamos el borrador del 303; os lo enviamos para que lo reviséis.' },
  { id: 'c4', tarea: 'c4', de: 'marta', fecha: '30/09', hora: '17:30', asunto: 'Balance de comprobación para la reunión de mañana',
    cuerpo: `<p>Mañana lo reviso con la gestoría. Cuando esté todo contabilizado, mira la pestaña Balance y dime cuánto suma la columna «Suma Debe». Debe y Haber tienen que dar lo mismo.</p><p>Marta</p>`,
    resp: 'Perfecto. Con esto, mañana vamos tranquilos a la reunión.' },
];

const FINAL = { id: 'f1', de: 'marta', fecha: '01/10', hora: '09:00', asunto: 'Cierre del trimestre: gracias',
  cuerpo: `<p>Buenos días:</p><p>Hemos cerrado el tercer trimestre con la contabilidad al día: el banco concilia con el extracto, los clientes y proveedores cuadran y el IVA queda liquidado con un resultado de <b>1.186,50 € a ingresar</b>. Esa cantidad es la que la gestoría llevará al modelo 303, que se presenta en octubre.</p>
  <p>Gracias por el trabajo del mes. A partir de aquí, cada mes igual: documentos al día, banco conciliado y asientos que cuadran.</p><p>Marta</p>` };

// Archivador: dónde guardamos cada documento (los ids son los de casos.js).
const ARCHIVADOR = [
  { carpeta: 'Facturas emitidas', docs: [['E1', 'Factura 2026-031 · Carrocerías Pujol'], ['E2', 'Factura 2026-032 · Maquinaria Ferrer'], ['E3', 'Factura 2026-033 · Instalaciones Soler']] },
  { carpeta: 'Facturas recibidas', docs: [['R1', 'Suministros Industriales · 2026/0412'], ['R2', 'Energía Llevant · E-88213'], ['R3', 'Transportes Serra · T-2217'], ['R4', 'Asesoría Casals · A-519']] },
  { carpeta: 'Pendiente de revisar', docs: [['F-ERR', 'Borrador de factura 2026-034']] },
];

export default {
  id: 'taller',
  empresa: { nombre: EMPRESA.nombre, nif: EMPRESA.nif, sector: 'Taller metalúrgico', ciudad: 'Igualada' },
  anio: 2026,
  periodo: 'septiembre de 2026',
  cierre: 'tercer trimestre',
  resumen: 'Un taller que fabrica y repara estructuras metálicas. Compra material y servicios, vende a otras empresas y cierra el tercer trimestre con la liquidación del IVA.',
  problemas: ['Facturas de compras y de ventas', 'Cobros y pagos', 'Un pago parcial', 'Un recibo sin factura', 'Una factura con errores', 'IVA a ingresar'],
  dominio: 'talleres-boixader.test',
  gente: GENTE,
  cuentas: ['100', '400', '410', '430', '4700', '4750', '472', '477', '570', '572', '600', '601', '621', '622', '623', '624', '625', '626', '627', '628', '629', '631', '700', '705'],
  aperturaFecha: '31/08',
  apertura: APERTURA,
  saldoExtracto: SALDO_EXTRACTO,
  tareas: TAREAS,
  correos: CORREOS,
  final: FINAL,
  archivador: ARCHIVADOR,
  docs: DOCS,
  ayuda: {
    'decision-erronea': ['Factura con errores', 'Una factura debe llevar, entre otros datos, número, fecha, nombre y domicilio de las partes, descripción, base, tipo, cuota y total (artículo 6 del Reglamento de facturación). Si algo falla, se corrige <b>antes</b> de emitirla.'],
  },
  manual: '<p>En este taller todo lo que se compra de material (acero) va a <b>601</b> y los servicios (transporte, asesoría, electricidad) a sus cuentas del grupo 62. Los materiales se deben a <b>proveedores (400)</b> y los servicios a <b>acreedores (410)</b>.</p>',
  esperado: { saldos: { 572: 17826.6, 430: 1815, 472: 0, 477: 0, 705: -8000, 400: -10, 410: -363, 100: -12500, 4750: -1186.5 } },
};
