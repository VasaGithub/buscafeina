// Sincronización en la nube (Supabase). PENDIENTE: se activa cuando config.js tenga la dirección y la clave pública del proyecto.
// Mientras tanto el curso guarda el progreso solo en este aparato.
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

export async function initSync({ onStatus }) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    onStatus({ mode: 'local', text: 'Guardado en este aparato' });
    return null;
  }
  // La conexión real (acceso por correo y tabla `progreso`) se añade en la tarea 5 del plan.
  onStatus({ mode: 'local', text: 'Guardado en este aparato' });
  return null;
}
