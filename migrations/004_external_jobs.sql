alter table job_listings add column if not exists is_external boolean not null default false;
alter table job_listings add column if not exists employment_type text;
alter table job_listings add column if not exists requirements text;
alter table job_listings add column if not exists date_found date;

create unique index if not exists job_listings_external_apply_idx
  on job_listings (apply_url)
  where is_external = true and apply_url is not null;
