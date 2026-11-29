-- Auditoria de seguridad (nov 2026). Aplicar despues del merge: la app nueva ya no crea filas en settings.
-- 1. Los leads siempre van al dueno de la empresa. Antes se tomaba "la primera fila de settings",
--    asi que cualquier cuenta que creara su propia fila podia quedarse con los leads.
create schema if not exists private;
revoke all on schema private from anon, authenticated;
create table if not exists private.config (lead_owner uuid not null);
insert into private.config (lead_owner)
  select (select owner from public.settings order by owner limit 1)
  where not exists (select 1 from private.config);

create or replace function public.submit_lead(who text, tel text, mail text, town text, svc text, msg text, lng text)
returns void language plpgsql security definer set search_path = public as $$
declare o uuid; ip text; kip text; kc text;
begin
  select lead_owner into o from private.config limit 1;   -- dueno fijo: otra fila de settings no puede desviar los leads
  if o is null then raise exception 'not configured'; end if;
  if coalesce(trim(who), '') = '' or (coalesce(trim(tel), '') = '' and coalesce(trim(mail), '') = '') then
    raise exception 'invalid';
  end if;
  ip := trim(split_part(coalesce(current_setting('request.headers', true)::json->>'x-forwarded-for', ''), ',', 1));
  kip := 'ip:' || md5(coalesce(nullif(ip, ''), 'none') || current_date::text);
  kc  := 'c:' || md5(lower(regexp_replace(coalesce(nullif(trim(mail), ''), tel), '[^a-zA-Z0-9@.]', '', 'g')));
  delete from lead_hits where at < now() - interval '1 day';
  if (select count(*) from lead_hits where k = kip and at > now() - interval '1 hour') >= 5
     or (select count(*) from lead_hits where k = kc and at > now() - interval '1 hour') >= 3
     or (select count(*) from leads where created_at > now() - interval '1 hour') >= 120 then
    raise exception 'too many requests';
  end if;
  insert into lead_hits (k) values (kip), (kc);
  insert into leads (owner, name, phone, email, city, service, message, lang)
  values (o, left(trim(who), 120), left(coalesce(tel, ''), 40), left(coalesce(mail, ''), 160),
          left(coalesce(town, ''), 120), left(coalesce(svc, ''), 80), left(coalesce(msg, ''), 2000),
          case when lng = 'en' then 'en' else 'es' end);
end $$;
revoke insert, delete, truncate on public.settings from authenticated;

-- 2. Topes a lo que el navegador puede insertar sin limite (eventos de uso y sugerencias).
create or replace function private.public_insert_cap() returns trigger
language plpgsql security definer set search_path = '' as $$
declare per_min int; per_day int; n_min int; n_day int;
begin
  if tg_table_name = 'events' then
    per_min := 120; per_day := 5000;
    select count(*) filter (where created_at > now() - interval '1 minute'), count(*) into n_min, n_day
      from public.events where created_at > now() - interval '1 day';
  else
    per_min := 5; per_day := 100;
    select count(*) filter (where created_at > now() - interval '1 minute'), count(*) into n_min, n_day
      from public.feedback where created_at > now() - interval '1 day';
  end if;
  if n_min >= per_min or n_day >= per_day then raise exception 'too many requests'; end if;
  return new;
end $$;
revoke all on function private.public_insert_cap() from public, anon, authenticated;
create index if not exists events_created_at on public.events (created_at);
create index if not exists feedback_created_at on public.feedback (created_at);
drop trigger if exists events_cap on public.events;
create trigger events_cap before insert on public.events for each row execute function private.public_insert_cap();
drop trigger if exists feedback_cap on public.feedback;
create trigger feedback_cap before insert on public.feedback for each row execute function private.public_insert_cap();

-- 3. Eventos viejos fuera para que la tabla no crezca sin fin.
select cron.schedule('sonec-trim', '23 9 * * *', $$delete from public.events where created_at < now() - interval '180 days'$$);
