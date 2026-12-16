-- v19: the client portal shows Victor's photos and the client can get notifications on their phone.
-- 1) client_project now returns updates that only have photos (before, updates without text were dropped
--    and photos were never sent, so the client saw "Nothing here yet"), and when each step was finished.
-- 2) client_push: phone subscriptions per project, saved only through the private client token.
-- 3) Triggers tell the client when there are new photos, a step is finished, a payment arrives,
--    Victor writes, or there is something to sign or approve. Never prices beyond their own payment.

create or replace function public.client_project(tok text)
 returns json
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare p projects; r json;
begin
  select * into p from projects where client_token = tok;
  if p.id is null then return null; end if;
  select json_build_object(
    'project', json_build_object('id', p.id, 'client_name', p.client_name, 'title', p.title, 'details', p.details, 'service', p.service,
       'address', p.address, 'start_date', p.start_date, 'end_date', p.end_date,
       'status', p.status, 'tax_rate', p.tax_rate),
    'contact', (select json_build_object('company', s.company, 'name', s.contact_name, 'phone', s.phone, 'whatsapp', s.whatsapp, 'email', s.email,
                'legal_name', s.legal_name, 'license_no', s.license_no, 'address', s.address, 'review_url', s.review_url)
                from settings s where s.owner = p.owner),
    'items', coalesce((select json_agg(i order by i.sort, i.description) from (select id, kind, description, qty, price, sort from items where project_id = p.id) i), '[]'),
    'materials', coalesce((select json_agg(json_build_object('purchased', m.purchased)) from materials m where m.project_id = p.id), '[]'),
    'steps', coalesce((select json_agg(s order by s.sort, s.due_date) from (select id, title, done, due_date, sort, done_at from steps where project_id = p.id) s), '[]'),
    'updates', coalesce((select json_agg(u order by u.created_at desc) from (
        select id, body, coalesce(photos, '{}') as photos, created_at from updates
        where project_id = p.id and (coalesce(btrim(body), '') <> '' or coalesce(array_length(photos, 1), 0) > 0)) u), '[]'),
    'payments', coalesce((select json_agg(x order by x.paid_on) from (select id, paid_on, note, amount, milestone_id, method, receipt_file from payments where project_id = p.id) x), '[]'),
    'milestones', coalesce((select json_agg(x order by x.sort) from (select id, label, amount, sort from milestones where project_id = p.id) x), '[]'),
    'change_orders', coalesce((select json_agg(x order by x.created_at desc) from (select id, title, details, kind, amount, status, decided_by, decided_at, created_at, signature from change_orders where project_id = p.id and status <> 'draft') x), '[]'),
    'comments', coalesce((select json_agg(x order by x.created_at) from (select id, author, name, body, created_at from comments where project_id = p.id) x), '[]'),
    'documents', coalesce((select json_agg(x order by x.created_at desc) from (select id, kind, lang, snapshot, total, status, signed_by, signed_on, signed_at, signature, file, created_at from documents where project_id = p.id and status in ('sent','signed')) x), '[]'),
    'pay', json_build_object(
       'on', coalesce((select a.charges_enabled from stripe_accounts a where a.owner = p.owner), false),
       'processing', coalesce((select json_agg(x order by x.created_at) from (select milestone_id, amount, method, created_at from stripe_checkouts where project_id = p.id and status = 'processing') x), '[]'))
  ) into r;
  return r;
end $function$;

-- ---------- phone subscriptions of the client (no login: the private project token is the key) ----------
create table if not exists public.client_push (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  endpoint text not null,
  p256dh text not null,
  auth text not null,
  lang text not null default 'es',
  created_at timestamptz not null default now(),
  unique (project_id, endpoint)
);
alter table public.client_push enable row level security;
revoke all on public.client_push from anon, authenticated, public;
create index if not exists client_push_project on public.client_push (project_id);

create or replace function public.client_push_key(tok text) returns text
language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not exists (select 1 from projects where client_token = tok) then return null; end if;
  return (select value from private_config where key = 'vapid_public');
end $$;

create or replace function public.client_push_save(tok text, ep text, k text, a text, lg text) returns boolean
language plpgsql security definer set search_path to 'public' as $$
declare pid uuid;
begin
  select id into pid from projects where client_token = tok;
  if pid is null then raise exception 'invalid'; end if;
  if ep is null or ep !~ '^https://' or length(ep) > 1000 or length(coalesce(k, '')) not between 20 and 200 or length(coalesce(a, '')) not between 8 and 100 then raise exception 'invalid'; end if;
  if (select count(*) from client_push where project_id = pid and endpoint <> ep) >= 10 then raise exception 'too_many'; end if;
  insert into client_push (project_id, endpoint, p256dh, auth, lang) values (pid, ep, k, a, case when lg = 'en' then 'en' else 'es' end)
  on conflict (project_id, endpoint) do update set p256dh = excluded.p256dh, auth = excluded.auth, lang = excluded.lang;
  return true;
end $$;

create or replace function public.client_push_off(tok text, ep text) returns boolean
language plpgsql security definer set search_path to 'public' as $$
declare pid uuid;
begin
  select id into pid from projects where client_token = tok;
  if pid is null then return false; end if;
  delete from client_push where project_id = pid and endpoint = ep;
  return true;
end $$;

revoke all on function public.client_push_key(text) from public;
revoke all on function public.client_push_save(text, text, text, text, text) from public;
revoke all on function public.client_push_off(text, text) from public;
grant execute on function public.client_push_key(text) to anon, authenticated;
grant execute on function public.client_push_save(text, text, text, text, text) to anon, authenticated;
grant execute on function public.client_push_off(text, text) to anon, authenticated;

-- ---------- send a notification to the client's phones (called only by the triggers below) ----------
create or replace function public.send_client_push(pid uuid, es_title text, es_body text, en_title text, en_body text, tg text)
returns void language plpgsql security definer set search_path to 'public', 'extensions' as $$
declare h text; tk text;
begin
  if pid is null or not exists (select 1 from client_push where project_id = pid) then return; end if;
  select client_token into tk from projects where id = pid;
  select value into h from private_config where key = 'hook_secret';
  if tk is null or h is null then return; end if;
  perform net.http_post(
    url := 'https://zeavzcpsyvcoeghknomm.supabase.co/functions/v1/notify',
    body := jsonb_build_object('clients', jsonb_build_array(pid),
            'es', jsonb_build_object('title', es_title, 'body', left(es_body, 180)),
            'en', jsonb_build_object('title', en_title, 'body', left(en_body, 180)),
            'url', 'proyecto.html?p=' || tk, 'tag', tg),
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-hook', h),
    timeout_milliseconds := 5000);
exception when others then return;
end $$;
revoke all on function public.send_client_push(uuid, text, text, text, text, text) from public, anon, authenticated;

create or replace function public.client_push_on_update() returns trigger
language plpgsql security definer set search_path to 'public' as $$
declare n int := coalesce(array_length(new.photos, 1), 0); b text := nullif(btrim(coalesce(new.body, '')), '');
begin
  if n = 0 and b is null then return new; end if;
  perform send_client_push(new.project_id,
    case when n > 0 then 'Fotos nuevas de tu obra' else 'Novedad en tu obra' end,
    coalesce(b, case when n = 1 then 'Hay 1 foto nueva. Toca para verla.' else 'Hay ' || n || ' fotos nuevas. Toca para verlas.' end),
    case when n > 0 then 'New photos of your project' else 'News about your project' end,
    coalesce(b, case when n = 1 then '1 new photo. Tap to see it.' else n || ' new photos. Tap to see them.' end),
    'upd-' || new.project_id);
  return new;
end $$;

create or replace function public.client_push_on_step() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if new.done and not coalesce(old.done, false) then
    perform send_client_push(new.project_id, 'Paso terminado', new.title, 'Step finished', new.title, 'step-' || new.project_id);
  end if;
  return new;
end $$;

create or replace function public.client_push_on_payment() returns trigger
language plpgsql security definer set search_path to 'public' as $$
declare a text := '$' || to_char(coalesce(new.amount, 0), 'FM999,999,990.00');
begin
  perform send_client_push(new.project_id, 'Recibimos tu pago', 'Pago de ' || a || '. ¡Gracias! Tu recibo está en el portal.',
    'Payment received', 'Payment of ' || a || '. Thank you! Your receipt is in the portal.', 'pay-' || new.id);
  return new;
end $$;

create or replace function public.client_push_on_comment() returns trigger
language plpgsql security definer set search_path to 'public' as $$
declare who text;
begin
  if new.author = 'client' then return new; end if;
  who := coalesce(nullif(new.name, ''), (select s.contact_name from settings s join projects p on p.owner = s.owner where p.id = new.project_id), 'Sonec');
  perform send_client_push(new.project_id, 'Mensaje de ' || who, new.body, 'Message from ' || who, new.body, 'msg-' || new.project_id);
  return new;
end $$;

create or replace function public.client_push_on_doc() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if new.status = 'sent' and (tg_op = 'INSERT' or old.status is distinct from 'sent') then
    perform send_client_push(new.project_id, 'Tienes un documento', 'Revísalo y fírmalo desde tu portal.',
      'You have a document', 'Review and sign it from your portal.', 'doc-' || new.id);
  end if;
  return new;
end $$;

create or replace function public.client_push_on_change() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if new.status = 'pending' and (tg_op = 'INSERT' or old.status is distinct from 'pending') then
    perform send_client_push(new.project_id, 'Un cambio para aprobar', coalesce(nullif(new.title, ''), 'Revísalo en tu portal.'),
      'A change to approve', coalesce(nullif(new.title, ''), 'Review it in your portal.'), 'co-' || new.id);
  end if;
  return new;
end $$;

revoke all on function public.client_push_on_update() from public, anon, authenticated;
revoke all on function public.client_push_on_step() from public, anon, authenticated;
revoke all on function public.client_push_on_payment() from public, anon, authenticated;
revoke all on function public.client_push_on_comment() from public, anon, authenticated;
revoke all on function public.client_push_on_doc() from public, anon, authenticated;
revoke all on function public.client_push_on_change() from public, anon, authenticated;

drop trigger if exists updates_client_push on public.updates;
create trigger updates_client_push after insert on public.updates for each row execute function public.client_push_on_update();
drop trigger if exists steps_client_push on public.steps;
create trigger steps_client_push after update of done on public.steps for each row execute function public.client_push_on_step();
drop trigger if exists payments_client_push on public.payments;
create trigger payments_client_push after insert on public.payments for each row execute function public.client_push_on_payment();
drop trigger if exists comments_client_push on public.comments;
create trigger comments_client_push after insert on public.comments for each row execute function public.client_push_on_comment();
drop trigger if exists documents_client_push on public.documents;
create trigger documents_client_push after insert or update of status on public.documents for each row execute function public.client_push_on_doc();
drop trigger if exists change_orders_client_push on public.change_orders;
create trigger change_orders_client_push after insert or update of status on public.change_orders for each row execute function public.client_push_on_change();
