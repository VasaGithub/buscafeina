export default {
  id: 'm5',
  title: 'IA + Excel',
  minutes: 35,
  lead: 'Ya dominas Excel. La IA no lo sustituye: te ayuda a escribir fórmulas más rápido, a limpiar datos y a montar conciliaciones, y tú compruebas el resultado.',
  sections: [
    {
      h: 'Para qué usarla en Excel',
      html: `<ul>
<li><b>Escribir fórmulas</b>: describes lo que quieres y te propone la fórmula, por ejemplo con <b>BUSCARX</b> o <b>SUMAR.SI.CONJUNTO</b>.</li>
<li><b>Explicar una fórmula heredada</b>: pegas una fórmula larga de otra persona y te la explica por partes.</li>
<li><b>Limpiar datos</b>: espacios sobrantes, fechas en texto, mayúsculas mezcladas, importes con símbolos.</li>
<li><b>Diseñar la conciliación</b>: cómo cruzar el extracto bancario con el mayor de proveedores.</li>
</ul>`,
    },
    {
      h: 'Cómo pedirlo bien',
      html: `<blockquote>Tengo una hoja «Banco» con columnas A (fecha), B (concepto) y C (importe), y otra «Mayor» con A (fecha), B (factura) y C (importe). Quiero marcar en «Banco» qué movimientos tienen un importe igual en «Mayor». Dame una fórmula para Excel en español y explica cada parte.</blockquote>
<p>Indica siempre <b>el nombre de las hojas, las columnas y el idioma de Excel</b>. Y pide que te explique la fórmula: así sabes qué hace antes de usarla.</p>`,
    },
    {
      h: 'Verifica siempre',
      html: `<ul>
<li>Prueba la fórmula con <b>3 casos que ya conoces</b> el resultado.</li>
<li>Usa un <b>total de control</b>: la suma de lo conciliado más lo pendiente debe igualar el total.</li>
<li>Trabaja con <b>datos ficticios o anonimizados</b> al pedir ayuda a una herramienta externa.</li>
</ul>`,
    },
  ],
  example: {
    html: `<p>Pides ayuda para sumar las facturas de un proveedor en un trimestre. La IA propone <code>=SUMAR.SI.CONJUNTO(C:C;A:A;"Proveedor X";B:B;"&gt;="&amp;F1;B:B;"&lt;="&amp;F2)</code>. Antes de usarla compruebas con un proveedor del que sabes el total. Coincide, así que la aplicas al resto.</p>`,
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
  ],
  sources: [],
};
