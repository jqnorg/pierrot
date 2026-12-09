-- Perfiles: uno por cuenta de Google
create table public.perfiles (
  id uuid primary key references auth.users on delete cascade,
  nombre text not null check (char_length(nombre) between 1 and 40),
  avatar_url text,
  creado timestamptz not null default now()
);

-- Grupos (barras) con código de invitación
create table public.grupos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (char_length(nombre) between 1 and 40),
  codigo text not null unique,
  creado_por uuid not null references auth.users on delete cascade,
  creado timestamptz not null default now()
);

create table public.miembros (
  grupo_id uuid not null references public.grupos on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  rol text not null default 'miembro' check (rol in ('admin','miembro')),
  unido timestamptz not null default now(),
  primary key (grupo_id, user_id)
);
create index miembros_user_idx on public.miembros (user_id);

create function public.notas_validas(n smallint[]) returns boolean
language sql immutable set search_path = '' as $$
  select array_length(n,1) = 9 and coalesce(bool_and(x is null or x between 0 and 24), true)
  from unnest(n) as x
$$;

-- Votos: uno por persona, rueda y murga dentro de cada grupo
create table public.votos (
  grupo_id uuid not null,
  user_id uuid not null,
  rueda text not null check (rueda in ('r1','r2','lig')),
  murga text not null check (char_length(murga) between 1 and 60),
  notas smallint[] not null check (public.notas_validas(notas)),
  comentario text not null default '' check (char_length(comentario) <= 1000),
  actualizado timestamptz not null default now(),
  primary key (grupo_id, user_id, rueda, murga),
  foreign key (grupo_id, user_id) references public.miembros (grupo_id, user_id) on delete cascade
);

-- Ayudas para las reglas de acceso
create function public.es_miembro(g uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.miembros where grupo_id = g and user_id = (select auth.uid()))
$$;

create function public.comparte_grupo(otro uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.miembros a join public.miembros b on a.grupo_id = b.grupo_id
    where a.user_id = (select auth.uid()) and b.user_id = otro)
$$;

alter table public.perfiles enable row level security;
alter table public.grupos enable row level security;
alter table public.miembros enable row level security;
alter table public.votos enable row level security;

create policy "ver mi perfil y el de mi barra" on public.perfiles for select to authenticated
  using (id = (select auth.uid()) or public.comparte_grupo(id));
create policy "editar mi perfil" on public.perfiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "ver mis grupos" on public.grupos for select to authenticated
  using (public.es_miembro(id));
create policy "el admin renombra" on public.grupos for update to authenticated
  using (exists (select 1 from public.miembros m where m.grupo_id = id and m.user_id = (select auth.uid()) and m.rol = 'admin'))
  with check (true);

create policy "ver integrantes de mis grupos" on public.miembros for select to authenticated
  using (public.es_miembro(grupo_id));
create policy "salir de un grupo" on public.miembros for delete to authenticated
  using (user_id = (select auth.uid()));

create policy "ver votos de mis grupos" on public.votos for select to authenticated
  using (public.es_miembro(grupo_id));
create policy "cargar mis votos" on public.votos for insert to authenticated
  with check (user_id = (select auth.uid()) and public.es_miembro(grupo_id));
create policy "cambiar mis votos" on public.votos for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()) and public.es_miembro(grupo_id));
create policy "borrar mis votos" on public.votos for delete to authenticated
  using (user_id = (select auth.uid()));

revoke all on public.perfiles, public.grupos, public.miembros, public.votos from anon;

-- Perfil automático al entrar por primera vez con Google
create function public.nuevo_perfil() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfiles (id, nombre, avatar_url)
  values (
    new.id,
    left(coalesce(nullif(new.raw_user_meta_data->>'full_name',''), nullif(new.raw_user_meta_data->>'name',''), split_part(new.email,'@',1), 'Sin nombre'), 40),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end $$;
create trigger al_crear_usuario after insert on auth.users
  for each row execute function public.nuevo_perfil();

-- Crear un grupo: queda como admin y recibe un código de 6 letras
create function public.crear_grupo(p_nombre text) returns public.grupos
language plpgsql security definer set search_path = '' as $$
declare
  yo uuid := auth.uid();
  g public.grupos;
  cod text;
  abc constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if yo is null then raise exception 'sin_sesion'; end if;
  p_nombre := btrim(p_nombre);
  if char_length(p_nombre) not between 1 and 40 then raise exception 'nombre_invalido'; end if;
  if (select count(*) from public.grupos where creado_por = yo) >= 10 then raise exception 'demasiados_grupos'; end if;
  loop
    cod := '';
    for i in 1..6 loop
      cod := cod || substr(abc, 1 + floor(random() * length(abc))::int, 1);
    end loop;
    exit when not exists (select 1 from public.grupos where codigo = cod);
  end loop;
  insert into public.grupos (nombre, codigo, creado_por) values (p_nombre, cod, yo) returning * into g;
  insert into public.miembros (grupo_id, user_id, rol) values (g.id, yo, 'admin');
  return g;
end $$;

-- Ver a qué grupo invita un código, antes de unirse
create function public.ver_invitacion(p_codigo text) returns table (nombre text, integrantes int, ya_estoy boolean)
language sql stable security definer set search_path = '' as $$
  select g.nombre,
         (select count(*)::int from public.miembros m where m.grupo_id = g.id),
         exists (select 1 from public.miembros m where m.grupo_id = g.id and m.user_id = (select auth.uid()))
  from public.grupos g where g.codigo = upper(btrim(p_codigo))
$$;

-- Unirse con un código
create function public.unirse_grupo(p_codigo text) returns public.grupos
language plpgsql security definer set search_path = '' as $$
declare
  yo uuid := auth.uid();
  g public.grupos;
begin
  if yo is null then raise exception 'sin_sesion'; end if;
  select * into g from public.grupos where codigo = upper(btrim(p_codigo));
  if not found then raise exception 'codigo_invalido'; end if;
  if not exists (select 1 from public.miembros where grupo_id = g.id and user_id = yo) then
    if (select count(*) from public.miembros where grupo_id = g.id) >= 60 then raise exception 'grupo_lleno'; end if;
    insert into public.miembros (grupo_id, user_id) values (g.id, yo);
  end if;
  return g;
end $$;

revoke execute on function public.crear_grupo(text), public.unirse_grupo(text), public.ver_invitacion(text),
  public.es_miembro(uuid), public.comparte_grupo(uuid) from public, anon;
grant execute on function public.crear_grupo(text), public.unirse_grupo(text), public.ver_invitacion(text),
  public.es_miembro(uuid), public.comparte_grupo(uuid) to authenticated;
revoke execute on function public.nuevo_perfil() from public, anon, authenticated;

-- Tiempo real para que el ranking se actualice solo
alter table public.votos replica identity full;
alter table public.miembros replica identity full;
alter publication supabase_realtime add table public.votos, public.miembros;
