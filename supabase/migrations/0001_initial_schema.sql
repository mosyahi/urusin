-- Urusin — Skema Awal Supabase (PostgreSQL)
-- Dirancang ringan, ternormalisasi, dengan pola Base Nasional + Regional Override
-- serta laporan koreksi komunitas yang dimoderasi.

-- 1. Tabel Wilayah (Nasional / Provinsi / Kota / Kabupaten)
create table if not exists public.regions (
  code text primary key,
  name text not null,
  level text not null check (level in ('nasional', 'provinsi', 'kota', 'kabupaten')),
  short_label text not null,
  note text not null default '',
  sort_order integer not null default 100,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 2. Tabel Layanan Birokrasi (Layer Nasional / Standar Pusat)
create table if not exists public.services (
  slug text primary key,
  name text not null,
  short_name text not null,
  category text not null check (
    category in (
      'kependudukan',
      'kendaraan',
      'imigrasi',
      'kepolisian',
      'kesehatan',
      'pajak',
      'usaha'
    )
  ),
  agency text not null,
  summary text not null,
  keywords text[] not null default '{}',
  estimated_time text not null,
  price_summary text not null,
  is_free_base boolean not null default false,
  last_verified text not null,
  official_sources jsonb not null default '[]'::jsonb,
  questions jsonb not null default '[]'::jsonb,
  requirements jsonb not null default '[]'::jsonb,
  steps jsonb not null default '[]'::jsonb,
  fees jsonb not null default '[]'::jsonb,
  field_tips text[] not null default '{}',
  sort_order integer not null default 100,
  is_published boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 3. Tabel Regional Override (Hanya menyimpan selisih/kanal khusus daerah)
create table if not exists public.service_regional_overrides (
  id uuid primary key default gen_random_uuid(),
  service_slug text not null references public.services(slug) on delete cascade,
  region_code text not null references public.regions(code) on delete cascade,
  local_portal_name text,
  local_portal_url text,
  summary text not null,
  mpp_note text,
  extra_requirements jsonb not null default '[]'::jsonb,
  omit_requirement_ids text[] not null default '{}',
  extra_steps jsonb not null default '[]'::jsonb,
  extra_tips text[] not null default '{}',
  extra_fee_note text,
  is_published boolean not null default true,
  updated_at timestamptz not null default now(),
  constraint service_regional_overrides_unique unique (service_slug, region_code),
  constraint service_regional_overrides_not_nasional check (region_code <> 'nasional')
);

-- 4. Tabel Bundling Situasi Hidup (Life Events)
create table if not exists public.life_events (
  slug text primary key,
  title text not null,
  subtitle text not null,
  summary text not null,
  urgency_note text not null,
  estimated_total_time text not null,
  steps jsonb not null default '[]'::jsonb,
  sort_order integer not null default 100,
  is_published boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 5. Tabel Laporan Pembaruan Lapangan (Moderated Crowdsourcing)
create table if not exists public.community_reports (
  id uuid primary key default gen_random_uuid(),
  service_slug text not null references public.services(slug) on delete cascade,
  region_code text not null references public.regions(code) on delete restrict,
  report_type text not null check (
    report_type in ('aturan_berubah', 'tarif_berubah', 'tips_lapangan', 'tautan_rusak')
  ),
  message text not null check (char_length(message) between 10 and 1500),
  source_url text check (source_url is null or char_length(source_url) <= 500),
  status text not null default 'pending' check (
    status in ('pending', 'reviewed', 'applied', 'rejected')
  ),
  created_at timestamptz not null default now()
);

-- Indeks untuk query baca super cepat & irit
create index if not exists idx_services_published_sort
  on public.services (is_published, sort_order, slug);

create index if not exists idx_overrides_service_region
  on public.service_regional_overrides (service_slug, region_code)
  where is_published = true;

create index if not exists idx_life_events_published_sort
  on public.life_events (is_published, sort_order, slug);

create index if not exists idx_reports_status_created
  on public.community_reports (status, created_at desc);

-- Trigger updated_at otomatis (search_path dikunci demi keamanan Postgres)
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_regions_updated_at on public.regions;
create trigger trg_regions_updated_at
  before update on public.regions
  for each row execute function public.set_updated_at();

drop trigger if exists trg_services_updated_at on public.services;
create trigger trg_services_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

drop trigger if exists trg_overrides_updated_at on public.service_regional_overrides;
create trigger trg_overrides_updated_at
  before update on public.service_regional_overrides
  for each row execute function public.set_updated_at();

drop trigger if exists trg_life_events_updated_at on public.life_events;
create trigger trg_life_events_updated_at
  before update on public.life_events
  for each row execute function public.set_updated_at();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- Publik hanya bisa membaca data terbit & mengirim laporan baru (status=pending).
-- Tidak ada akses tulis/hapus publik ke data panduan.
-- ============================================================================

alter table public.regions enable row level security;
alter table public.services enable row level security;
alter table public.service_regional_overrides enable row level security;
alter table public.life_events enable row level security;
alter table public.community_reports enable row level security;

-- Ekspos akses tabel secara eksplisit ke Data API (dipadukan dengan RLS ketat)
grant usage on schema public to anon, authenticated;
grant select on public.regions, public.services, public.service_regional_overrides, public.life_events to anon, authenticated;
grant insert on public.community_reports to anon, authenticated;

-- Public read policies
drop policy if exists "Public can read active regions" on public.regions;
create policy "Public can read active regions"
  on public.regions for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Public can read published services" on public.services;
create policy "Public can read published services"
  on public.services for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Public can read published regional overrides" on public.service_regional_overrides;
create policy "Public can read published regional overrides"
  on public.service_regional_overrides for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Public can read published life events" on public.life_events;
create policy "Public can read published life events"
  on public.life_events for select
  to anon, authenticated
  using (is_published = true);

-- Public insert-only policy for community reports (status dipaksa 'pending')
drop policy if exists "Public can submit pending community reports" on public.community_reports;
create policy "Public can submit pending community reports"
  on public.community_reports for insert
  to anon, authenticated
  with check (status = 'pending');
