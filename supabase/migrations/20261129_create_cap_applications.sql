-- Applied to campus-mind-mvp (yiiploottsvkhnkvgbqf) on 2026-11-29 as create_cap_applications.
create table public.cap_applications (
  id bigint generated always as identity primary key,
  first_name text not null check (char_length(first_name) between 1 and 100),
  last_name text check (char_length(last_name) <= 100),
  email text not null check (char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  role text check (char_length(role) <= 120),
  college text check (char_length(college) <= 160),
  message text not null check (char_length(message) between 1 and 2000),
  referrer text, landing_path text,
  status text not null default 'new' check (status in ('new','replied','accepted','declined')),
  created_at timestamptz not null default now()
);
create index cap_applications_email_created_idx on public.cap_applications (email, created_at desc);
create index cap_applications_created_idx on public.cap_applications (created_at desc);
alter table public.cap_applications enable row level security;
revoke all on public.cap_applications from anon, authenticated;
