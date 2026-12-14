-- Migrasi 0004: Tambah kategori 'hukum' untuk layanan Apostille & legalisasi dokumen resmi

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
      'usaha',
      'hukum'
    )
  );
