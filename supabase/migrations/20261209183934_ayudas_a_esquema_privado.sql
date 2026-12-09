-- Las funciones de ayuda de las reglas de acceso no se exponen en la API
create schema if not exists privado;
grant usage on schema privado to authenticated;
alter function public.es_miembro(uuid) set schema privado;
alter function public.comparte_grupo(uuid) set schema privado;
alter function public.notas_validas(smallint[]) set schema privado;
grant usage on schema privado to anon;
