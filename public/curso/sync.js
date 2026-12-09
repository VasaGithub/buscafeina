// Sincronización en la nube (Supabase): acceso por enlace al correo, sin contraseña.
// Si algo falla (sin internet, sin sesión), el curso sigue funcionando con el progreso local.
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

const CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';
const LOCAL = { mode: 'local', text: 'Guardado en este aparato' };

export async function initSync({ getLocal, onRemote, onStatus }) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) { onStatus(LOCAL); return null; }
  const { createClient } = await import(CDN);
  const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: true, detectSessionInUrl: true } });
  let user = null;
  let timer = null;
  const ok = () => onStatus({ mode: 'cloud', text: 'Progreso guardado en la nube', email: user.email });
  const offline = () => onStatus({ mode: 'cloud', text: 'Sin conexión: se guardará luego', email: user.email });

  const upload = async (p) => {
    const { error } = await sb.from('progreso').upsert({ user_id: user.id, data: p, updated_at: new Date().toISOString() });
    if (error) throw error;
  };
  const sync = async () => {
    onStatus({ mode: 'cloud', text: 'Sincronizando…', email: user.email });
    try {
      const { data, error } = await sb.from('progreso').select('data').eq('user_id', user.id).maybeSingle();
      if (error) throw error;
      if (data?.data?.v === 1) onRemote(data.data);
      await upload(getLocal());
      ok();
    } catch { offline(); }
  };

  sb.auth.onAuthStateChange((_event, session) => {
    const next = session?.user || null;
    if (next?.id === user?.id) return;
    user = next;
    if (user) sync(); else onStatus(LOCAL);
  });
  const { data } = await sb.auth.getSession();
  if (data.session?.user && !user) { user = data.session.user; sync(); } else if (!user) onStatus(LOCAL);

  return {
    push(p) {
      if (!user) return;
      clearTimeout(timer);
      timer = setTimeout(async () => { try { await upload(p); ok(); } catch { offline(); } }, 700);
    },
    async signIn(email) {
      const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
      if (error) throw error;
    },
    async signOut() { await sb.auth.signOut(); },
    get email() { return user?.email || ''; },
  };
}
