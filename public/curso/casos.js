// El caso del curso: «Talleres Ejemplo Anoia, S.L.», tercer trimestre de 2026.
// Todo es FICTICIO: empresas, NIF (B-0000000x), domicilios, importes y cuentas bancarias.
import { totales, round2 } from './docs.js';

export const EMPRESA = { nombre: 'Talleres Ejemplo Anoia, S.L.', nif: 'B-00000000', dom: 'C/ Ejemplo, 1 · Igualada (Barcelona) · ficticio' };
const prov = (nombre, nif) => ({ nombre, nif, dom: 'Polígono Ficticio, nave 4 · Ciudad Ejemplo' });
const cli = (nombre, nif) => ({ nombre, nif, dom: 'Avda. Modelo, 10 · Ciudad Ejemplo' });

const f = (id, o) => [id, { tipo: 'factura', data: { tipo: 'FACTURA', iva: 21, ...o } }];

// Facturas recibidas (de proveedores) y emitidas (a clientes) del trimestre.
export const RECIBIDAS = {
  R1: { emisor: prov('Suministros Industriales Demo, S.A.', 'A-00000000'), receptor: EMPRESA, numero: '2026/0412', fecha: '08/07/2026', lineas: [{ desc: 'Perfil de acero 40×40', cant: 40, precio: 25 }] },
  R2: { emisor: prov('Energía Ejemplo, S.L.', 'B-00000001'), receptor: EMPRESA, numero: 'E-88213', fecha: '15/08/2026', lineas: [{ desc: 'Suministro eléctrico (julio)', cant: 1, precio: 600 }] },
  R3: { emisor: prov('Transportes Demo, S.L.', 'B-00000002'), receptor: EMPRESA, numero: 'T-2217', fecha: '02/09/2026', lineas: [{ desc: 'Transporte de mercancías', cant: 3, precio: 150 }] },
  R4: { emisor: prov('Asesoría Modelo, S.L.P.', 'B-00000003'), receptor: EMPRESA, numero: 'A-519', fecha: '30/09/2026', lineas: [{ desc: 'Asesoramiento mensual', cant: 1, precio: 300 }] },
};
export const EMITIDAS = {
  E1: { emisor: EMPRESA, receptor: cli('Carrocerías Modelo, S.L.', 'B-00000010'), numero: '2026-031', fecha: '14/07/2026', lineas: [{ desc: 'Fabricación de estructura metálica', cant: 1, precio: 4000 }] },
  E2: { emisor: EMPRESA, receptor: cli('Maquinaria Ficticia, S.A.', 'A-00000011'), numero: '2026-032', fecha: '29/08/2026', lineas: [{ desc: 'Reparación de maquinaria', cant: 1, precio: 2500 }] },
  E3: { emisor: EMPRESA, receptor: cli('Instalaciones Demo, S.L.', 'B-00000012'), numero: '2026-033', fecha: '18/09/2026', lineas: [{ desc: 'Mantenimiento anual', cant: 1, precio: 1500 }] },
};

const suma = (obj, k) => round2(Object.values(obj).reduce((s, x) => s + totales({ iva: 21, ...x })[k], 0));
export const RESUMEN = {
  devengadoBase: suma(EMITIDAS, 'base'),
  devengadoCuota: suma(EMITIDAS, 'cuota'),
  soportadoBase: suma(RECIBIDAS, 'base'),
  soportadoCuota: suma(RECIBIDAS, 'cuota'),
};
RESUMEN.resultado = round2(RESUMEN.devengadoCuota - RESUMEN.soportadoCuota);

const filasLibro = (obj) => Object.values(obj).map((x) => {
  const t = totales({ iva: 21, ...x });
  return [x.numero, x.fecha, (x.emisor === EMPRESA ? x.receptor : x.emisor).nombre, t.base, t.cuota, t.total];
});

// Extracto bancario de septiembre: 3 movimientos no cuadran con ninguna factura.
const MOV = [
  ['02/09', 'TRANSF. CARROCERIAS MODELO · FRA 2026-031', 4840],
  ['05/09', 'RECIBO ENERGIA EJEMPLO · FRA E-88213', -726],
  ['10/09', 'PAGO TRANSPORTES DEMO · FRA T-2217', -544.5],
  ['12/09', 'TRANSF. MAQUINARIA FICTICIA · FRA 2026-032', 3025],
  ['15/09', 'COMISION MANTENIMIENTO CUENTA', -18],
  ['20/09', 'PAGO SUMINISTROS INDUSTRIALES DEMO · FRA 2026/0412', -1200],
  ['28/09', 'RECIBO SERVICIOS ONLINE 09-2026', -49.9],
];
export const SALDO_INICIAL = 12500;
export const SALDO_FINAL = round2(SALDO_INICIAL + MOV.reduce((s, m) => s + m[2], 0));

const e = (rows) => rows;
export const DOCS = {
  ...Object.fromEntries(Object.entries(RECIBIDAS).map(([k, v]) => f(k, v))),
  ...Object.fromEntries(Object.entries(EMITIDAS).map(([k, v]) => f(k, v))),
  // Factura emitida con 4 fallos para el ejercicio de revisión
  'F-ERR': f('F-ERR', { emisor: EMPRESA, receptor: { nombre: 'Carrocerías Modelo, S.L.', nif: 'B-00000010', dom: null }, numero: '2026-034', fecha: null, lineas: [{ desc: 'Reparación de bastidor', cant: 1, precio: 2000 }], cuota: 400, total: 2400 })[1],
  // La misma factura E1 en un sistema que remite los registros (VERI*FACTU)
  'F-VERI': f('F-VERI', { ...EMITIDAS.E1, qr: true })[1],
  // Rectificativa: descuento posterior de 200 € sobre E2
  'F-RECT': f('F-RECT', { tipo: 'FACTURA RECTIFICATIVA', emisor: EMPRESA, receptor: EMITIDAS.E2.receptor, numero: '2026-R-001', fecha: '10/09/2026', rectifica: { numero: EMITIDAS.E2.numero, fecha: EMITIDAS.E2.fecha, motivo: 'descuento pactado con posterioridad' }, lineas: [{ desc: 'Descuento por pronto pago', cant: 1, precio: -200 }] })[1],
  // Factura a una persona física: sirve para practicar qué datos no se pegan en una IA externa
  'F-PF': f('F-PF', { emisor: EMPRESA, receptor: { nombre: 'Juan Ejemplo Modelo', nif: '00000000-X', dom: 'C/ Ficticia, 7, 2º · Ciudad Ejemplo' }, numero: '2026-035', fecha: '22/09/2026', lineas: [{ desc: 'Reparación de puerta metálica', cant: 1, precio: 350 }] })[1],
  'T-EXTRACTO': { tipo: 'tabla', data: { titulo: 'Extracto bancario · septiembre 2026', sub: 'Cuenta ES00 0000 0000 0000 0000 0000 (ficticia) · saldo inicial 12.500,00 €', cols: ['Fecha', 'Concepto', 'Importe'], filas: MOV, pie: ['', 'Saldo final', SALDO_FINAL] } },
  'T-EMITIDAS': { tipo: 'tabla', data: { titulo: 'Libro de facturas emitidas · 3T 2026', cols: ['Nº', 'Fecha', 'Cliente', 'Base', 'Cuota 21 %', 'Total'], filas: filasLibro(EMITIDAS), pie: ['', '', 'Totales', RESUMEN.devengadoBase, RESUMEN.devengadoCuota, round2(RESUMEN.devengadoBase + RESUMEN.devengadoCuota)] } },
  'T-RECIBIDAS': { tipo: 'tabla', data: { titulo: 'Libro de facturas recibidas · 3T 2026', cols: ['Nº', 'Fecha', 'Proveedor', 'Base', 'Cuota 21 %', 'Total'], filas: filasLibro(RECIBIDAS), pie: ['', '', 'Totales', RESUMEN.soportadoBase, RESUMEN.soportadoCuota, round2(RESUMEN.soportadoBase + RESUMEN.soportadoCuota)] } },
  'T-DIARIO-R1': { tipo: 'tabla', data: { titulo: 'Libro diario · asiento de la factura 2026/0412', cols: ['Cuenta', 'Nombre', 'Debe', 'Haber'], filas: e([['601', 'Compras de materias primas', 1000, ''], ['472', 'H.P. IVA soportado', 210, ''], ['400', 'Proveedores', '', 1210]]), pie: ['', 'Sumas iguales', 1210, 1210] } },
  'T-DIARIO-3T': { tipo: 'tabla', data: { titulo: 'Libro diario · liquidación del IVA del 3T', cols: ['Cuenta', 'Nombre', 'Debe', 'Haber'], filas: [['477', 'H.P. IVA repercutido', RESUMEN.devengadoCuota, ''], ['472', 'H.P. IVA soportado', '', RESUMEN.soportadoCuota], ['4750', 'H.P. acreedora por IVA', '', RESUMEN.resultado]], pie: ['', 'Sumas iguales', RESUMEN.devengadoCuota, round2(RESUMEN.soportadoCuota + RESUMEN.resultado)] } },
  'T-HOJA303': { tipo: 'tabla', data: { titulo: 'Hoja de trabajo del IVA · 3T 2026', sub: 'No es el modelo oficial: es el cuadre previo a rellenarlo', cols: ['Concepto', 'Base', 'Cuota'], filas: [['IVA devengado al 21 % (casillas 07 a 09 del modelo 303)', RESUMEN.devengadoBase, RESUMEN.devengadoCuota], ['IVA soportado deducible, operaciones corrientes (bloque de casillas 28 a 39)', RESUMEN.soportadoBase, RESUMEN.soportadoCuota]], pie: ['Resultado de la liquidación (casilla 71)', '', RESUMEN.resultado] } },
  // Chats de ejemplo con herramientas de IA
  'C-EXTRAE': { tipo: 'chat', data: { prompt: 'Extrae de esta factura (datos ficticios): proveedor, fecha, base, IVA y total. Responde en una tabla.\n\nTransportes Demo, S.L. · Factura T-2217 · 02/09/2026 · Transporte de mercancías 3 × 150,00 · IVA 21 %', tabla: { titulo: 'Datos extraídos', cols: ['Campo', 'Valor'], filas: [['Proveedor', 'Transportes Demo, S.L.'], ['Fecha', '02/09/2026'], ['Base imponible', '450,00'], ['IVA 21 %', '94,50'], ['Total', '554,50']] }, nota: 'He extraído los datos de la factura.' } },
  'C-CLASIFICA': { tipo: 'chat', data: { prompt: 'Soy administrativa contable de un taller metálico. Clasifica estos gastos según el Plan General Contable español, en una tabla con la cuenta propuesta y el motivo. Si dudas, dímelo.\n1) Perfil de acero · 1.000 €\n2) Suministro eléctrico · 600 €\n3) Transporte de mercancías · 450 €\n4) Asesoramiento mensual · 300 €', tabla: { titulo: 'Propuesta de clasificación', cols: ['Gasto', 'Cuenta', 'Motivo'], filas: [['Perfil de acero', '601 Compras de materias primas', 'Material que se transforma'], ['Suministro eléctrico', '628 Suministros', 'Electricidad del taller'], ['Transporte de mercancías', '624 Transportes', 'Transporte contratado a terceros'], ['Asesoramiento mensual', '626 Servicios bancarios y similares', 'Servicio recurrente']] } } },
};

// ---- Ampliación: diario, mayor, conciliación a mano, envío a la gestoría y tipos de impuestos ----
const tabla = (titulo, cols, filas, extra = {}) => ({ tipo: 'tabla', data: { titulo, cols, filas, ...extra } });
const AS = ['Cuenta', 'Nombre', 'Debe', 'Haber'];

Object.assign(DOCS, {
  // Libro diario: varios asientos del trimestre (el número solo en la primera línea de cada asiento)
  'T-DIARIO-LIBRO': tabla('Libro diario · extracto del 3T 2026', ['Nº y fecha', 'Cta.', 'Nombre', 'Debe', 'Haber'], [
    ['1 · 08/07', '601', 'Compras de materias primas', 1000, ''],
    ['', '472', 'H.P. IVA soportado', 210, ''],
    ['', '400', 'Proveedores', '', 1210],
    ['2 · 14/07', '430', 'Clientes', 4840, ''],
    ['', '705', 'Prestaciones de servicios', '', 4000],
    ['', '477', 'H.P. IVA repercutido', '', 840],
    ['3 · 02/09', '572', 'Bancos', 4840, ''],
    ['', '430', 'Clientes', '', 4840],
    ['4 · 15/09', '626', 'Servicios bancarios y similares', 18, ''],
    ['', '572', 'Bancos', '', 18],
  ], { pie: ['', '', 'Sumas iguales', 10908, 10908], sub: '1: factura 2026/0412 · 2: factura 2026-031 · 3: cobro de la 2026-031 · 4: comisión del banco' }),
  'T-DIARIO-E2': tabla('Libro diario · asiento de la factura emitida 2026-032', AS, [['430', 'Clientes', 3025, ''], ['705', 'Prestaciones de servicios', '', 2500], ['477', 'H.P. IVA repercutido', '', 525]], { pie: ['', 'Sumas iguales', 3025, 3025] }),
  'T-DIARIO-R2-ERR': tabla('Libro diario · asiento de la factura E-88213 (con un fallo)', AS, [['628', 'Suministros', 600, ''], ['477', 'H.P. IVA repercutido', 126, ''], ['410', 'Acreedores por prestaciones de servicios', '', 726]], { pie: ['', 'Sumas iguales', 726, 726] }),
  'T-DIARIO-COM': tabla('Libro diario · comisión del banco (15/09)', AS, [['626', 'Servicios bancarios y similares', 18, ''], ['572', 'Bancos', '', 18]], { pie: ['', 'Sumas iguales', 18, 18] }),
  // Libro mayor
  'T-MAYOR-472': tabla('Libro mayor · cuenta 472 H.P. IVA soportado · 3T 2026', ['Fecha', 'Concepto', 'Debe', 'Haber', 'Saldo'], [
    ['08/07', 'Fra. 2026/0412 Suministros Industriales Demo', 210, '', 210],
    ['15/08', 'Fra. E-88213 Energía Ejemplo', 126, '', 336],
    ['02/09', 'Fra. T-2217 Transportes Demo', 94.5, '', 430.5],
    ['30/09', 'Fra. A-519 Asesoría Modelo', 63, '', 493.5],
  ], { sub: 'Saldo deudor: es IVA que se podrá deducir' }),
  'T-MAYOR-430': tabla('Libro mayor · cuenta 430 Clientes · 3T 2026', ['Fecha', 'Concepto', 'Debe', 'Haber', 'Saldo'], [
    ['14/07', 'Fra. 2026-031 Carrocerías Modelo', 4840, '', 4840],
    ['29/08', 'Fra. 2026-032 Maquinaria Ficticia', 3025, '', 7865],
    ['02/09', 'Cobro fra. 2026-031', '', 4840, 3025],
    ['12/09', 'Cobro fra. 2026-032', '', 3025, 0],
    ['18/09', 'Fra. 2026-033 Instalaciones Demo', 1815, '', 1815],
  ], { sub: 'Saldo deudor: lo que los clientes todavía deben' }),
  'T-MAYOR-572': tabla('Libro mayor · cuenta 572 Bancos · septiembre 2026 (según la contabilidad)', ['Fecha', 'Concepto', 'Debe', 'Haber', 'Saldo'], [
    ['01/09', 'Saldo inicial', 12500, '', 12500],
    ['02/09', 'Cobro fra. 2026-031', 4840, '', 17340],
    ['05/09', 'Pago fra. E-88213', '', 726, 16614],
    ['10/09', 'Pago fra. T-2217', '', 544.5, 16069.5],
    ['12/09', 'Cobro fra. 2026-032', 3025, '', 19094.5],
  ]),
  // Balance de comprobación (parcial) con un saldo mal calculado
  'T-BALANCE-ERR': tabla('Balance de sumas y saldos (parcial) · 30/09/2026', ['Cuenta', 'Nombre', 'Debe', 'Haber', 'Saldo'], [
    ['430', 'Clientes', 9680, 7865, 1815],
    ['472', 'H.P. IVA soportado', 493.5, 0, 493.5],
    ['477', 'H.P. IVA repercutido', 0, 1680, 1860],
    ['572', 'Bancos', 20365, 2538.4, 17826.6],
  ], { sub: 'Solo cuatro cuentas, para practicar. Saldo = Debe − Haber, o al revés si la cuenta es acreedora' }),
  // Conciliación bancaria hecha a mano
  'T-CONC': tabla('Conciliación bancaria · septiembre 2026', ['Concepto', 'Importe'], [
    ['Saldo contable (mayor de la cuenta 572)', 19094.5],
    ['Menos: comisión de mantenimiento (15/09), aún sin contabilizar', -18],
    ['Menos: pago de la fra. 2026/0412 (20/09), aún sin contabilizar', -1200],
    ['Menos: recibo servicios online (28/09), aún sin contabilizar', -49.9],
  ], { pie: ['Saldo según el extracto bancario', 17826.6] }),
  // Paquete para la gestoría
  'T-ENVIO': tabla('Carpeta del 3T 2026 preparada para la gestoría', ['Documento', 'Estado', 'Nota'], [
    ['Libro de facturas emitidas', 'Completo', 'Numeración 2026-031 a 2026-033 sin saltos'],
    ['Libro de facturas recibidas', 'Completo', 'Cuatro facturas, cada una con su PDF'],
    ['Extractos bancarios del trimestre', 'Incompleto', 'Solo septiembre: faltan julio y agosto'],
    ['Factura 2026-034', 'Con errores', 'Sin fecha y sin domicilio del cliente'],
    ['Factura rectificativa 2026-R-001', 'Completo', 'Serie propia; identifica la factura 2026-032'],
  ]),
  // Afirmaciones sobre tipos de impuestos
  'T-AFIRMACIONES': tabla('Afirmaciones sobre los impuestos', ['Afirmación'], [
    ['El IRPF es un impuesto directo que grava la renta de las personas físicas.'],
    ['El IVA es un impuesto directo.'],
    ['Una sociedad limitada paga el IRPF por sus beneficios.'],
    ['El IVA recae sobre el consumo.'],
    ['En el IRPF, la estimación directa es el método general de cálculo.'],
    ['Los tributos se dividen en tasas, contribuciones especiales e impuestos.'],
  ]),
});

Object.assign(DOCS, {
  'T-CUENTAS-R4': tabla('Cuentas del asiento de la factura A-519 (sin importes)', ['Cuenta', 'Nombre'], [['623', 'Servicios de profesionales independientes'], ['472', 'H.P. IVA soportado'], ['410', 'Acreedores por prestaciones de servicios']]),
  'T-GRUPOS': tabla('Los nueve grupos del cuadro de cuentas del PGC', ['Grupo', 'Nombre', 'Ejemplos del caso'], [
    ['1', 'Financiación básica', '100 Capital social'],
    ['2', 'Activo no corriente', '(no aparece en el caso)'],
    ['3', 'Existencias', '(no aparece en el caso)'],
    ['4', 'Acreedores y deudores por operaciones comerciales', '400 Proveedores · 410 Acreedores por prestaciones de servicios · 430 Clientes · 472 H.P. IVA soportado · 477 H.P. IVA repercutido · 4750 H.P. acreedora por IVA'],
    ['5', 'Cuentas financieras', '572 Bancos e instituciones de crédito c/c vista, euros'],
    ['6', 'Compras y gastos', '601 Compras de materias primas · 623 · 624 · 626 · 628 · 629'],
    ['7', 'Ventas e ingresos', '705 Prestaciones de servicios'],
    ['8', 'Gastos imputados al patrimonio neto', '(no aparece en el caso)'],
    ['9', 'Ingresos imputados al patrimonio neto', '(no aparece en el caso)'],
  ]),
  'T-NATURALEZA': tabla('Cómo se mueven las cuentas del caso', ['Cuenta', 'Se carga (Debe) cuando…', 'Se abona (Haber) cuando…'], [
    ['572 Bancos', 'entra dinero', 'sale dinero'],
    ['430 Clientes', 'se emite una venta', 'el cliente paga'],
    ['400 Proveedores · 410 Acreedores', 'se paga al proveedor', 'se recibe su factura'],
    ['472 IVA soportado', 'recibes una factura con IVA', 'se liquida el IVA'],
    ['477 IVA repercutido', 'se liquida el IVA', 'emites una factura con IVA'],
    ['6xx Compras y gastos', 'se compra o se gasta', 'se cierra el ejercicio'],
    ['7xx Ventas e ingresos', 'se cierra el ejercicio', 'se vende o se presta un servicio'],
  ]),
});

// Variantes sin la fila de totales, para los ejercicios de cálculo.
for (const k of ["T-EMITIDAS", "T-RECIBIDAS", "T-EXTRACTO"]) DOCS[k + "-S"] = { tipo: "tabla", data: { ...DOCS[k].data, pie: null } };
// Mayores sin la columna de saldo, para calcular el saldo a mano.
for (const k of ["T-MAYOR-430", "T-MAYOR-572"]) DOCS[k + "-S"] = { tipo: "tabla", data: { ...DOCS[k].data, sub: undefined, cols: DOCS[k].data.cols.slice(0, 4), filas: DOCS[k].data.filas.map((r) => r.slice(0, 4)) } };

export const CASO = { EMPRESA, RESUMEN, SALDO_FINAL };
