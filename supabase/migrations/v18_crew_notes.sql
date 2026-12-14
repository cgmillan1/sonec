-- v18 (applied 2026-12-14): notes from a subcontractor to Victor ("me quedé hasta las 6", "faltó material").
create table if not exists public.crew_notes (
  id uuid primary key default gen_random_uuid(),
  crew_id uuid not null references public.crew(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  body text not null check (length(btrim(body)) between 1 and 500),
  created_at timestamptz not null default now(),
  seen boolean not null default false
);
create index if not exists crew_notes_crew on public.crew_notes (crew_id, created_at desc);
create index if not exists crew_notes_project on public.crew_notes (project_id);
alter table public.crew_notes enable row level security;
revoke all on public.crew_notes from anon, public;
grant select, insert, update, delete on public.crew_notes to authenticated;
create policy crew_notes_own on public.crew_notes for all to authenticated
  using (exists (select 1 from public.crew c where c.id = crew_id and c.owner = (select auth.uid())))
  with check (exists (select 1 from public.crew c where c.id = crew_id and c.owner = (select auth.uid())));

create or replace function public.crew_note(tok text, pid uuid, txt text) returns json
language plpgsql security definer set search_path = '' as $$
declare c public.crew; n integer; r public.crew_notes;
begin
  c := public.crew_by_token(tok);
  if c.id is null then raise exception 'invalid' using errcode = '28000'; end if;
  if pid is not null and not exists (select 1 from public.crew_jobs where crew_id = c.id and project_id = pid) then raise exception 'not_assigned' using errcode = '42501'; end if;
  txt := btrim(coalesce(txt, ''));
  if length(txt) < 1 or length(txt) > 500 then raise exception 'bad_text' using errcode = '22023'; end if;
  select count(*) into n from public.crew_notes where crew_id = c.id and created_at > now() - interval '1 day';
  if n >= 20 then raise exception 'too_many' using errcode = '54000'; end if;
  insert into public.crew_notes (crew_id, project_id, body) values (c.id, pid, txt) returning * into r;
  return json_build_object('id', r.id, 'created_at', r.created_at);
end $$;
revoke all on function public.crew_note(text, uuid, text) from public;
grant execute on function public.crew_note(text, uuid, text) to anon, authenticated;

create or replace function public.crew_my_notes(cid uuid) returns json
language sql stable security definer set search_path = '' as $$
  select coalesce(json_agg(json_build_object('id', n.id, 'project_id', n.project_id, 'body', n.body, 'created_at', n.created_at) order by n.created_at), '[]')
  from public.crew_notes n where n.crew_id = cid and n.created_at > now() - interval '8 days'
$$;
revoke all on function public.crew_my_notes(uuid) from public, anon, authenticated;

-- v18b: crew_me also returns 'notes' (the person's own notes, last 8 days)
do $$
declare d text := pg_get_functiondef('public.crew_me(text)'::regprocedure);
begin
  if position('crew_my_notes' in d) = 0 then
    d := replace(d, '''today'', public.crew_today()', '''notes'', public.crew_my_notes(c.id), ''today'', public.crew_today()');
    if position('crew_my_notes' in d) = 0 then raise exception 'pattern not found'; end if;
    execute d;
  end if;
end $$;
