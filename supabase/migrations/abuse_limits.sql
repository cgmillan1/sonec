-- Abuse limits for the public quote form (from the C Plus security review, Nov 2026).
-- Before: one cap of 30 leads per hour for the whole site, so one script could block every real customer.
-- Now: 5 per hour per internet address, 3 per hour per phone or email, 120 per hour site cap as last line.
create table if not exists public.lead_hits (k text not null, at timestamptz not null default now());
create index if not exists lead_hits_k_at on public.lead_hits (k, at);
alter table public.lead_hits enable row level security;   -- no policies: only security definer code touches it
revoke all on public.lead_hits from anon, authenticated;

create or replace function public.submit_lead(who text, tel text, mail text, town text, svc text, msg text, lng text)
returns void language plpgsql security definer set search_path = public as $$
declare o uuid; ip text; kip text; kc text;
begin
  select owner into o from settings order by owner limit 1;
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
