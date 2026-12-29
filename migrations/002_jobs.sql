create table if not exists job_listings (
  id text primary key,
  title text not null,
  company text not null,
  city text,
  state text not null,
  location_label text not null,
  job_type text not null,
  pay_info text,
  description text not null,
  apply_email text,
  apply_url text,
  how_to_apply text not null,
  source_url text,
  source_name text,
  status text not null,
  is_seed boolean not null default false,
  is_free boolean not null default false,
  stripe_session_id text unique,
  contact_email text,
  posted_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  approved_at timestamptz,
  constraint job_listings_apply_check check (
    (apply_email is not null and apply_email <> '')
    or (apply_url is not null and apply_url <> '')
  )
);

create index if not exists job_listings_status_idx on job_listings (status, expires_at);
create index if not exists job_listings_state_idx on job_listings (state);
create index if not exists job_listings_type_idx on job_listings (job_type);

create table if not exists job_payments (
  stripe_session_id text primary key,
  email text,
  amount_cents integer not null,
  status text not null,
  listing_id text,
  created_at timestamptz not null default now()
);
