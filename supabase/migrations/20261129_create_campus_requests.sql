-- Applied to campus-mind-mvp (yiiploottsvkhnkvgbqf) on 2026-12-08 as create_campus_requests.
-- Campus Mind · campus pilot and founding pricing requests from campusmind.org/campus
-- Written only by the campus-request edge function (service role). RLS on, no public policies.
create table if not exists public.campus_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  path text not null check (path in ('pilot','founding')),
  first_name text not null,
  last_name text,
  email text not null,
  role text,
  college text not null,
  faculty_count text,
  student_count text,
  message text,
  referrer text,
  landing_path text,
  confirmation_sent_at timestamptz,
  status text not null default 'new' check (status in ('new','replied','call_set','pilot','loi','declined'))
);
create index if not exists campus_requests_email_created_idx on public.campus_requests (email, created_at desc);
alter table public.campus_requests enable row level security;
revoke all on public.campus_requests from anon, authenticated;
