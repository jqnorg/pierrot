-- Calendario del concurso: en qué noche sale cada murga en cada rueda
create table public.fixture (
  rueda text not null check (rueda in ('r1','r2','lig')),
  murga text not null check (char_length(murga) between 1 and 60),
  noche date not null,
  orden smallint not null check (orden between 1 and 10),
  primary key (rueda, murga)
);
alter table public.fixture enable row level security;
create policy "todos ven el calendario" on public.fixture for select to anon, authenticated using (true);

-- Se puede puntuar desde las 20:00 (hora de Montevideo) de la noche en que sale, durante 24 horas
create function privado.voto_abierto(p_rueda text, p_murga text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.fixture f
    where f.rueda = p_rueda and f.murga = p_murga
      and now() >= ((f.noche + time '20:00') at time zone 'America/Montevideo')
      and now() <  ((f.noche + time '20:00') at time zone 'America/Montevideo') + interval '24 hours')
$$;
grant execute on function privado.voto_abierto(text, text) to authenticated;

drop policy "cargar mis votos" on public.votos;
drop policy "cambiar mis votos" on public.votos;
drop policy "borrar mis votos" on public.votos;
create policy "cargar mis votos" on public.votos for insert to authenticated
  with check (user_id = (select auth.uid()) and privado.es_miembro(grupo_id) and privado.voto_abierto(rueda, murga));
create policy "cambiar mis votos" on public.votos for update to authenticated
  using (user_id = (select auth.uid()) and privado.voto_abierto(rueda, murga))
  with check (user_id = (select auth.uid()) and privado.es_miembro(grupo_id) and privado.voto_abierto(rueda, murga));
create policy "borrar mis votos" on public.votos for delete to authenticated
  using (user_id = (select auth.uid()) and privado.voto_abierto(rueda, murga));

-- Primera rueda 2027 (DAECPU / Intendencia; publicada en diciembre de 2026). orden = lugar en la noche.
insert into public.fixture (rueda, murga, noche, orden) values
 ('r1','La Reina de la Teja','2027-01-25',2), ('r1','Asaltantes con Patente','2027-01-25',4),
 ('r1','Agarrate Catalina','2027-01-26',3),
 ('r1','La Margarita','2027-01-27',2), ('r1','La Trasnochada','2027-01-27',4),
 ('r1','La Farola de Treinta y Tres','2027-01-28',2), ('r1','Patos Cabreros','2027-01-28',4),
 ('r1','Sorda de un Oído','2027-01-29',2), ('r1','Un Título Viejo','2027-01-29',3),
 ('r1','La Mojigata','2027-01-30',2), ('r1','Falta y Resto','2027-01-30',4),
 ('r1','La Justa','2027-01-31',2), ('r1','Cayó la Cabra','2027-01-31',3),
 ('r1','Jardín del Pueblo','2027-02-01',2), ('r1','La Gran Muñeca','2027-02-01',4),
 ('r1','Los Diablos Verdes','2027-02-03',2), ('r1','La Nueva Milonga','2027-02-03',3),
 ('r1','Queso Magro','2027-02-04',2), ('r1','Doña Bastarda','2027-02-04',4);
