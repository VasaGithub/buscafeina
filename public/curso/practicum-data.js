// Datos comunes de las prácticas: plan de cuentas (nombres del PGC, Real Decreto 1514/2007), ayudas «?» y utilidades.
// Todo lo demás (empresas, documentos, tareas) está en escenarios/.

export const PLAN = [["100","Capital social"],["129","Resultado del ejercicio"],["170","Deudas a largo plazo con entidades de crédito"],["217","Equipos para procesos de información"],["400","Proveedores"],["410","Acreedores por prestaciones de servicios"],["430","Clientes"],["438","Anticipos de clientes"],["4700","Hacienda Pública, deudora por IVA"],["4750","Hacienda Pública, acreedora por IVA"],["472","Hacienda Pública, IVA soportado"],["477","Hacienda Pública, IVA repercutido"],["520","Deudas a corto plazo con entidades de crédito"],["570","Caja, euros"],["572","Bancos e instituciones de crédito c/c vista, euros"],["600","Compras de mercaderías"],["601","Compras de materias primas"],["606","Descuentos sobre compras por pronto pago"],["608","Devoluciones de compras y operaciones similares"],["621","Arrendamientos y cánones"],["622","Reparaciones y conservación"],["623","Servicios de profesionales independientes"],["624","Transportes"],["625","Primas de seguros"],["626","Servicios bancarios y similares"],["627","Publicidad, propaganda y relaciones públicas"],["628","Suministros"],["629","Otros servicios"],["631","Otros tributos"],["662","Intereses de deudas"],["700","Ventas de mercaderías"],["705","Prestaciones de servicios"]];
export const nombreCuenta = (n) => PLAN.find((c) => c[0] === n)?.[1] || '';
export const cuentasDe = (numeros) => PLAN.filter((c) => numeros.includes(c[0]));

/** Un movimiento del extracto bancario, como documento adjunto. */
export const movDoc = (fecha, concepto, importe, banco = 'Cuenta ES00 0000 0000 0000 0000 0000 (ficticia)') => ({
  tipo: 'tabla',
  data: { titulo: 'Extracto bancario · un movimiento', sub: banco, cols: ['Fecha', 'Concepto', 'Importe'], filas: [[fecha, concepto, importe]] },
});

// Ayudas «?» válidas para todas las empresas. Cada empresa puede añadir las suyas.
export const AYUDA = {
  "4750": [
    "Cuenta 4750",
    "Hacienda Pública, acreedora por IVA. Recoge lo que la empresa debe ingresar por IVA al terminar el periodo. Se cancela al pagar (Debe 4750, Haber 572)."
  ],
  "bandeja": [
    "El entorno de trabajo",
    "Simula la oficina de una empresa. En <b>Correo</b> te llegan los encargos de tus compañeros, del banco y de la gestoría, con sus documentos adjuntos. En <b>Archivo</b> están todos los documentos. Lo que contabilizas aparece solo en <b>Diario</b>, <b>Mayor</b> y <b>Balance</b>. En el <b>Manual</b> tienes las cuentas y las reglas de la casa."
  ],
  "libros": [
    "Diario, mayor y balance",
    "No tienes que copiar nada: cada asiento que haces correctamente se anota solo en el <b>Diario</b> (por fechas), se pasa al <b>Mayor</b> (por cuentas) y suma en el <b>Balance</b>. Úsalos para comprobar saldos."
  ],
  "fecha": [
    "Fecha del asiento",
    "Usa la fecha del documento (la de la factura o la del movimiento del banco), con el formato día/mes, por ejemplo 02/09. El asiento va al periodo al que corresponde."
  ],
  "concepto": [
    "Concepto",
    "Una frase corta que explique el asiento y permita encontrarlo: por ejemplo «Fra. T-2217 Transportes Serra». No se corrige: sirve para que cualquiera lo entienda."
  ],
  "cuenta": [
    "Cuenta",
    "Escribe el número de la cuenta (por ejemplo 572) o empieza a escribir su nombre y elige de la lista. El primer dígito indica el grupo: 1 = financiación, 2 = inmovilizado, 4 = deudores y acreedores, 5 = cuentas financieras, 6 = gastos, 7 = ingresos. En el «Manual» ves las cuentas disponibles de esta empresa."
  ],
  "debe": [
    "Debe",
    "Columna izquierda del asiento. En el PGC, anotar en el Debe se llama «cargar». Aumentan en el Debe: bancos, clientes, IVA soportado y los gastos. Disminuyen en el Debe: las deudas."
  ],
  "haber": [
    "Haber",
    "Columna derecha del asiento. Anotar en el Haber se llama «abonar». Aumentan en el Haber: las deudas (proveedores, acreedores, IVA repercutido, Hacienda) y los ingresos. Disminuyen en el Haber: bancos y clientes."
  ],
  "cuadre": [
    "Que el asiento cuadre",
    "La suma del Debe tiene que ser igual a la suma del Haber. Si no cuadra, falta o sobra una línea o hay un importe mal. Lo verás en verde («cuadra») o en rojo («no cuadra») mientras escribes."
  ],
  "anadir": [
    "Añadir líneas",
    "Un asiento puede tener las líneas que necesite. Una factura recibida suele tener tres: el gasto, el IVA y la deuda. Un cobro, dos. Si te sobra una fila vacía, no pasa nada: se ignora."
  ],
  "pistas": [
    "Pistas",
    "Si te atascas, pide una pista: son tres, de menos a más. Usarlas no te penaliza, pero mejor intenta primero con lo que sabes y consulta el «Manual»."
  ],
  "solucion": [
    "Ver la solución",
    "Aparece tras dos intentos fallidos. El asiento se contabiliza con la solución para que el resto de la práctica siga cuadrando, y la tarea queda marcada «con ayuda». Léela con calma y trata de entender por qué."
  ],
  "doc-recibida": [
    "Factura recibida",
    "Es la factura que te manda un proveedor por lo que compras. Mira la fecha, el proveedor, la base, el IVA y el total. Genera un gasto, IVA soportado y una deuda."
  ],
  "doc-emitida": [
    "Factura emitida",
    "Es la factura que tu empresa envía a un cliente. Genera un ingreso, IVA repercutido y un derecho de cobro (cuenta de clientes)."
  ],
  "doc-extracto": [
    "Extracto bancario",
    "Lista de los movimientos de la cuenta del banco. Los importes positivos son cobros (entra dinero) y los negativos son pagos (sale dinero). Cada movimiento debe tener su asiento."
  ],
  "iva-soportado": [
    "IVA soportado",
    "El IVA que has pagado en las facturas de tus proveedores. Se anota en la cuenta 472 (Debe) y se podrá deducir del IVA que cobras a tus clientes."
  ],
  "iva-repercutido": [
    "IVA repercutido",
    "El IVA que cobras a tus clientes en tus facturas. Se anota en la cuenta 477 (Haber) y se ingresa en Hacienda al liquidar, restando el soportado."
  ],
  "bien-servicio": [
    "¿400 o 410?",
    "Si te venden un <b>bien o material</b> (acero, mercancías), la deuda va a la 400 Proveedores. Si te prestan un <b>servicio</b> (transporte, asesoría, electricidad), va a la 410 Acreedores por prestaciones de servicios."
  ],
  "cobro": [
    "Un cobro",
    "Cuando un cliente paga: aumenta el banco (Debe 572) y desaparece la deuda del cliente (Haber 430). El ingreso y el IVA ya se contabilizaron al emitir la factura."
  ],
  "pago": [
    "Un pago",
    "Cuando pagas a un proveedor o acreedor: desaparece tu deuda (Debe 400 o 410) y sale dinero del banco (Haber 572). El gasto y el IVA ya se contabilizaron al recibir la factura."
  ],
  "comision": [
    "Gastos del banco",
    "Comisiones e intereses que cobra el banco no vienen con factura de proveedor: se contabilizan desde el extracto. Gasto en 626 «Servicios bancarios y similares» al Debe, y banco al Haber."
  ],
  "parcial": [
    "Pago parcial",
    "Se contabiliza lo realmente pagado, nunca lo que «debería» ser. La diferencia queda en la cuenta del proveedor hasta que se aclare (descuento, error o resto pendiente)."
  ],
  "sin-factura": [
    "Gasto sin factura",
    "Para deducir el IVA hace falta el documento justificativo (la factura). Mientras no lo tengas, se anota el gasto y se reclama la factura. Cuando llegue, se corrige el asiento."
  ],
  "conciliacion": [
    "Conciliación bancaria",
    "Comparar el saldo del mayor de la cuenta 572 con el del extracto. Si no coinciden, hay un movimiento sin contabilizar o mal anotado. Si coincide, la conciliación está hecha."
  ],
  "liquidacion": [
    "Liquidación del IVA",
    "Cada trimestre se compara el IVA repercutido (477) con el soportado (472). Para cerrar las cuentas se cancelan las dos por sus saldos y la diferencia va a Hacienda: 4750 si hay que ingresar, 4700 si sale a compensar o devolver."
  ],
  "balance": [
    "Balance de comprobación",
    "Lista de todas las cuentas con la suma de su Debe, la suma de su Haber y su saldo. El total del Debe tiene que igualar al del Haber: es la prueba de que la partida doble se ha respetado."
  ],
  "apertura": [
    "Saldos iniciales",
    "Es lo que la empresa ya tenía contabilizado antes de empezar septiembre: el banco, lo que debían los clientes, las facturas anteriores, etc. Sirve de punto de partida para los saldos."
  ],
  "ticket": [
    "Ticket o factura simplificada",
    "En una tienda se suele dar un ticket (factura simplificada) con el importe <b>IVA incluido</b>. Para contabilizar hay que separar: base = total ÷ 1,21 y cuota = total − base. Con 605 €: base 500 € y IVA 105 €."
  ],
  "caja": [
    "La caja",
    "La cuenta 570 «Caja, euros» es el dinero en efectivo de la empresa. Una venta cobrada en efectivo aumenta la caja (Debe 570). Llevar el dinero al banco no es un ingreso: solo pasa de una cuenta a otra (Debe 572, Haber 570)."
  ],
  "devolucion": [
    "Devolución de mercancía",
    "Si devuelves mercancía al proveedor, él te manda una <b>factura rectificativa</b> (abono). Se cancela la deuda (Debe 400), se anula la compra (Haber 608 «Devoluciones de compras», o directamente 600) y se anula el IVA soportado (Haber 472). Hay dos formas válidas de anotar la compra anulada: 608 es la que recomienda el PGC y 600 también se acepta en esta práctica."
  ],
  "descuento": [
    "Descuento por pronto pago",
    "Si el proveedor te hace un descuento por pagar antes, la base de la compra baja y su IVA también (art. 80.Uno.2.º de la Ley del IVA: descuentos posteriores, debidamente justificados). Se anota el descuento en 606 «Descuentos sobre compras por pronto pago» (Haber) y el IVA soportado se reduce (472 al Haber)."
  ],
  "inmovilizado": [
    "Inmovilizado",
    "Lo que la empresa compra para usar durante varios años (un ordenador, una máquina) no es un gasto del mes: se anota como inmovilizado (grupo 2). Un ordenador va a 217 «Equipos para procesos de información». Su desgaste se reparte después con la amortización, que se hace al cierre y no se practica aquí."
  ],
  "tpv": [
    "Cobros con tarjeta (TPV)",
    "El banco ingresa lo cobrado con tarjeta restando su comisión. En contabilidad la venta se anota completa (con su IVA) y la comisión es un gasto bancario (626). Por eso el ingreso en el banco es menor que la venta."
  ],
  "duplicada": [
    "Facturas duplicadas",
    "A veces el proveedor manda la misma factura dos veces. Se contabiliza una sola vez y se avisa al proveedor para que anule la duplicada: si se anotan las dos, la deuda y el IVA salen duplicados."
  ],
  "arqueo": [
    "Arqueo de caja",
    "Contar el dinero que hay físicamente y compararlo con el saldo de la cuenta 570. Si no coinciden, hay un error o una falta que investigar antes de regularizar la diferencia."
  ],
  "compensar": [
    "IVA a compensar",
    "Si el IVA soportado (472) es mayor que el repercutido (477), no hay nada que ingresar: la diferencia es un derecho frente a Hacienda y se anota en 4700 «Hacienda Pública, deudora por IVA» (Debe). Se puede compensar en declaraciones siguientes o pedir su devolución en los casos y plazos que fija la norma; lo decide la gestoría."
  ],
  "anticipo": [
    "Anticipo de clientes",
    "Cuando el cliente paga antes de que hagas el trabajo, el dinero entra pero todavía no es un ingreso: se anota en 438 «Anticipos de clientes» (Haber). El IVA de un pago anticipado se devenga en el momento del cobro por lo cobrado (art. 75.Dos de la Ley del IVA), así que se factura y se anota ya el IVA repercutido (477)."
  ],
  "factura-final": [
    "Factura final con anticipo",
    "Al terminar el trabajo se factura el total (base y IVA completos) y se descuenta lo ya cobrado. Se cancela el anticipo (Debe 438), el cliente debe solo el resto (Debe 430), el ingreso se reconoce por la base total (Haber 705) y el IVA repercutido que se anota ahora es el total menos el ya anotado en el anticipo."
  ],
  "seguro": [
    "Seguros",
    "Las operaciones de seguro están <b>exentas de IVA</b> (art. 20.Uno.16.º de la Ley del IVA): el recibo no lleva IVA y, por tanto, no hay IVA soportado que anotar. El gasto va a 625 «Primas de seguros»."
  ],
  "prestamo": [
    "Cuota de un préstamo",
    "Cada cuota tiene dos partes: la que devuelve el capital (reduce la deuda, Debe 520 o 170) y los intereses (gasto financiero, Debe 662). Los intereses de préstamos están exentos de IVA (art. 20.Uno.18.º de la Ley del IVA). Sale dinero del banco por el total (Haber 572)."
  ],
  "tributo": [
    "Tasas e impuestos locales",
    "Una tasa o impuesto municipal (basuras, IBI...) no lleva IVA ni es una factura de proveedor. Se anota en 631 «Otros tributos» (Debe) y sale del banco (Haber 572)."
  ],
  "iva-resultado": [
    "¿A ingresar o a compensar?",
    "Si el repercutido (477) es mayor que el soportado (472), sale a ingresar: 4750 al Haber. Si el soportado es mayor, sale a compensar: 4700 al Debe. Lo comprobarás en el mayor antes de hacer el asiento."
  ],
  "decision": [
    "Decisiones",
    "No todo en contabilidad es poner cifras: a veces hay que decidir qué hacer con un documento (corregirlo, reclamarlo, no registrarlo). Piensa qué dice la norma y qué consecuencias tiene cada opción."
  ],
  "excel-formula": ["Fórmulas en la hoja","Una fórmula empieza siempre por <b>=</b>. Puedes sumar (+), restar (-), multiplicar (*) y dividir (/), y usar celdas: <b>=C2*0,21</b> multiplica por 0,21 lo que haya en C2. Los decimales van con coma. Si cambias C2, el resultado se recalcula solo: por eso en una hoja <b>no se escriben los resultados a mano</b>."],
  "excel-suma": ["SUMA","<b>=SUMA(C2:C5)</b> suma todas las celdas desde C2 hasta C5. Los dos puntos significan «desde … hasta». Entre argumentos se usa el punto y coma (;)."],
  "excel-si": ["SI","<b>=SI(condición; si se cumple; si no)</b>. Por ejemplo <b>=SI(E2>5;\"Sí\";\"No\")</b> escribe Sí cuando E2 es mayor que 5 y No en caso contrario. Los textos van entre comillas."],
  "excel-redondear": ["REDONDEAR","<b>=REDONDEAR(número; decimales)</b> redondea. Con dinero se usan 2 decimales: <b>=REDONDEAR(B2*0,005;2)</b>. Sin redondear, los céntimos se acumulan y los totales pueden descuadrar."],
  "excel-sumarsi": ["SUMAR.SI","<b>=SUMAR.SI(rango; criterio; rango_suma)</b> suma solo las filas que cumplen el criterio. Ejemplo: <b>=SUMAR.SI(A2:A7;\"Repercutido\";B2:B7)</b> suma de la columna B las filas donde la A pone Repercutido."]
};
