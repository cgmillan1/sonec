-- v17: subcontractors (crew). Victor creates them, assigns projects, sees where they are and pays by the hour.
-- Each subcontractor opens a private link (token). They never log in, and every read and write they do goes
-- through the token-checked functions below, which never return prices, rates, payments or other projects.

-- Job site location for the crew (set by Victor from the address or on site)
alter table public.projects add column if not exists site_lat double precision,
  add column if not exists site_lng double precision,
  add column if not exists site_radius integer not null default 150 check (site_radius between 50 and 1000);
-- Who finished a step (a crew member) and when; null done_by means Victor
alter table public.steps add column if not exists done_by uuid, add column if not exists done_at timestamptz;

create table if not exists public.crew (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (length(btrim(name)) between 1 and 80),
  phone text not null default '' check (length(phone) <= 30),
  trade text not null default '' check (length(trade) <= 60),
  rate numeric(8,2) not null default 0 check (rate >= 0 and rate < 1000),
  token text not null unique default encode(gen_random_bytes(18), 'hex'),
  active boolean not null default true,
  lang text not null default 'es' check (lang in ('es', 'en')),
  created_at timestamptz not null default now()
);
create table if not exists public.crew_jobs (
  crew_id uuid not null references public.crew(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  primary key (crew_id, project_id)
);
create table if not exists public.crew_pays (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  crew_id uuid not null references public.crew(id) on delete cascade,
  amount numeric(10,2) not null check (amount >= 0),
  hours numeric(8,2) not null default 0,
  method text not null default '' check (length(method) <= 40),
  paid_at timestamptz not null default now()
);
create table if not exists public.time_entries (
  id uuid primary key default gen_random_uuid(),
  crew_id uuid not null references public.crew(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  in_at timestamptz not null,
  out_at timestamptz,
  how text not null default 'auto' check (how in ('auto', 'material')),
  in_lat double precision, in_lng double precision, in_acc integer,
  last_lat double precision, last_lng double precision,
  last_ok_at timestamptz, last_seen_at timestamptz,
  out_streak integer not null default 0,
  cut boolean not null default false,      -- ended at the last confirmed moment (page was closed or in the background)
  claimed boolean not null default false,  -- the subcontractor set the leave time after a cut; Victor reviews it
  fixed boolean not null default false,    -- Victor changed the times
  note text not null default '' check (length(note) <= 200),
  pay_id uuid references public.crew_pays(id) on delete set null,
  created_at timestamptz not null default now(),
  check (out_at is null or out_at > in_at)
);
create unique index if not exists time_entries_one_open on public.time_entries (crew_id) where out_at is null;
create index if not exists time_entries_crew_in on public.time_entries (crew_id, in_at desc);
create index if not exists time_entries_project on public.time_entries (project_id);
create table if not exists public.crew_checks (
  id uuid primary key default gen_random_uuid(),
  crew_id uuid not null references public.crew(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  at timestamptz not null default now(),
  lat double precision, lng double precision, acc integer,
  ok boolean not null default false
);
create index if not exists crew_checks_crew_at on public.crew_checks (crew_id, at desc);
create table if not exists public.crew_photos (
  id uuid primary key default gen_random_uuid(),
  crew_id uuid not null references public.crew(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  path text not null unique,
  taken_at timestamptz not null default now(),
  lat double precision, lng double precision, acc integer,
  ok boolean
);
create index if not exists crew_photos_crew on public.crew_photos (crew_id, taken_at desc);
create table if not exists public.crew_days (
  crew_id uuid not null references public.crew(id) on delete cascade,
  day date not null,
  sent_at timestamptz not null default now(),
  primary key (crew_id, day)
);
create index if not exists crew_jobs_project on public.crew_jobs (project_id);
create index if not exists crew_checks_project on public.crew_checks (project_id);
create index if not exists crew_photos_project on public.crew_photos (project_id);
create index if not exists crew_pays_crew on public.crew_pays (crew_id);
create index if not exists time_entries_pay on public.time_entries (pay_id);

-- Only Victor (the owner) touches these tables directly
alter table public.crew enable row level security;
alter table public.crew_jobs enable row level security;
alter table public.crew_pays enable row level security;
alter table public.time_entries enable row level security;
alter table public.crew_checks enable row level security;
alter table public.crew_photos enable row level security;
alter table public.crew_days enable row level security;
revoke all on public.crew, public.crew_jobs, public.crew_pays, public.time_entries, public.crew_checks, public.crew_photos, public.crew_days from anon, public;
grant select, insert, update, delete on public.crew, public.crew_jobs, public.crew_pays, public.time_entries, public.crew_checks, public.crew_photos, public.crew_days to authenticated;

create policy crew_own on public.crew for all to authenticated using (owner = (select auth.uid())) with check (owner = (select auth.uid()));
create policy crew_pays_own on public.crew_pays for all to authenticated using (owner = (select auth.uid())) with check (owner = (select auth.uid()));
create policy crew_jobs_own on public.crew_jobs for all to authenticated
  using (exists (select 1 from public.crew c where c.id = crew_id and c.owner = (select auth.uid())))
  with check (exists (select 1 from public.crew c where c.id = crew_id and c.owner = (select auth.uid()))
          and exists (select 1 from public.projects p where p.id = project_id and p.owner = (select auth.uid())));
create policy time_entries_own on public.time_entries for all to authenticated
  using (exists (select 1 from public.crew c where c.id = crew_id and c.owner = (select auth.uid())))
  with check (exists (select 1 from public.crew c where c.id = crew_id and c.owner = (select auth.uid()))
          and exists (select 1 from public.projects p where p.id = project_id and p.owner = (select auth.uid())));
create policy crew_checks_own on public.crew_checks for all to authenticated
  using (exists (select 1 from public.crew c where c.id = crew_id and c.owner = (select auth.uid())))
  with check (exists (select 1 from public.crew c where c.id = crew_id and c.owner = (select auth.uid())));
create policy crew_photos_own on public.crew_photos for all to authenticated
  using (exists (select 1 from public.crew c where c.id = crew_id and c.owner = (select auth.uid())))
  with check (exists (select 1 from public.crew c where c.id = crew_id and c.owner = (select auth.uid())));
create policy crew_days_own on public.crew_days for all to authenticated
  using (exists (select 1 from public.crew c where c.id = crew_id and c.owner = (select auth.uid())))
  with check (exists (select 1 from public.crew c where c.id = crew_id and c.owner = (select auth.uid())));

-- When a step is unchecked (by anyone), forget who finished it; when Victor checks it, keep the time
create or replace function public.steps_done_meta() returns trigger language plpgsql set search_path = '' as $$
begin
  if not new.done then new.done_by := null; new.done_at := null;
  elsif new.done and not coalesce(old.done, false) and new.done_at is null then new.done_at := now(); end if;
  return new;
end $$;
drop trigger if exists steps_done_meta on public.steps;
create trigger steps_done_meta before update of done on public.steps for each row execute function public.steps_done_meta();

-- ---------- helpers ----------
create or replace function public.crew_dist(lat1 double precision, lng1 double precision, lat2 double precision, lng2 double precision)
returns double precision language sql immutable set search_path = '' as $$
  select 6371000 * 2 * asin(sqrt(power(sin(radians(lat2 - lat1) / 2), 2) + cos(radians(lat1)) * cos(radians(lat2)) * power(sin(radians(lng2 - lng1) / 2), 2)))
$$;
-- Inside the job circle, allowing for the phone's accuracy (capped so a vague reading cannot count as inside)
create or replace function public.crew_inside(p public.projects, la double precision, lo double precision, acc integer)
returns boolean language sql stable set search_path = '' as $$
  select p.site_lat is not null and la is not null and lo is not null and coalesce(acc, 0) < 500
     and public.crew_dist(p.site_lat, p.site_lng, la, lo) - least(coalesce(acc, 0), 100) <= p.site_radius
$$;
create or replace function public.crew_today() returns date language sql stable set search_path = '' as $$
  select (now() at time zone 'America/Denver')::date
$$;
create or replace function public.crew_by_token(tok text) returns public.crew
language sql stable security definer set search_path = '' as $$
  select c.* from public.crew c where c.token = tok and c.active and length(tok) between 20 and 100
$$;
revoke all on function public.crew_by_token(text) from public, anon, authenticated;

-- Close shifts nobody confirmed for a long time: they end at the last confirmed moment and show in yellow for Victor
create or replace function public.crew_close_stale(only_crew uuid default null) returns integer
language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
  update public.time_entries e set
    out_at = greatest(coalesce(e.last_ok_at, e.in_at), e.in_at + interval '1 second'), cut = true
  where e.out_at is null and (only_crew is null or e.crew_id = only_crew)
    and (coalesce(e.last_seen_at, e.in_at) < now() - interval '12 hours'
      or ((e.in_at at time zone 'America/Denver')::date < public.crew_today() and coalesce(e.last_seen_at, e.in_at) < now() - interval '1 hour'));
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function public.crew_close_stale(uuid) from public, anon, authenticated;

-- ---------- what the subcontractor sees (no prices, rates, payments, client contact or other projects) ----------
create or replace function public.crew_me(tok text) returns json
language plpgsql security definer set search_path = '' as $$
declare c public.crew; r json; since timestamptz := now() - interval '35 days';
begin
  c := public.crew_by_token(tok);
  if c.id is null then return null; end if;
  perform public.crew_close_stale(c.id);
  select json_build_object(
    'me', json_build_object('name', c.name, 'trade', c.trade, 'lang', c.lang),
    'jobs', coalesce((select json_agg(json_build_object('id', p.id, 'title', p.title, 'address', p.address,
              'lat', p.site_lat, 'lng', p.site_lng, 'radius', p.site_radius,
              'steps', coalesce((select json_agg(json_build_object('id', s.id, 'title', s.title, 'done', s.done, 'mine', s.done_by = c.id, 'done_at', s.done_at) order by s.sort, s.due_date) from public.steps s where s.project_id = p.id), '[]'))
              order by p.created_at desc)
            from public.crew_jobs j join public.projects p on p.id = j.project_id where j.crew_id = c.id and p.status <> 'done'), '[]'),
    'entries', coalesce((select json_agg(json_build_object('id', e.id, 'project_id', e.project_id, 'in_at', e.in_at, 'out_at', e.out_at, 'how', e.how,
              'note', e.note, 'cut', e.cut, 'claimed', e.claimed, 'fixed', e.fixed, 'last_ok_at', e.last_ok_at, 'locked', e.pay_id is not null) order by e.in_at)
            from public.time_entries e where e.crew_id = c.id and (e.in_at > since or e.out_at is null)), '[]'),
    'days', coalesce((select json_agg(json_build_object('day', d.day, 'sent_at', d.sent_at)) from public.crew_days d where d.crew_id = c.id and d.day > since::date), '[]'),
    'photos', coalesce((select json_agg(json_build_object('id', f.id, 'project_id', f.project_id, 'path', f.path, 'taken_at', f.taken_at, 'ok', f.ok) order by f.taken_at)
            from public.crew_photos f where f.crew_id = c.id and f.taken_at > now() - interval '8 days'), '[]'),
    'checks', coalesce((select json_agg(json_build_object('project_id', k.project_id, 'at', k.at, 'ok', k.ok) order by k.at)
            from public.crew_checks k where k.crew_id = c.id and k.at > now() - interval '2 days'), '[]'),
    'today', public.crew_today()
  ) into r;
  return r;
end $$;

-- A location reading from the subcontractor's phone. Starts the clock at an assigned job, keeps it going while
-- they are there, and stops it after two readings away; after a gap (page closed) it ends at the last confirmation.
create or replace function public.crew_ping(tok text, la double precision, lo double precision, acc integer, manual boolean default false)
returns json language plpgsql security definer set search_path = '' as $$
declare c public.crew; e public.time_entries; p public.projects; j public.projects; best public.projects; d double precision; n integer;
begin
  c := public.crew_by_token(tok);
  if c.id is null then raise exception 'invalid' using errcode = '28000'; end if;
  if la is null or lo is null or la not between -90 and 90 or lo not between -180 and 180 then raise exception 'bad_location' using errcode = '22023'; end if;
  acc := least(greatest(coalesce(acc, 9999), 0), 99999);
  select count(*) into n from public.crew_checks k where k.crew_id = c.id and k.at > now() - interval '1 hour';
  if manual and n >= 60 then raise exception 'too_many' using errcode = '54000'; end if;
  perform public.crew_close_stale(c.id);
  select * into e from public.time_entries t where t.crew_id = c.id and t.out_at is null for update;

  if e.id is not null then
    select * into p from public.projects where id = e.project_id;
    if manual then insert into public.crew_checks (crew_id, project_id, lat, lng, acc, ok) values (c.id, p.id, la, lo, acc, public.crew_inside(p, la, lo, acc)); end if;
    if public.crew_inside(p, la, lo, acc) then
      update public.time_entries set last_ok_at = now(), last_seen_at = now(), last_lat = la, last_lng = lo, out_streak = 0 where id = e.id;
      return json_build_object('state', 'in', 'entry', e.id, 'project_id', p.id, 'dist', round(public.crew_dist(p.site_lat, p.site_lng, la, lo)));
    elsif coalesce(e.last_seen_at, e.in_at) < now() - interval '3 minutes' then
      -- back from the background and away: end at the last moment they were confirmed at the job
      update public.time_entries set out_at = greatest(coalesce(e.last_ok_at, e.in_at), e.in_at + interval '1 second'), cut = true, last_seen_at = now() where id = e.id;
      return json_build_object('state', 'cut', 'entry', e.id, 'project_id', p.id, 'out_at', greatest(coalesce(e.last_ok_at, e.in_at), e.in_at + interval '1 second'));
    elsif e.out_streak + 1 >= 2 then
      -- two readings in a row away from the job, so one bad reading does not stop the clock
      update public.time_entries set out_at = now(), last_seen_at = now(), last_lat = la, last_lng = lo where id = e.id;
      delete from public.time_entries where id = e.id and out_at - in_at < interval '2 minutes';
      return json_build_object('state', 'left', 'entry', e.id, 'project_id', p.id);
    else
      update public.time_entries set out_streak = e.out_streak + 1, last_seen_at = now(), last_lat = la, last_lng = lo where id = e.id;
      return json_build_object('state', 'leaving', 'entry', e.id, 'project_id', p.id, 'dist', round(public.crew_dist(p.site_lat, p.site_lng, la, lo)));
    end if;
  end if;

  -- not counting: start at the assigned job they are in, if any
  for j in select pr.* from public.crew_jobs cj join public.projects pr on pr.id = cj.project_id
           where cj.crew_id = c.id and pr.status <> 'done' and pr.site_lat is not null loop
    if public.crew_inside(j, la, lo, acc) then
      insert into public.time_entries (crew_id, project_id, in_at, in_lat, in_lng, in_acc, last_ok_at, last_seen_at, last_lat, last_lng)
        values (c.id, j.id, now(), la, lo, acc, now(), now(), la, lo) returning * into e;
      insert into public.crew_checks (crew_id, project_id, lat, lng, acc, ok) values (c.id, j.id, la, lo, acc, true);
      return json_build_object('state', 'started', 'entry', e.id, 'project_id', j.id, 'dist', round(public.crew_dist(j.site_lat, j.site_lng, la, lo)));
    end if;
    d := public.crew_dist(j.site_lat, j.site_lng, la, lo);
    if best.id is null or d < public.crew_dist(best.site_lat, best.site_lng, la, lo) then best := j; end if;
  end loop;
  if best.id is not null and manual then insert into public.crew_checks (crew_id, project_id, lat, lng, acc, ok) values (c.id, best.id, la, lo, acc, false); end if;
  return json_build_object('state', 'away', 'project_id', best.id,
    'dist', case when best.id is null then null else round(public.crew_dist(best.site_lat, best.site_lng, la, lo)) end);
end $$;

create or replace function public.crew_leave(tok text) returns json
language plpgsql security definer set search_path = '' as $$
declare c public.crew; e public.time_entries;
begin
  c := public.crew_by_token(tok);
  if c.id is null then raise exception 'invalid' using errcode = '28000'; end if;
  update public.time_entries set out_at = greatest(now(), in_at + interval '1 second') where crew_id = c.id and out_at is null returning * into e;
  if e.id is not null then delete from public.time_entries where id = e.id and out_at - in_at < interval '2 minutes'; end if;
  return json_build_object('ok', e.id is not null);
end $$;

-- Time spent buying materials away from the job; shown in yellow for Victor
create or replace function public.crew_material(tok text, pid uuid, a timestamptz, b timestamptz, txt text) returns json
language plpgsql security definer set search_path = '' as $$
declare c public.crew; e public.time_entries;
begin
  c := public.crew_by_token(tok);
  if c.id is null then raise exception 'invalid' using errcode = '28000'; end if;
  if not exists (select 1 from public.crew_jobs where crew_id = c.id and project_id = pid) then raise exception 'not_assigned' using errcode = '42501'; end if;
  if a is null or b is null or b <= a or b - a > interval '6 hours' or a < now() - interval '7 days' or b > now() + interval '5 minutes' then raise exception 'bad_time' using errcode = '22023'; end if;
  insert into public.time_entries (crew_id, project_id, in_at, out_at, how, note) values (c.id, pid, a, b, 'material', left(coalesce(txt, ''), 200)) returning * into e;
  return json_build_object('id', e.id);
end $$;

-- After a shift was cut, the subcontractor can say when they really left; Victor sees it marked to review
create or replace function public.crew_claim(tok text, eid uuid, t timestamptz) returns json
language plpgsql security definer set search_path = '' as $$
declare c public.crew; e public.time_entries;
begin
  c := public.crew_by_token(tok);
  if c.id is null then raise exception 'invalid' using errcode = '28000'; end if;
  select * into e from public.time_entries where id = eid and crew_id = c.id;
  if e.id is null or not e.cut or e.pay_id is not null or e.fixed or e.in_at < now() - interval '4 days' then raise exception 'not_allowed' using errcode = '42501'; end if;
  if t is null or t <= e.in_at or t > least(e.in_at + interval '14 hours', now()) then raise exception 'bad_time' using errcode = '22023'; end if;
  update public.time_entries set out_at = t, claimed = true where id = e.id;
  return json_build_object('ok', true);
end $$;

-- Check off a step of an assigned project; only the person who checked it can uncheck it (Victor can always)
create or replace function public.crew_step(tok text, sid uuid, done boolean) returns json
language plpgsql security definer set search_path = '' as $$
declare c public.crew; s public.steps;
begin
  c := public.crew_by_token(tok);
  if c.id is null then raise exception 'invalid' using errcode = '28000'; end if;
  select st.* into s from public.steps st join public.crew_jobs j on j.project_id = st.project_id and j.crew_id = c.id where st.id = sid;
  if s.id is null then raise exception 'not_assigned' using errcode = '42501'; end if;
  if done then
    update public.steps set done = true, done_by = c.id, done_at = now() where id = s.id and not s.done;
  elsif s.done_by = c.id then
    update public.steps set done = false, done_by = null, done_at = null where id = s.id;
  else
    raise exception 'not_yours' using errcode = '42501';
  end if;
  return json_build_object('ok', true);
end $$;

-- Record a photo already uploaded through crew-files; it keeps where it was taken
create or replace function public.crew_photo(tok text, pid uuid, p text, la double precision, lo double precision, acc integer) returns json
language plpgsql security definer set search_path = '' as $$
declare c public.crew; pr public.projects; n integer; f public.crew_photos;
begin
  c := public.crew_by_token(tok);
  if c.id is null then raise exception 'invalid' using errcode = '28000'; end if;
  select pr2.* into pr from public.projects pr2 join public.crew_jobs j on j.project_id = pr2.id and j.crew_id = c.id where pr2.id = pid;
  if pr.id is null then raise exception 'not_assigned' using errcode = '42501'; end if;
  if p !~ ('^' || pid::text || '/crew/' || c.id::text || '/[0-9a-f-]{36}\.jpg$') then raise exception 'bad_path' using errcode = '22023'; end if;
  if not exists (select 1 from storage.objects o where o.bucket_id = 'photos' and o.name = p) then raise exception 'not_uploaded' using errcode = '22023'; end if;
  select count(*) into n from public.crew_photos where crew_id = c.id and (taken_at at time zone 'America/Denver')::date = public.crew_today();
  if n >= 8 then raise exception 'too_many' using errcode = '54000'; end if;
  insert into public.crew_photos (crew_id, project_id, path, lat, lng, acc, ok)
    values (c.id, pid, p, la, lo, acc, case when la is null then null else public.crew_inside(pr, la, lo, acc) end) returning * into f;
  return json_build_object('id', f.id, 'ok', f.ok);
end $$;

create or replace function public.crew_send(tok text, d date) returns json
language plpgsql security definer set search_path = '' as $$
declare c public.crew;
begin
  c := public.crew_by_token(tok);
  if c.id is null then raise exception 'invalid' using errcode = '28000'; end if;
  if d is null or d > public.crew_today() or d < public.crew_today() - 30 then raise exception 'bad_day' using errcode = '22023'; end if;
  insert into public.crew_days (crew_id, day, sent_at) values (c.id, d, now()) on conflict (crew_id, day) do update set sent_at = now();
  return json_build_object('ok', true);
end $$;

-- For the crew-files Edge Function only: who this link is and which projects they may put photos in
create or replace function public.crew_ident(tok text) returns json
language sql stable security definer set search_path = '' as $$
  select json_build_object('id', c.id, 'jobs', coalesce((select json_agg(j.project_id) from public.crew_jobs j where j.crew_id = c.id), '[]'))
  from public.crew c where c.token = tok and c.active and length(tok) between 20 and 100
$$;

-- Victor pays a subcontractor: the amount is computed here from hours x rate, never sent by the browser.
-- Marks the shifts paid and books the labor as an expense on each project.
create or replace function public.crew_pay(cid uuid, through date, m text) returns json
language plpgsql security definer set search_path = '' as $$
declare c public.crew; pay public.crew_pays; tot numeric := 0; hrs numeric := 0; r record; bid uuid;
begin
  select * into c from public.crew where id = cid and owner = (select auth.uid());
  if c.id is null then raise exception 'not_allowed' using errcode = '42501'; end if;
  perform public.crew_close_stale(c.id);
  select coalesce(sum(extract(epoch from (e.out_at - e.in_at)) / 3600), 0) into hrs
    from public.time_entries e join public.crew_days d on d.crew_id = e.crew_id and d.day = (e.in_at at time zone 'America/Denver')::date
    where e.crew_id = c.id and e.out_at is not null and e.pay_id is null and (e.in_at at time zone 'America/Denver')::date <= through;
  if hrs <= 0 then raise exception 'nothing' using errcode = '22023'; end if;
  tot := round(hrs * c.rate, 2);
  insert into public.crew_pays (owner, crew_id, amount, hours, method) values (c.owner, c.id, tot, round(hrs, 2), left(coalesce(m, ''), 40)) returning * into pay;
  update public.time_entries e set pay_id = pay.id
    from public.crew_days d where d.crew_id = e.crew_id and d.day = (e.in_at at time zone 'America/Denver')::date
      and e.crew_id = c.id and e.out_at is not null and e.pay_id is null and (e.in_at at time zone 'America/Denver')::date <= through;
  for r in select e.project_id, sum(extract(epoch from (e.out_at - e.in_at)) / 3600) h from public.time_entries e where e.pay_id = pay.id group by e.project_id loop
    select b.id into bid from public.budget b where b.project_id = r.project_id and b.category ~* '(mano|labor|obra)' order by b.sort limit 1;
    if bid is null then insert into public.budget (project_id, category, amount, sort) values (r.project_id, 'Mano de obra', 0, 99) returning id into bid; end if;
    insert into public.expenses (project_id, spent_on, description, category, budget_id, vendor, amount)
      values (r.project_id, public.crew_today(), 'Mano de obra · ' || c.name || ' (' || round(r.h, 2) || ' h)', 'Mano de obra', bid, c.name, round(r.h * c.rate, 2));
  end loop;
  return json_build_object('id', pay.id, 'amount', tot, 'hours', round(hrs, 2));
end $$;

-- Victor's screen also closes old open shifts before reading
create or replace function public.crew_tidy() returns integer
language plpgsql security definer set search_path = '' as $$
declare n integer := 0; c uuid;
begin
  for c in select id from public.crew where owner = (select auth.uid()) loop n := n + public.crew_close_stale(c); end loop;
  return n;
end $$;

revoke all on function public.crew_me(text), public.crew_ping(text, double precision, double precision, integer, boolean), public.crew_leave(text),
  public.crew_material(text, uuid, timestamptz, timestamptz, text), public.crew_claim(text, uuid, timestamptz), public.crew_step(text, uuid, boolean),
  public.crew_photo(text, uuid, text, double precision, double precision, integer), public.crew_send(text, date),
  public.crew_ident(text), public.crew_pay(uuid, date, text), public.crew_tidy() from public;
grant execute on function public.crew_me(text), public.crew_ping(text, double precision, double precision, integer, boolean), public.crew_leave(text),
  public.crew_material(text, uuid, timestamptz, timestamptz, text), public.crew_claim(text, uuid, timestamptz), public.crew_step(text, uuid, boolean),
  public.crew_photo(text, uuid, text, double precision, double precision, integer), public.crew_send(text, date) to anon, authenticated;
revoke all on function public.crew_ident(text), public.crew_pay(uuid, date, text), public.crew_tidy() from anon;
revoke all on function public.crew_ident(text) from authenticated;
grant execute on function public.crew_ident(text) to service_role;
grant execute on function public.crew_pay(uuid, date, text), public.crew_tidy() to authenticated;
revoke all on function public.crew_dist(double precision, double precision, double precision, double precision),
  public.crew_inside(public.projects, double precision, double precision, integer), public.crew_today() from public;
revoke all on function public.crew_dist(double precision, double precision, double precision, double precision),
  public.crew_inside(public.projects, double precision, double precision, integer), public.crew_today(), public.steps_done_meta() from anon;
grant execute on function public.crew_dist(double precision, double precision, double precision, double precision), public.crew_today() to authenticated;

-- Close forgotten shifts every hour even if nobody opens the app
select cron.schedule('sonec-crew-close', '17 * * * *', 'select public.crew_close_stale()');

-- v17b: a claimed leave time can never run into the next shift (no double counted hours).
create or replace function public.crew_claim(tok text, eid uuid, t timestamptz) returns json
language plpgsql security definer set search_path = '' as $$
declare c public.crew; e public.time_entries; nxt timestamptz;
begin
  c := public.crew_by_token(tok);
  if c.id is null then raise exception 'invalid' using errcode = '28000'; end if;
  select * into e from public.time_entries where id = eid and crew_id = c.id;
  if e.id is null or not e.cut or e.pay_id is not null or e.fixed or e.in_at < now() - interval '4 days' then raise exception 'not_allowed' using errcode = '42501'; end if;
  select min(x.in_at) into nxt from public.time_entries x where x.crew_id = c.id and x.in_at > e.in_at;
  if t is null or t <= e.in_at or t > least(e.in_at + interval '14 hours', now(), coalesce(nxt, now())) then raise exception 'bad_time' using errcode = '22023'; end if;
  update public.time_entries set out_at = t, claimed = true where id = e.id;
  return json_build_object('ok', true);
end $$;
