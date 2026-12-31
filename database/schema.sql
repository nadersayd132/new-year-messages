-- New Year Messages: database schema and Row Level Security
create extension if not exists pgcrypto;

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text null,
  message text not null,
  created_at timestamptz not null default now(),
  constraint sender_name_length check (sender_name is null or char_length(sender_name) <= 60),
  constraint message_length check (char_length(trim(message)) between 2 and 1500)
);

alter table public.messages enable row level security;

-- Remove older policies with these names before recreating them.
drop policy if exists "Anyone can send a message" on public.messages;
drop policy if exists "Authenticated admins can read messages" on public.messages;
drop policy if exists "Authenticated admins can delete messages" on public.messages;

-- Visitors can submit messages, but cannot read or modify existing messages.
create policy "Anyone can send a message"
on public.messages
for insert
to anon, authenticated
with check (
  char_length(trim(message)) between 2 and 1500
  and (sender_name is null or char_length(sender_name) <= 60)
);

-- Only authenticated accounts can read and delete messages.
-- Disable public sign-ups and create only your own admin account in Supabase.
create policy "Authenticated admins can read messages"
on public.messages
for select
to authenticated
using (true);

create policy "Authenticated admins can delete messages"
on public.messages
for delete
to authenticated
using (true);

grant usage on schema public to anon, authenticated;
grant insert (sender_name, message) on public.messages to anon, authenticated;
grant select, delete on public.messages to authenticated;

-- No UPDATE policy is created intentionally.
