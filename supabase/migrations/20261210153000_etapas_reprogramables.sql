-- Etapas del concurso: cada noche del Teatro de Verano, que se puede suspender o reprogramar
create table public.etapas (
  rueda text not null check (rueda in ('r1','r2','lig')),
  numero smallint not null check (numero between 1 and 40),
  noche date not null,
  noche_original date not null,
  suspendida boolean not null default false,
  nota text check (char_length(nota) <= 140),
  actualizado timestamptz not null default now(),
  primary key (rueda, numero)
);
alter table public.etapas enable row level security;
create policy "todos ven las etapas" on public.etapas for select to anon, authenticated using (true);

insert into public.etapas (rueda, numero, noche, noche_original)
select 'r1', row_number() over (order by noche), noche, noche from (select distinct noche from public.fixture where rueda = 'r1') d;

alter table public.fixture add column etapa smallint;
update public.fixture f set etapa = e.numero from public.etapas e where e.rueda = f.rueda and e.noche = f.noche;
alter table public.fixture alter column etapa set not null;
alter table public.fixture add constraint fixture_etapa_fk foreign key (rueda, etapa) references public.etapas (rueda, numero);
alter table public.fixture drop column noche;

-- Quién puede reprogramar el calendario (es el mismo para todos los grupos).
-- Pedido por el dueño del proyecto el 10/12/2026: por ahora solo jqnorg@gmail.com.
create table privado.editores (email text primary key check (email = lower(email)));
insert into privado.editores values ('jqnorg@gmail.com');

create function privado.es_editor() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from privado.editores where email = lower(coalesce((select auth.jwt()) ->> 'email', '')))
$$;
grant execute on function privado.es_editor() to authenticated;

create function public.soy_editor() returns boolean
language sql stable security definer set search_path = '' as $$ select privado.es_editor() $$;

-- La ventana de votación sigue a la etapa: no abre si está suspendida
create or replace function privado.voto_abierto(p_rueda text, p_murga text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.fixture f join public.etapas e on e.rueda = f.rueda and e.numero = f.etapa
    where f.rueda = p_rueda and f.murga = p_murga and not e.suspendida
      and now() >= ((e.noche + time '20:00') at time zone 'America/Montevideo')
      and now() <  ((e.noche + time '20:00') at time zone 'America/Montevideo') + interval '24 hours')
$$;

-- Reprogramar una etapa (p_noche) o suspenderla sin fecha (p_noche null).
-- p_correr: mueve también las etapas siguientes de la rueda la misma cantidad de días.
create function public.reprogramar_etapa(p_rueda text, p_numero int, p_noche date, p_correr boolean default false, p_nota text default null)
returns setof public.etapas
language plpgsql security definer set search_path = '' as $$
declare
  e public.etapas;
  dias int;
begin
  if not privado.es_editor() then raise exception 'sin_permiso'; end if;
  select * into e from public.etapas where rueda = p_rueda and numero = p_numero for update;
  if not found then raise exception 'etapa_inexistente'; end if;
  if p_nota is not null and char_length(p_nota) > 140 then raise exception 'nota_larga'; end if;
  if p_noche is null then
    update public.etapas set suspendida = true, nota = coalesce(nullif(btrim(p_nota), ''), 'Suspendida'), actualizado = now()
      where rueda = p_rueda and numero = p_numero;
  else
    dias := p_noche - e.noche;
    update public.etapas set noche = p_noche, suspendida = false, nota = nullif(btrim(p_nota), ''), actualizado = now()
      where rueda = p_rueda and numero = p_numero;
    if p_correr and dias <> 0 then
      update public.etapas set noche = noche + dias, actualizado = now()
        where rueda = p_rueda and numero > p_numero;
    end if;
  end if;
  return query select * from public.etapas where rueda = p_rueda order by numero;
end $$;

revoke execute on function public.reprogramar_etapa(text, int, date, boolean, text), public.soy_editor() from public, anon;
grant execute on function public.reprogramar_etapa(text, int, date, boolean, text), public.soy_editor() to authenticated;

alter publication supabase_realtime add table public.etapas;
