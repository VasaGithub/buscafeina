export default {
  id: 'm4',
  title: 'Cómo pedirle bien las cosas',
  minutes: 30,
  lead: 'Una buena petición (un «prompt») marca la diferencia entre una respuesta vaga y una que te ahorra una hora. Aprenderás una fórmula sencilla y verás ejemplos de contabilidad.',
  sections: [
    {
      h: 'La fórmula de cinco partes',
      html: `<ol>
<li><b>Contexto</b>: quién eres y en qué situación estás.</li>
<li><b>Tarea</b>: lo que quieres, con un verbo claro («clasifica», «revisa», «redacta»).</li>
<li><b>Datos</b>: lo que le das, siempre <b>sin datos personales reales</b> (ver módulo 6).</li>
<li><b>Formato</b>: cómo quieres la respuesta (tabla, lista, correo breve).</li>
<li><b>Reglas</b>: «si no estás seguro, dilo» y «no inventes datos».</li>
</ol>`,
    },
    {
      h: 'Tres peticiones listas para adaptar',
      html: `<p><b>1. Clasificar gastos</b></p>
<blockquote>Soy administrativa de contabilidad en una pyme del sector metal. Clasifica estos gastos según el Plan General Contable español y devuélvelos en una tabla con: descripción, cuenta propuesta y motivo. Si dudas entre dos cuentas, indícalo. [lista de gastos sin datos personales]</blockquote>
<p><b>2. Revisar una factura</b></p>
<blockquote>Revisa esta factura (datos ficticios) y dime si base, IVA y total cuadran. Señala cualquier campo que falte para ser una factura completa. No inventes normativa: si dudas, dilo.</blockquote>
<p><b>3. Reclamar un pago</b></p>
<blockquote>Redacta un correo amable y firme, de máximo 120 palabras, para reclamar a un cliente una factura vencida hace 30 días. Incluye un plazo de 7 días y deja huecos [entre corchetes] para importe y número de factura.</blockquote>`,
    },
    {
      h: 'Itera: la primera respuesta es un borrador',
      html: `<p>Si no es lo que buscas, <b>no empieces de cero</b>: corrige («hazlo en una tabla», «más corto», «explica por qué esa cuenta»). Y siempre termina pidiendo: <i>«¿Qué has supuesto que yo debería comprobar?»</i></p>`,
    },
  ],
  example: {
    html: `<p><b>Petición floja:</b> «Dime cómo contabilizar esto». <b>Petición buena:</b> «Soy contable de una pyme. Una empresa me factura una reparación de maquinaria por 800 € más IVA. Propón el asiento con cuentas del PGC, en tabla (cuenta, debe, haber) y avísame de qué debería comprobar». La segunda recibe una respuesta concreta y verificable.</p>`,
  },
  quiz: [
    {
      q: '¿Cuál de estas peticiones es la mejor?',
      options: ['«Ayúdame con la contabilidad»', '«Clasifica estos 10 gastos según el PGC en una tabla y avísame si dudas»', '«Haz el modelo 303»', '«Dime todo sobre el IVA»'],
      answer: 1,
      why: 'Tiene tarea concreta, formato y una regla de prudencia. Las demás son demasiado vagas para dar un resultado útil.',
    },
    {
      q: '¿Qué frase conviene añadir para reducir el riesgo de que la IA se invente datos?',
      options: ['«Responde rápido»', '«Si no estás seguro, dilo y no inventes»', '«Sé creativo»', '«Escribe en tono formal»'],
      answer: 1,
      why: 'Pedirle que reconozca sus dudas reduce los errores presentados como certezas. Aun así, hay que verificar.',
    },
    {
      q: 'La IA te da una respuesta que no es exactamente lo que buscabas. ¿Qué es lo más eficaz?',
      options: ['Empezar una conversación nueva con otra pregunta', 'Concretar qué cambiarías («en tabla», «más breve», «explica la cuenta»)', 'Aceptarla tal cual', 'Repetir exactamente la misma petición'],
      answer: 1,
      why: 'Corregir sobre la respuesta anterior es más rápido y conserva el contexto. La primera respuesta es un borrador.',
    },
  ],
  sources: [],
};
