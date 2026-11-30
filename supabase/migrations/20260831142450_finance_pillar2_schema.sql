-- Remote migration 20260831142450 (finance_pillar2_schema)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- 1. fee_types : ajouter une catégorie de frais
alter table public.fee_types
  add column if not exists category text not null default 'ecolage'
  check (category in ('inscription','ecolage','cantine','transport','autres'));

-- 2. Tarification par classe (grille tarifaire) : prix spécifique voir défaut
create table if not exists public.fee_class_prices (
  id uuid primary key default gen_random_uuid(),
  fee_type_id uuid not null references public.fee_types(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade,
  amount numeric not null default 0,
  created_at timestamptz not null default now(),
  unique (fee_type_id, class_id)
);

-- 3. invoices : numéro de facture pour l'affichage
alter table public.invoices
  add column if not exists reference text;

create unique index if not exists invoices_school_reference_idx on public.invoices(school_id, reference) where reference is not null;

-- RLS pour fee_class_prices
alter table public.fee_class_prices enable row level security;

create policy "School members can insert fee_class_prices"
  on public.fee_class_prices for insert
  with check (exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = (
      select ft.school_id from public.fee_types ft where ft.id = fee_class_prices.fee_type_id
    )
  ));

create policy "School members can select fee_class_prices"
  on public.fee_class_prices for select
  using (is_super_admin() or exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = (
      select ft.school_id from public.fee_types ft where ft.id = fee_class_prices.fee_type_id
    )
  ));

create policy "School members can update fee_class_prices"
  on public.fee_class_prices for update
  using (exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = (
      select ft.school_id from public.fee_types ft where ft.id = fee_class_prices.fee_type_id
    )
  ))
  with check (exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = (
      select ft.school_id from public.fee_types ft where ft.id = fee_class_prices.fee_type_id
    )
  ));

create policy "School members can delete fee_class_prices"
  on public.fee_class_prices for delete
  using (exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = (
      select ft.school_id from public.fee_types ft where ft.id = fee_class_prices.fee_type_id
    )
  ));

-- 4. Fonction pour calculer le statut d'une facture (paid / partial / overdue / pending)
create or replace function public.invoice_status(
  p_amount_due numeric,
  p_amount_paid numeric,
  p_due_date date
) returns text language sql immutable as $$
  select case
    when p_amount_paid >= p_amount_due and p_amount_due > 0 then 'paid'
    when p_amount_paid > 0 then 'partial'
    when p_due_date is not null and p_due_date < current_date then 'overdue'
    else 'pending'
  end;
$$;
