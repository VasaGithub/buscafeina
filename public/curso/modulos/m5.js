export default {
  id: 'm5',
  title: 'IA + Excel: la conciliación bancaria',
  minutes: 40,
  lead: 'Ya dominas Excel. La IA no lo sustituye: te ayuda a escribir fórmulas más rápido, a limpiar datos y a montar una conciliación, y tú compruebas el resultado. Lo veremos con el extracto del banco del caso.',
  sections: [
    {
      h: 'Para qué usarla en Excel',
      html: `<ul>
<li><b>Escribir fórmulas</b>: describes lo que quieres y te propone la fórmula, por ejemplo con <b>BUSCARX</b> o <b>SUMAR.SI.CONJUNTO</b>.</li>
<li><b>Explicar una fórmula heredada</b>: pegas una fórmula larga de otra persona y te la explica por partes.</li>
<li><b>Limpiar datos</b>: espacios sobrantes, fechas en texto, mayúsculas mezcladas, importes con símbolos.</li>
<li><b>Diseñar la conciliación</b>: cómo cruzar el extracto bancario con las facturas.</li>
</ul>`,
    },
    {
      h: 'El caso: el extracto de septiembre',
      html: `<p>Este es el extracto bancario de la empresa. Conciliar es comprobar que <b>cada movimiento del banco tiene su factura</b> y que las diferencias están explicadas.</p>
<div class="docslot" data-doc="T-EXTRACTO"></div>
<p>Y estos son los totales de las facturas del trimestre con los que hay que cruzarlo (cobros de clientes y pagos a proveedores):</p>
<div class="docslot" data-doc="T-EMITIDAS"></div>
<div class="docslot" data-doc="T-RECIBIDAS"></div>`,
    },
    {
      h: 'Cómo pedirlo bien',
      html: `<blockquote>Tengo una hoja «Banco» con columnas A (fecha), B (concepto) y C (importe), y otra hoja «Facturas» con A (número), B (fecha), C (tercero) y D (total). Quiero escribir en la columna D de «Banco» el número de factura cuyo total coincide con el importe del movimiento (sin signo). Si no hay coincidencia, que ponga «SIN COINCIDENCIA». Dame una fórmula para Excel en español y explica cada parte.</blockquote>
<p>Una respuesta razonable sería esta fórmula, en la celda D2 y copiada hacia abajo:</p>
<p><code>=BUSCARX(ABS(C2);Facturas!D:D;Facturas!A:A;"SIN COINCIDENCIA")</code></p>
<p>Indica siempre <b>el nombre de las hojas, las columnas y el idioma de Excel</b>. Y pide que te explique la fórmula: <code>ABS</code> quita el signo, y el último dato es lo que muestra cuando no encuentra nada.</p>
<p class="aviso"><b>Cuidado:</b> si dos facturas tienen exactamente el mismo total, BUSCARX devuelve la primera. Una coincidencia de importe no demuestra que sea la factura correcta: revisa también el tercero y la fecha.</p>`,
    },
    {
      h: 'Verifica siempre',
      html: `<ul>
<li>Prueba la fórmula con <b>3 casos que ya conoces</b> el resultado.</li>
<li>Usa un <b>total de control</b>: saldo inicial más todos los movimientos debe dar el saldo final del banco.</li>
<li>Trabaja con <b>datos ficticios o anonimizados</b> al pedir ayuda a una herramienta externa.</li>
</ul>`,
    },
  ],
  practicas: [
    {
      id: 'p1',
      tipo: 'marcar',
      titulo: 'Detecta los movimientos que no cuadran',
      enunciado: 'Compara el extracto con las facturas (cobros: E1, E2; pagos: R1 a R4). Pulsa los movimientos que NO coinciden exactamente con ninguna factura y comprueba.',
      docs: ['T-EXTRACTO-S'],
      correctas: ['row-4', 'row-5', 'row-6'],
      why: 'Tres movimientos requieren atención: la <b>comisión de 18,00 €</b> (no hay factura: es un cargo del banco, se contabiliza como servicio bancario), el <b>pago de 1.200,00 €</b> a Suministros Industriales (la factura era de 1.210,00 €: <b>faltan 10,00 €</b> por pagar o hay un error) y el <b>recibo de 49,90 €</b> sin factura. Los otros cuatro cuadran exactamente.',
    },
    {
      id: 'p2',
      tipo: 'numero',
      titulo: 'Total de control: saldo final',
      enunciado: 'El saldo inicial era 12.500,00 €. Suma todos los movimientos del extracto. ¿Cuál es el saldo final del banco, en euros?',
      docs: ['T-EXTRACTO-S'],
      answer: 17826.6,
      why: '12.500,00 + 4.840,00 − 726,00 − 544,50 + 3.025,00 − 18,00 − 1.200,00 − 49,90 = <b>17.826,60 €</b>. Si tu hoja da otro saldo, hay un error en la fórmula o en los datos.',
    },
  ],
  example: {
    html: `<p><b>Flujo de trabajo:</b> 1) copia el extracto y las facturas a Excel; 2) pide la fórmula a la IA con datos ficticios; 3) pruébala con tus datos reales en tu equipo; 4) comprueba el total de control; 5) revisa a mano las filas «SIN COINCIDENCIA», que son las que de verdad importan.</p>`,
  },
  quiz: [
    {
      q: '¿Qué función de Excel suma importes que cumplen varias condiciones a la vez (proveedor y rango de fechas)?',
      options: ['SUMAR.SI.CONJUNTO', 'BUSCARX', 'CONTAR.BLANCO', 'SI.ERROR'],
      answer: 0,
      why: 'SUMAR.SI.CONJUNTO permite varias condiciones. BUSCARX localiza un valor en otra tabla, y SI.ERROR gestiona errores.',
    },
    {
      q: 'La IA te propone una fórmula larga. ¿Cuál es el mejor paso antes de aplicarla a toda la hoja?',
      options: ['Aplicarla y revisar si algo falla', 'Probarla con unos casos cuyo resultado ya conoces y comparar totales de control', 'Preguntarle si está segura', 'Copiarla en todas las columnas'],
      answer: 1,
      why: 'Una prueba con resultados conocidos y un total de control detectan errores antes de que se propaguen.',
    },
    {
      q: 'Para pedir ayuda con una conciliación a una herramienta de IA externa, ¿qué datos usas?',
      options: ['Los reales, para que sea más exacta', 'Ficticios o anonimizados, con la misma estructura', 'Solo los NIF', 'Los de un cliente que no se enterará'],
      answer: 1,
      why: 'Con datos ficticios obtienes la misma fórmula sin exponer información de clientes, proveedores o empleados.',
    },
    {
      q: 'BUSCARX te marca una factura porque coincide el importe. ¿Es prueba suficiente de que es la factura correcta?',
      options: ['Sí, el importe es único', 'No: puede haber dos facturas con el mismo total; hay que mirar también tercero y fecha', 'Sí, si el banco lo confirma', 'No, nunca se puede conciliar por importe'],
      answer: 1,
      why: 'Dos facturas con el mismo total son más habituales de lo que parece. La coincidencia de importe es una pista, no una prueba.',
    },
  ],
  sources: [],
};
