-- Si quien creó un grupo borra su cuenta, el grupo no se pierde:
-- pasa a quien está hace más tiempo (queda como admin). Solo se borra si no queda nadie.
create or replace function public.borrar_mi_cuenta() returns void
language plpgsql security definer set search_path = '' as $$
declare yo uuid := auth.uid(); g record; heredero uuid;
begin
  if yo is null then raise exception 'sin_sesion'; end if;
  for g in select id from public.grupos where creado_por = yo loop
    select user_id into heredero from public.miembros
      where grupo_id = g.id and user_id <> yo order by unido, user_id limit 1;
    if heredero is not null then
      update public.grupos set creado_por = heredero where id = g.id;
      update public.miembros set rol = 'admin' where grupo_id = g.id and user_id = heredero;
    end if;
  end loop;
  delete from auth.users where id = yo;
end $$;
