-- Covering indexes untuk foreign keys sesuai rekomendasi Supabase Performance Advisor
create index if not exists idx_reports_service_slug
  on public.community_reports (service_slug);

create index if not exists idx_reports_region_code
  on public.community_reports (region_code);

create index if not exists idx_overrides_region_code
  on public.service_regional_overrides (region_code);
