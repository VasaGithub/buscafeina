# Curso «Contabilidad fiscal + IA» — plan de implementación

> Para quien ejecute: seguir las tareas en orden. Cada tarea termina con algo comprobable.

**Objetivo:** publicar en `/curso/` una página de 8 módulos con test, progreso en la nube (Supabase) y copia local.

**Arquitectura:** HTML/CSS/JS estáticos sin compilar. El contenido de cada módulo vive en `public/curso/modulos/mN.js` (un objeto exportado). La lógica pura (progreso, test, código de copia) va en `public/curso/lib.js` y se prueba con `node --test`. La sincronización va aislada en `public/curso/sync.js`.

**Tecnología:** JS ES modules, supabase-js desde CDN con versión fija, iconos Lucide incrustados como SVG.

**Spec:** `docs/superpowers/specs/2026-12-09-curso-contabilidad-ia-design.md`

## Restricciones globales
- Español. Texto de 18 px o más. Estilo A «Cuaderno» (índice izquierda, serif en titulares, un botón principal por pantalla).
- Ningún dato normativo sin fuente oficial y fecha de comprobación (`checked: '2026-12-09'`).
- Claves del navegador con prefijo `curso:`.
- Sin dependencias de compilación. Funciona sin conexión.
- La app de empleo no se toca.

## Enfoque de revisión
- Un módulo con afirmación fiscal sin fuente (debe fallar la prueba de contenido).
- Respuesta de test sin explicación.
- Progreso local y nube en conflicto (gana el más reciente por módulo).
- Código de copia corrupto o de otra versión (debe rechazarse con mensaje claro).
- Sin conexión o sin sesión (debe seguir funcionando en local).

---

### Tarea 1: Lógica de progreso y test
**Archivos:** crear `public/curso/lib.js`, `tests/curso-lib.test.mjs`
**Interfaces:** produce `emptyProgress()`, `markDone(p, id, now)`, `saveAnswer(p, id, q, choice, now)`, `mergeProgress(a, b)` (gana `updatedAt` mayor por módulo), `encodeCode(p)` / `decodeCode(s)` (lanza `Error` si el código es inválido), `percent(p, total)`.
- [ ] Pruebas: mezcla con conflicto, código ida y vuelta, código corrupto rechazado, porcentaje.
- [ ] Implementar y ejecutar `npm test` hasta verde.

### Tarea 2: Verificar fuentes fiscales
**Archivos:** crear `docs/superpowers/specs/curso-fuentes.md`
- [ ] Para cada módulo 1 y 2, anotar modelos, plazos y calendario Verifactu con URL oficial (AEAT/BOE) y fecha de comprobación. Lo no verificable se marca «sin confirmar» y no se usa en el texto.

### Tarea 3: Estructura del curso y contenido
**Archivos:** crear `public/curso/modulos/m1.js` … `m8.js`, `public/curso/modulos/index.js`, `tests/curso-contenido.test.mjs`
**Interfaces:** cada módulo exporta `{ id, title, minutes, lead, sections:[{h, html}], example, quiz:[{q, options, answer, why}], sources:[{label, url, checked}] }`.
- [ ] Prueba de contenido: 8 módulos, ids únicos, cada pregunta con `answer` válido y `why`, módulos 1–2 con ≥1 fuente con `checked`.
- [ ] Redactar los módulos usando solo lo anotado en `curso-fuentes.md`.

### Tarea 4: Página y estilo A
**Archivos:** crear `public/curso/index.html`, `style.css`, `app.js`, `icons.js`
- [ ] Índice fijo, módulo abierto, test con corrección inmediata, «☁ Progreso guardado», plegado en móvil.
- [ ] Capturas a 1280×800 y 390×844.

### Tarea 5: Sincronización con Supabase
**Archivos:** crear `public/curso/sync.js`, `supabase/progreso.sql`; modificar `.github/workflows/actualizar-datos.yml`
- [ ] Tabla `progreso(user_id uuid primary key, data jsonb, updated_at timestamptz)` con RLS: cada usuario solo su fila.
- [ ] Acceso por enlace al correo; sin sesión, solo local.
- [ ] Llamada diaria al proyecto desde el workflow para evitar la pausa.
- **Bloqueada** hasta autorizar Supabase.

### Tarea 6: Sin conexión, publicación
**Archivos:** crear `public/curso/sw.js`; modificar `README.md`
- [ ] Caché propia del curso, README con la dirección, commit, push y comprobar que `/curso/` responde 200.
