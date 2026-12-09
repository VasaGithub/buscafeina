export default {
  id: 'm8',
  title: 'Currículum, entrevista y cómo seguir formándote',
  minutes: 30,
  lead: 'Tienes 15 años de experiencia y ahora sabes usar la IA con criterio. Estas frases y respuestas te ayudan a presentarlo con honestidad y seguridad, y encontrarás recursos fiables para seguir aprendiendo.',
  sections: [
    {
      h: 'En el currículum',
      html: `<p>Evita lo vago («conocimientos de IA»). Describe <b>qué haces</b> y <b>cómo controlas el resultado</b>. Solo escribe lo que realmente sabes hacer.</p>
<ul>
<li>«Uso de herramientas de IA para agilizar la clasificación de gastos y la conciliación bancaria, con revisión manual de los resultados.»</li>
<li>«Experiencia en contabilidad fiscal: IVA (303/390), retenciones (111/190), Sociedades y operaciones intracomunitarias (349).»</li>
<li>«ERP Urus y Excel avanzado (BUSCARX, SUMAR.SI.CONJUNTO, tablas dinámicas).»</li>
</ul>`,
    },
    {
      h: 'Preguntas típicas y cómo responder',
      html: `<p><b>«¿Usarías IA en tu trabajo?»</b><br>«Sí, para tareas repetitivas como clasificar o conciliar, y siempre comprobando el resultado y sin datos personales en herramientas no autorizadas por la empresa.»</p>
<p><b>«¿Y si la IA se equivoca?»</b><br>«Por eso reviso totales, contrasto la normativa con la AEAT o el BOE y la responsabilidad del resultado sigue siendo mía. Por ejemplo, compruebo siempre que base más IVA dan el total.»</p>
<p><b>«¿Qué ha cambiado en facturación?»</b><br>«Verifactu y la factura electrónica entre empresas. El BOE ha movido el calendario, así que lo confirmo siempre en la fuente oficial.»</p>`,
    },
    {
      h: 'Qué no hacer',
      html: `<ul>
<li>No exageres: si no usas una herramienta, no la pongas.</li>
<li>No digas que la IA hace tu trabajo: tú eres quien decide.</li>
<li>No prometas fechas ni importes fiscales de memoria: «lo confirmo y te lo digo».</li>
</ul>`,
    },
    {
      h: 'Para seguir formándote (fuentes que hemos comprobado)',
      html: `<ul>
<li><b>Manual práctico del IVA 2026 (AEAT)</b>: gratuito y con ejemplos resueltos. <a href="https://sede.agenciatributaria.gob.es/static_files/Sede/Biblioteca/Manual/Practicos/IVA/Manual_IVA_2026.pdf" target="_blank" rel="noopener">Abrir el manual</a>.</li>
<li><b>Manual de usuario de Verifactu (AEAT)</b>: explica el sistema para quien usa los programas de facturación. <a href="https://www3.agenciatributaria.gob.es/static_files/Sede/Biblioteca/Manual/Practicos/Manual_facturacion/Manual_Usuario_Verifactu_Accesible.pdf" target="_blank" rel="noopener">Abrir el manual</a>.</li>
<li><b>Curso «Gestión fiscal» (Femxa)</b>: online, 40 horas y con diploma de especialidad SEPE, según su ficha. Es gratuito para quien cumpla los requisitos de acceso, que varían según la situación laboral; antes de apuntarte, comprueba que la matrícula esté abierta. <a href="https://www.cursosfemxa.es/gestion-fiscal-gratuito-online-estatal-curso" target="_blank" rel="noopener">Ver la ficha</a>.</li>
<li><b>Certificado de profesionalidad ADGD0108 «Gestión contable y gestión administrativa para auditoría»</b>: incluye el módulo de Contabilidad y Fiscalidad (240 horas según el catálogo de Lanbide). <a href="https://web.lanbide.eus/descargas/egailancas/certificados/catalogo/ADGD0108_FIC.pdf" target="_blank" rel="noopener">Ver la ficha</a>.</li>
</ul>
<p class="aviso">En la formación sobre IA para contables hay mucha oferta de pago. Pide siempre el programa detallado, las horas y si el certificado tiene validez oficial antes de pagar. Los cursos que sí enseñan con documentos y casos reales son los más útiles.</p>`,
    },
  ],
  example: {
    html: `<p><b>Antes:</b> «Conocimientos de contabilidad e informática.»<br><b>Después:</b> «Contabilidad fiscal con 15 años de experiencia (IVA, retenciones, Sociedades). Uso de IA para conciliaciones y clasificación de gastos, con revisión manual y respeto a la protección de datos.»</p>`,
  },
  quiz: [
    {
      q: '¿Cuál de estas frases es mejor para un currículum?',
      options: ['«Experta en inteligencia artificial»', '«Uso IA para clasificar gastos y conciliar bancos, con revisión manual del resultado»', '«Conocimientos de informática»', '«La IA hace gran parte de mi trabajo»'],
      answer: 1,
      why: 'Concreta qué haces con la IA y demuestra control. Las demás son vagas, exageradas o restan valor a tu trabajo.',
    },
    {
      q: 'En una entrevista te preguntan por un plazo que no recuerdas. ¿Qué respondes?',
      options: ['Doy una fecha aproximada con seguridad', '«No lo recuerdo exactamente; lo confirmo siempre en el calendario de la Agencia Tributaria»', 'Cambio de tema', 'Digo que la IA me lo dice'],
      answer: 1,
      why: 'Confirmar en la fuente oficial es lo que hace un buen profesional y transmite rigor.',
    },
    {
      q: 'Sobre las herramientas que aparecen en tu currículum:',
      options: ['Pongo todas las que he oído', 'Solo las que sé usar de verdad', 'Pongo las de moda aunque no las use', 'No pongo ninguna'],
      answer: 1,
      why: 'Una entrevista se centra en lo que dices saber hacer. Mejor pocas herramientas bien explicadas que muchas sin dominar.',
    },
  ],
  sources: [],
};
