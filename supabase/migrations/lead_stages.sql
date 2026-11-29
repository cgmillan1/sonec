-- Etapas Cotizado y Perdido, monto cotizado, notas y motivo de pérdida. Solo agrega; lo actual sigue igual.
alter table public.leads drop constraint if exists leads_status_check;
alter table public.leads add constraint leads_status_check
  check (status in ('new','contacted','quoted','won','lost','archived'));
alter table public.leads add column if not exists notes text default '';
alter table public.leads add column if not exists quote_amount numeric(12,2);
alter table public.leads add column if not exists lost_reason text default '';
alter table public.leads drop constraint if exists leads_pipeline_check;
alter table public.leads add constraint leads_pipeline_check check (
  char_length(coalesce(notes, '')) <= 4000
  and char_length(coalesce(lost_reason, '')) <= 200
  and (quote_amount is null or (quote_amount >= 0 and quote_amount <= 10000000))
);
