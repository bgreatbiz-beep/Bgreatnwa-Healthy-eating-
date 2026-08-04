-- Run this in the Supabase SQL editor once, to set up the tables
-- the site's API routes write to.

create table if not exists newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Row Level Security: lock both tables down by default. The API routes
-- use the service role key (which bypasses RLS), so the public/anon
-- key used in the browser can't read or write these directly.
alter table newsletter_subscribers enable row level security;
alter table contact_messages enable row level security;
