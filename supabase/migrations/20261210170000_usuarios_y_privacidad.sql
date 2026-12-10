-- Cada uno elige un nombre de usuario único; Pierrot deja de guardar nombre y foto de Google
alter table public.perfiles drop column nombre, drop column avatar_url;
alter table public.perfiles add column usuario text
  check (usuario ~ '^[A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ._]{3,20}$');
create unique index perfiles_usuario_unico on public.perfiles (lower(usuario));

create or replace function public.nuevo_perfil() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end $$;

-- Para avisar en el momento si un usuario está libre
create function public.usuario_disponible(p_usuario text) returns boolean
language sql stable security definer set search_path = '' as $$
  select p_usuario ~ '^[A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ._]{3,20}$'
     and not exists (select 1 from public.perfiles where lower(usuario) = lower(p_usuario) and id <> (select auth.uid()))
$$;

-- Borrar la cuenta desde la app (borra perfil, grupos creados, membresías y votos)
create function public.borrar_mi_cuenta() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin_sesion'; end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke execute on function public.usuario_disponible(text), public.borrar_mi_cuenta() from public, anon;
grant execute on function public.usuario_disponible(text), public.borrar_mi_cuenta() to authenticated;
