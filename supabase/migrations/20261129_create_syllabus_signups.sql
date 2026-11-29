-- Applied to campus-mind-mvp (yiiploottsvkhnkvgbqf) on 2026-11-29 as create_syllabus_signups.
create table public.syllabus_signups (
  id bigint generated always as identity primary key,
  email text not null check (char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  pilot_interest boolean not null default false,
  utm_source text, utm_medium text, utm_campaign text, utm_content text,
  referrer text, landing_path text,
  statement_sent_at timestamptz,
  created_at timestamptz not null default now()
);
create index syllabus_signups_email_created_idx on public.syllabus_signups (email, created_at desc);
create index syllabus_signups_created_idx on public.syllabus_signups (created_at desc);
alter table public.syllabus_signups enable row level security;
revoke all on public.syllabus_signups from anon, authenticated;
