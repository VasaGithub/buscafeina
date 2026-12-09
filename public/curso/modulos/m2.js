export default {
  id: 'm2',
  title: 'Verifactu y factura electrónica',
  minutes: 30,
  lead: 'Dos cosas que se confunden mucho y que cambian cómo se emiten y se guardan las facturas. Aquí tienes qué es cada una y en qué punto está el calendario.',
  sections: [
    {
      h: 'No son lo mismo',
      html: `<ul>
<li><b>Verifactu</b>: regula los <b>programas de facturación</b>. Obliga a que el software registre las facturas de forma íntegra, trazable e inalterable. Su base es el Real Decreto 1007/2023.</li>
<li><b>Factura electrónica obligatoria entre empresas</b>: regula el <b>formato y el envío</b> de la factura entre empresarios y profesionales. Su desarrollo es el Real Decreto 238/2026.</li>
</ul>
<p>Si en una entrevista distingues ambas, ya destacas: una habla del software que usas y la otra de cómo viaja la factura.</p>`,
    },
    {
      h: 'El calendario: qué dice el BOE',
      html: `<p>El <b>Real Decreto-ley 43/2026, de 24 de noviembre</b> (BOE del 25 de noviembre de 2026) aplaza la fecha límite para adaptar los sistemas de facturación a Verifactu. La nueva fecha límite <b>coincide con el último plazo</b> previsto en el Real Decreto 238/2026 para la factura electrónica obligatoria del resto de empresarios y profesionales.</p>
<p>Las fechas que se manejaban antes (1 de enero de 2027 para sociedades y 1 de julio de 2027 para el resto) han quedado <b>sustituidas</b> por este cambio.</p>
<p class="aviso">Algunas webs ya publican una fecha concreta de 2028. El texto del BOE que hemos revisado no la indica, así que no la damos por oficial. Antes de decírsela a una empresa, compruébala en el BOE o en la AEAT.</p>`,
    },
    {
      h: 'Qué puedes hacer ya',
      html: `<ul>
<li>Pregunta al proveedor de tu programa (por ejemplo, tu ERP) cómo y cuándo se adaptará.</li>
<li>Entiende los conceptos: <b>registro de facturación</b>, <b>trazabilidad</b> y <b>no poder modificar</b> una factura emitida sin dejar rastro.</li>
<li>Prepara un procedimiento para las <b>facturas rectificativas</b>: se corrigen con otra factura, no borrando la original.</li>
</ul>`,
    },
  ],
  example: {
    html: `<p>Una empresa descubre que facturó 100 € de más a un cliente. <b>Antes</b> algunos programas permitían editar la factura. <b>Con Verifactu</b> la factura original no se toca: se emite una <b>factura rectificativa</b> y ambas quedan registradas.</p>`,
  },
  quiz: [
    {
      q: '¿Qué norma establece los requisitos de los programas de facturación (Verifactu)?',
      options: ['Real Decreto 1007/2023', 'Ley del IVA, artículo 1', 'Modelo 303', 'Real Decreto 238/2026'],
      answer: 0,
      why: 'Verifactu nace del Real Decreto 1007/2023, que fija los requisitos de los sistemas informáticos de facturación. El Real Decreto 238/2026 desarrolla la factura electrónica obligatoria entre empresas.',
    },
    {
      q: 'Según el Real Decreto-ley 43/2026, la fecha límite de adaptación a Verifactu coincide con:',
      options: ['El 1 de enero de 2027', 'El último plazo previsto para la factura electrónica obligatoria (Real Decreto 238/2026)', 'El fin del ejercicio fiscal', 'El día de publicación en el BOE'],
      answer: 1,
      why: 'El texto del BOE lo vincula al último plazo del Real Decreto 238/2026. Las fechas de enero y julio de 2027 quedaron sustituidas.',
    },
    {
      q: 'Con un sistema que cumple Verifactu, ¿cómo se corrige una factura ya emitida con un importe erróneo?',
      options: ['Editando el importe en el programa', 'Borrándola y creando otra con el mismo número', 'Emitiendo una factura rectificativa', 'Esperando al cierre del trimestre'],
      answer: 2,
      why: 'La factura original no se modifica: se emite una rectificativa y ambas quedan registradas. Así se mantiene la trazabilidad.',
    },
  ],
  sources: [
    { label: 'BOE · Real Decreto-ley 43/2026, de 24 de noviembre (disposición final primera)', url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701', checked: '2026-12-09' },
  ],
};
