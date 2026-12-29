create table if not exists purchases (
  id text primary key,
  stripe_session_id text unique not null,
  email text,
  product_slug text not null,
  amount_cents integer not null,
  status text not null,
  created_at timestamptz not null default now()
);

create index if not exists purchases_email_idx on purchases (email);

create table if not exists app_secrets (
  name text primary key,
  value text not null,
  created_at timestamptz not null default now()
);
