-- Migrasi 0003: Mendukung hierarki wilayah penuh (Nasional -> Provinsi -> Kota/Kab -> Kecamatan -> Kelurahan)
-- dan perluasan kategori layanan (ketenagakerjaan, pernikahan, pertanahan).

-- 1. Tambah kolom parent_code dan perluas level di public.regions
alter table public.regions
  add column if not exists parent_code text references public.regions(code) on delete set null;

alter table public.regions
  drop constraint if exists regions_level_check;

alter table public.regions
  add constraint regions_level_check
  check (level in ('nasional', 'provinsi', 'kota', 'kabupaten', 'kecamatan', 'kelurahan'));

create index if not exists idx_regions_parent_code
  on public.regions (parent_code);

-- 2. Perluas kategori layanan di public.services
alter table public.services
  drop constraint if exists services_category_check;

alter table public.services
  add constraint services_category_check
  check (
    category in (
      'kependudukan',
      'kendaraan',
      'imigrasi',
      'kepolisian',
      'kesehatan',
      'ketenagakerjaan',
      'pernikahan',
      'pertanahan',
      'pajak',
      'usaha'
    )
  );
