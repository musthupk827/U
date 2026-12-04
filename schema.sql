create table if not exists public.registrations (
  id bigint generated always as identity primary key,
  registration_id text unique not null,
  full_name text not null,
  institution text not null,
  district text not null,
  state text not null,
  phone text not null,
  email text not null,
  category text default '',
  created_at timestamptz not null default now()
);

-- The app writes through a server-side service-role key.
-- Do not expose SUPABASE_SERVICE_ROLE_KEY in browser code.
alter table public.registrations enable row level security;
-- No public read/insert policies are created intentionally.
