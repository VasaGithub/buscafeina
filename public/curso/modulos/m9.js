export default {
  id: 'm9',
  title: 'Tipos de impuestos y regímenes',
  minutes: 30,
  lead: 'Antes de contabilizar conviene saber qué impuestos existen, en qué se diferencian (directos, indirectos) y qué significan palabras como «módulos», «régimen general» o «estimación directa».',
  sections: [
    {
      h: 'Tributos: tasas, contribuciones especiales e impuestos',
      html: `<p>La Ley General Tributaria (artículo 2) llama <b>tributos</b> a los ingresos públicos que exige una Administración y los clasifica en tres tipos:</p>
<ul>
<li><b>Tasas:</b> se pagan por usar un bien público o recibir un servicio público que te afecta de forma particular (por ejemplo, una licencia o una tasa de basuras).</li>
<li><b>Contribuciones especiales:</b> se pagan cuando una obra pública te beneficia o aumenta el valor de tus bienes.</li>
<li><b>Impuestos:</b> se pagan por tener o ganar dinero, o por consumir, sin recibir nada a cambio en concreto. Son los que más aparecen en este curso.</li>
</ul>`,
    },
    {
      h: 'Impuestos directos e indirectos',
      html: `<p>Los <b>impuestos directos</b> gravan la renta o la riqueza de quien los paga. Los <b>indirectos</b> gravan el gasto o el consumo. Las leyes de cada impuesto lo dicen en su primer artículo:</p>
<table class="tabla">
<tr><th>Impuesto</th><th>Qué dice su ley</th><th>Quién lo paga</th></tr>
<tr><td>IRPF</td><td>Tributo personal y directo que grava la renta de las personas físicas (artículo 1)</td><td>Personas físicas, incluidos los autónomos</td></tr>
<tr><td>Impuesto sobre Sociedades</td><td>Tributo directo y personal que grava la renta de las sociedades y otras entidades (artículo 1)</td><td>Sociedades (S.L., S.A.…)</td></tr>
<tr><td>IVA</td><td>Tributo de naturaleza indirecta que recae sobre el consumo (artículo 1)</td><td>Lo soporta el consumidor final. La empresa lo cobra y lo ingresa en Hacienda</td></tr>
</table>
<p>Por eso el <b>IVA no es un coste</b> para la empresa: cobra IVA a sus clientes y descuenta el que ha pagado a sus proveedores (módulo 7).</p>`,
    },
    {
      h: 'IRPF de una actividad: estimación directa, objetiva e indirecta',
      html: `<p>Para calcular el rendimiento de una actividad económica, el IRPF (artículo 16) prevé:</p>
<ul>
<li><b>Estimación directa:</b> es el método general. Se calcula a partir de los ingresos y gastos reales, y tiene dos modalidades, <b>normal</b> y <b>simplificada</b>.</li>
<li><b>Estimación objetiva</b> (lo que se conoce habitualmente como <b>módulos</b>): para determinadas actividades, el rendimiento se calcula con parámetros fijados por norma y no con los gastos reales.</li>
<li><b>Estimación indirecta:</b> es la que aplica la Administración cuando no puede determinar el rendimiento por otras vías, conforme a la Ley General Tributaria.</li>
</ul>
<p>Los requisitos y los límites para estar en módulos cambian de un año a otro, así que aquí no se citan cifras: consúltalos siempre en la Agencia Tributaria.</p>`,
    },
    {
      h: 'Regímenes del IVA: general, simplificado y especiales',
      html: `<p>El IVA se aplica por defecto en el <b>régimen general</b>: se repercute IVA en las ventas, se deduce el soportado y se liquida la diferencia, como en el caso del curso. Además existen <b>regímenes especiales</b>. La Ley del IVA (artículo 120) enumera estos:</p>
<ol>
<li>Régimen simplificado.</li>
<li>Régimen especial de la agricultura, ganadería y pesca.</li>
<li>Bienes usados, objetos de arte, antigüedades y objetos de colección.</li>
<li>Oro de inversión.</li>
<li>Agencias de viajes.</li>
<li>Recargo de equivalencia.</li>
<li>Ventas a distancia y determinadas entregas interiores y prestaciones de servicios.</li>
<li>Grupo de entidades.</li>
<li>Criterio de caja.</li>
<li>Declaración anual para pequeños empresarios y profesionales.</li>
</ol>
<p>En general son <b>voluntarios</b>, con alguna excepción que fija la ley. Dos de ellos conviene reconocerlos: el <b>régimen simplificado</b> (también llamado «módulos» del IVA, porque las cuotas se calculan con índices y módulos fijados por norma, artículo 123) y el <b>recargo de equivalencia</b> (para comerciantes minoristas: el IVA se paga mediante un recargo que repercute su proveedor, artículo 154).</p>`,
    },
    {
      h: 'Qué toca a la empresa del caso',
      html: `<p>Talleres Ejemplo Anoia, S.L. es una sociedad. En el caso del curso (ficticio) damos por hecho que tributa así:</p>
<ul>
<li><b>Impuesto sobre Sociedades</b> por sus beneficios (modelos 200 y 202, módulo 1).</li>
<li><b>IVA en régimen general</b>, con el modelo 303 trimestral (módulo 7).</li>
<li><b>Retenciones de IRPF</b> sobre nóminas y facturas de profesionales, que declara con el modelo 111.</li>
</ul>
<p>Un autónomo persona física pagaría IRPF en lugar de Sociedades, y podría estar en estimación directa o en módulos según su actividad. Qué le corresponde a cada empresa real lo decide su situación concreta: es una pregunta para la gestoría o para la Agencia Tributaria.</p>`,
    },
  ],
  practicas: [
    {
      id: 'p1',
      tipo: 'marcar',
      titulo: 'Detecta las afirmaciones falsas',
      enunciado: 'Pulsa las afirmaciones que sean FALSAS y comprueba.',
      docs: ['T-AFIRMACIONES'],
      correctas: ['row-1', 'row-2'],
      why: 'El <b>IVA es indirecto</b> (recae sobre el consumo), no directo. Y una <b>S.L. paga Impuesto sobre Sociedades</b>, no IRPF: el IRPF es de las personas físicas.',
    },
  ],
  example: {
    html: `<p>Una carpintería de una persona física que vende al público y una S.L. que fabrica estructuras: las dos cobran IVA a sus clientes, pero la persona física paga <b>IRPF</b> por sus beneficios y la S.L. paga <b>Impuesto sobre Sociedades</b>. Las dos son impuestos directos, y el IVA, indirecto, afecta a las dos por igual.</p>`,
  },
  quiz: [
    {
      q: '¿Qué tres tipos de tributos distingue la Ley General Tributaria?',
      options: ['Tasas, contribuciones especiales e impuestos', 'Directos, indirectos y mixtos', 'Estatales, autonómicos y locales', 'Retenciones, ingresos y devoluciones'],
      answer: 0,
      why: 'El artículo 2 de la Ley General Tributaria clasifica los tributos en tasas, contribuciones especiales e impuestos.',
    },
    {
      q: '¿Cuál de estos impuestos es indirecto y recae sobre el consumo?',
      options: ['IRPF', 'Impuesto sobre Sociedades', 'IVA', 'Ninguno'],
      answer: 2,
      why: 'La Ley del IVA lo define como tributo de naturaleza indirecta que recae sobre el consumo. El IRPF y Sociedades son directos.',
    },
    {
      q: '¿Qué se conoce habitualmente como «módulos» en el IRPF?',
      options: ['La estimación directa normal', 'La estimación objetiva', 'La estimación indirecta', 'El recargo de equivalencia'],
      answer: 1,
      why: 'En el IRPF, la estimación objetiva calcula el rendimiento con parámetros fijados por norma. La directa, en cambio, parte de los ingresos y gastos reales.',
    },
    {
      q: '¿Cuál es el régimen del IVA que se aplica por defecto?',
      options: ['Régimen simplificado', 'Recargo de equivalencia', 'Régimen general', 'Criterio de caja'],
      answer: 2,
      why: 'El régimen general es el ordinario. Los regímenes especiales (simplificado, recargo de equivalencia, criterio de caja…) son, en general, voluntarios, con las excepciones que fija la ley.',
    },
  ],
  sources: [
    { label: 'BOE · Ley General Tributaria (Ley 58/2003): artículo 2', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186', checked: '2026-12-09' },
    { label: 'BOE · Ley del IVA (Ley 37/1992): artículos 1, 120, 123 y 154', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', checked: '2026-12-09' },
    { label: 'BOE · Ley del IRPF (Ley 35/2006): artículos 1 y 16', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764', checked: '2026-12-09' },
    { label: 'BOE · Ley del Impuesto sobre Sociedades (Ley 27/2014): artículo 1', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328', checked: '2026-12-09' },
  ],
};
