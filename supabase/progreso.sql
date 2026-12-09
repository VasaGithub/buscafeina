-- Tabla de progreso del curso: una fila por persona, solo ella puede leerla o modificarla.
create table if not exists public.progreso (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progreso enable row level security;
grant select, insert, update on public.progreso to authenticated;

create policy "leer lo mio" on public.progreso
  for select using (auth.uid() = user_id);

create policy "crear lo mio" on public.progreso
  for insert with check (auth.uid() = user_id);

create policy "cambiar lo mio" on public.progreso
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
