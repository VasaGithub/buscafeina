export default {
  id: 'm6',
  title: 'Límites y riesgos: datos personales y errores',
  minutes: 35,
  lead: 'Usar la IA con criterio es parte de la profesionalidad. Estos son los riesgos más habituales, con un ejercicio para decidir qué datos de una factura se deben sustituir antes de usar una herramienta externa.',
  sections: [
    {
      h: 'Se equivoca con seguridad',
      html: `<p>La IA puede <b>inventar</b> un artículo de una ley, un modelo o un plazo, y escribirlo con total convicción. También puede darte información <b>antigua</b>: la normativa fiscal cambia, como ha pasado con Verifactu (módulo 2). Y puede fallar con las cifras (módulo 3) o con las cuentas (módulo 4).</p>
<p><b>Cómo evitarlo:</b> contrasta cualquier dato normativo con la Agencia Tributaria o el BOE antes de usarlo, y comprueba los números con una suma.</p>`,
    },
    {
      h: 'Protección de datos',
      html: `<p>Las facturas, nóminas y extractos contienen <b>datos personales</b>: nombres, NIF, direcciones, IBAN, salarios. Pegarlos en una herramienta pública puede incumplir el Reglamento de Protección de Datos (RGPD) y las normas internas de la empresa.</p>
<p>Los criterios que recomienda la Agencia Española de Protección de Datos para usar IA generativa se resumen en tres ideas: <b>minimizar</b> los datos personales que se facilitan, usar la herramienta solo para <b>la finalidad</b> prevista y mantener <b>control humano</b> sobre el resultado. Su documentación está pensada para la propia agencia, pero sirve de guía.</p>
<ul>
<li><b>Anonimiza</b>: cambia nombres y números por ficticios.</li>
<li>Usa solo herramientas <b>autorizadas por tu empresa</b>.</li>
<li><b>Nunca</b> pegues nóminas, datos de salud ni credenciales.</li>
<li>Ante la duda, <b>pregunta</b> antes de usar datos reales.</li>
</ul>`,
    },
    {
      h: 'Un caso: factura a una persona física',
      html: `<p>Esta factura de la empresa es a un particular. Antes de pedir ayuda a una herramienta externa para revisarla, ¿qué hay que sustituir?</p>
<div class="docslot" data-doc="F-PF"></div>`,
    },
    {
      h: 'Lista de comprobación antes de usar un resultado',
      html: `<ol>
<li>¿Los números cuadran (sumas y totales)?</li>
<li>¿Los datos normativos están contrastados con una fuente oficial?</li>
<li>¿No he incluido datos personales reales?</li>
<li>¿Puedo explicar por qué es correcto? Si no, no lo uso.</li>
</ol>
<p class="aviso">La responsabilidad del trabajo es tuya, no de la herramienta.</p>`,
    },
  ],
  practicas: [
    {
      id: 'p1',
      tipo: 'marcar',
      titulo: 'Qué hay que sustituir antes de pegar esta factura',
      enunciado: 'El cliente es una persona física. Pulsa los campos que contienen datos personales y que debes cambiar por datos ficticios antes de usar una herramienta externa. Luego comprueba.',
      docs: ['F-PF'],
      correctas: ['receptor-nombre', 'receptor-nif', 'receptor-dom'],
      why: 'El <b>nombre</b>, el <b>NIF</b> y el <b>domicilio</b> de una persona física son datos personales. La descripción del trabajo, los importes y el IVA no identifican a nadie y son los que necesitas para que la herramienta pueda revisar la factura. Aplica además las normas de tu empresa sobre los datos del emisor.',
    },
  ],
  example: {
    html: `<p>Un compañero pega en una herramienta pública el extracto de nóminas con nombre, NIF e importe para «ver si cuadra». <b>Problema:</b> ha compartido datos personales de empleados. <b>Alternativa:</b> sustituir los nombres por «Empleado 1, 2, 3» y los NIF por números inventados, o usar la herramienta que la empresa haya autorizado.</p>`,
  },
  quiz: [
    {
      q: '¿Qué puedes hacer con datos de clientes al usar una herramienta de IA pública?',
      options: ['Pegarlos tal cual para ganar tiempo', 'Anonimizarlos o usar datos ficticios', 'Pegar solo los NIF', 'Pegarlos si el cliente es de confianza'],
      answer: 1,
      why: 'Anonimizar evita exponer datos personales. Pegarlos tal cual puede incumplir el RGPD y la política de tu empresa.',
    },
    {
      q: 'La IA cita el «artículo 12» de una ley para justificar una deducción. ¿Qué haces?',
      options: ['Lo doy por bueno porque cita artículo', 'Lo busco en el BOE o en la AEAT antes de usarlo', 'Le pido que lo confirme', 'Lo uso y lo confirmo si preguntan'],
      answer: 1,
      why: 'Puede inventar o desactualizar referencias. Pedirle que se confirme a sí misma no es una verificación.',
    },
    {
      q: '¿Quién es responsable del resultado final de un trabajo hecho con ayuda de IA?',
      options: ['La herramienta', 'Quien lo revisa y lo entrega', 'El proveedor de la IA', 'Nadie, es automático'],
      answer: 1,
      why: 'La responsabilidad sigue siendo de la persona que revisa y entrega el trabajo. Por eso la revisión es imprescindible.',
    },
  ],
  sources: [
    { label: 'AEPD · Sumario de recomendaciones sobre el uso de IA generativa', url: 'https://www.aepd.es/guias/sumario-recomendaciones-iag-aepd.pdf', checked: '2026-12-09' },
  ],
};
