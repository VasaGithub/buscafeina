# Curso «Contabilidad fiscal + IA» — diseño

Fecha: 2026-12-09. Estado: pendiente de aprobación.

## Intención y por qué
La madre del usuario (53 años, administrativa de compras y contabilidad, 15 años de experiencia, ERP Urus, Excel avanzado, busca trabajo en Igualada) quiere un curso de **contabilidad fiscal + IA en contabilidad**. No es un curso para empezar de cero: debe ponerla al día en fiscalidad actual y enseñarle a usar la IA con criterio, para ser más empleable y defenderlo en entrevistas. Lo que ella espera conseguir exactamente no se ha concretado (se le propuso el temario para que lo corrija).

## Qué es
Una **página web aparte, en español**, publicada en el mismo GitHub Pages que la app de empleo: `https://vasagithub.github.io/buscafeina/curso/`. Es independiente de la app (otro enlace, otro icono si se añade a la pantalla de inicio), pero comparte repositorio y despliegue, así que no hay cuentas nuevas.

## Objetivos
- 8 módulos de unos 30 minutos, cada uno con: resumen claro, ejemplo práctico, mini test con soluciones comentadas y enlaces a la fuente oficial (AEAT, BOE).
- **Pensado primero para ordenador** (el usuario indica que ella lo usará sobre todo en el PC): índice de módulos a un lado y el contenido a la derecha en pantallas anchas, línea de lectura cómoda, letra de 18 px o más. Debe verse bien también en iPhone (390×844) con el índice plegado.
- **Progreso en la nube (decisión del usuario):** módulos hechos y respuestas del test se guardan en una base de datos **Supabase** (plan gratuito) y se sincronizan entre PC e iPhone. Acceso **sin contraseña**: ella escribe su correo y recibe un enlace de acceso (magic link). Cada persona solo puede leer y escribir su propia fila (seguridad por filas, RLS). Solo se guarda correo + progreso.
- **Copia local de respaldo:** el curso guarda también el progreso en el navegador, funciona sin conexión y sincroniza al volver. Sin iniciar sesión sigue funcionando solo en local.
- **Código de progreso** («Guardar/Recuperar mi progreso») como último recurso ocasional.
- **Pausa del plan gratuito:** Supabase pausa proyectos tras ~7 días sin actividad; se evita con una llamada diaria desde el proceso de GitHub Actions que ya existe.
- La app de empleo **no cambia**: sigue sin cuentas y con datos solo locales.
- Funciona sin conexión una vez abierta.

## No objetivos
Sin certificado, sin contraseñas, sin servidor propio (solo Supabase gestionado), sin chat de IA dentro de la página, sin datos reales de empresas ni de clientes, sin catalán (no se ha pedido), sin vídeos.

## Anti-objetivos (fallaría aunque «funcione»)
- Afirmar con seguridad un plazo, un modelo o un importe fiscal que esté mal o desactualizado.
- Dar a entender que la IA sustituye la revisión de un profesional.
- Fomentar pegar datos personales o de clientes en herramientas de IA sin criterio.

## Diseño visual (elegido por el usuario: propuesta A «Cuaderno»)
Moderno, sereno y orientado a su perfil, lo más intuitivo posible.
- **Estructura:** índice de los 8 módulos fijo a la izquierda (con estado: hecho, ahora, pendiente) y el módulo a la derecha. En móvil el índice se pliega en un botón visible «Módulos».
- **Aspecto:** fondo cálido de papel, titulares con tipografía de lectura (serif), cuerpo en sans de 18 px o más, buen contraste, recuadro «Ejemplo práctico» destacado, un único botón principal por pantalla («Comprobar lo aprendido», «Siguiente»).
- **Siempre visible:** módulo X de 8, minutos estimados y «☁ Progreso guardado».
- **Iconos:** colección libre **Lucide** (licencia ISC), incrustados como SVG en la página para que funcionen sin conexión. Se descargan solo los iconos usados, y se listan antes de descargarlos.
- Descartadas por el usuario: B «Panel» y C «Ruta guiada».

## Temario
1. Repaso fiscal para entrevistas: IVA (303, 390), retenciones (111, 190), Sociedades (200, pagos fraccionados), operaciones intracomunitarias (349) y declaración de operaciones con terceros (347).
2. Novedades: factura electrónica y Verifactu (calendario comprobado en fuentes oficiales).
3. Qué puede hacer la IA en contabilidad: leer facturas, clasificar gastos, conciliar bancos, detectar errores.
4. Cómo pedirle bien las cosas (prompts), con ejemplos de IVA, proveedores y nóminas.
5. IA + Excel: fórmulas, limpieza de datos y conciliaciones.
6. Límites y riesgos: errores con normativa, protección de datos (RGPD), qué no pegar.
7. Casos prácticos de cierre de trimestre, con y sin IA.
8. Cómo contarlo en el currículum y en una entrevista.

## Restricciones
- Sin dependencias ni compilación: HTML, CSS y JavaScript estáticos, como la app actual.
- Todo dato normativo lleva fecha de comprobación y enlace a la fuente. No se escriben tipos, límites o plazos que no se hayan verificado.
- Material escrito con ayuda de IA: se avisa en la propia página de que conviene contrastarlo con la AEAT o un asesor antes de aplicarlo en trabajo real.

## Enfoques considerados
1. **Dentro de la app, pestaña «Formación».** Reutiliza código y datos locales. Descartado por el usuario: prefiere una página aparte.
2. **Página aparte en una carpeta del mismo repositorio (`/curso/`)** *(propuesta)*. Un solo repositorio y un solo despliegue, enlace propio. Pro: sin cuentas ni repositorios nuevos. Contra: comparte historial con la app.
3. **Página aparte en un repositorio nuevo.** Más separado, pero otro repositorio y otro Pages que mantener, sin beneficio claro.
4. PDF o Word: más simple, pero sin tests ni seguimiento. Descartado.

El usuario eligió «página web aparte»; la elección entre 2 y 3 es una decisión mía: **opción 2**.

## Decisiones de construcción (mías, a revisar)
- Una sola página con índice de módulos y un módulo abierto a la vez; contenido de cada módulo en un archivo JSON/JS propio para poder corregirlo sin tocar el resto.
- Test: preguntas de elección única con explicación al responder; sin puntuación que penalice.
- Mismo estilo visual y mismo service worker de la app (cache propia para `/curso/`).
- Pruebas automáticas de la lógica de progreso, test y código de copia; capturas a 1280×800 (ordenador) y a 390×844 (iPhone).
- Las claves guardadas en el navegador llevan el prefijo `curso:` para no chocar con las de la app de empleo (`bf:`), porque comparten dirección de origen (`vasagithub.github.io`).

## A cargo de quien construya
Investigar y citar las fuentes oficiales, redactar los 8 módulos, maquetar, probar y publicar. Antes de publicar debe repasar cada afirmación normativa contra su fuente.
