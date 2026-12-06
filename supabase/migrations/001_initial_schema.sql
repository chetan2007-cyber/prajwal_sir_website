-- ============================================================================
-- 001_initial_schema.sql
-- Minimal-data schema with strict Row Level Security (RLS) and DPDP alignment.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Profiles (minimum personal data; NO medical history)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  preferred_language text not null default '',
  role text not null default 'user' check (role in ('user', 'admin')),
  is_adult_confirmed boolean not null default false,
  dpdp_consent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Session Requests
create table if not exists public.session_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  preferred_language text not null,
  preferred_window text not null,
  brief_topic text not null,
  is_adult_confirmed boolean not null check (is_adult_confirmed = true),
  consent_accepted boolean not null check (consent_accepted = true),
  non_emergency_acknowledged boolean not null check (non_emergency_acknowledged = true),
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'scheduled', 'archived')),
  practitioner_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_session_requests_user_id on public.session_requests(user_id);
create index if not exists idx_session_requests_status_created on public.session_requests(status, created_at desc);

-- 3. Contact Messages
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  subject text not null,
  message text not null,
  consent_accepted boolean not null check (consent_accepted = true),
  created_at timestamptz not null default now()
);

-- Updated-at trigger helper
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.touch_updated_at();

drop trigger if exists trg_session_requests_updated_at on public.session_requests;
create trigger trg_session_requests_updated_at
  before update on public.session_requests
  for each row execute function public.touch_updated_at();

-- Prevent client-side privilege escalation on profiles.role
create or replace function public.prevent_role_escalation()
returns trigger
language plpgsql
as $$
begin
  if new.role is distinct from old.role and auth.role() <> 'service_role' then
    raise exception 'Role changes are restricted to server administration.';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_prevent_role_escalation on public.profiles;
create trigger trg_prevent_role_escalation
  before update on public.profiles
  for each row execute function public.prevent_role_escalation();

-- Auto-create profile row on auth.users signup (always defaults role to 'user')
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (
    id,
    full_name,
    email,
    is_adult_confirmed,
    dpdp_consent_at,
    role
  )
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.email, ''),
    coalesce((new.raw_user_meta_data ->> 'is_adult_confirmed')::boolean, false),
    now(),
    'user'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Security definer admin check (avoids RLS recursion)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

-- ============================================================================
-- Enable & Force Row Level Security on every table
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.profiles force row level security;

alter table public.session_requests enable row level security;
alter table public.session_requests force row level security;

alter table public.contact_messages enable row level security;
alter table public.contact_messages force row level security;

-- Profiles policies: users read/update/delete ONLY their own profile; admins can read all
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Users delete own profile" on public.profiles;
create policy "Users delete own profile"
  on public.profiles for delete
  using (auth.uid() = id);

-- Session requests policies:
-- 1) Users see ONLY their own session_requests (user_id = auth.uid()); admins see all.
drop policy if exists "Users read own session requests" on public.session_requests;
create policy "Users read own session requests"
  on public.session_requests for select
  using (
    (auth.uid() is not null and user_id = auth.uid())
    or public.is_admin()
  );

-- 2) Authenticated users can insert only with user_id = auth.uid() (or guest via server/anon with user_id null)
drop policy if exists "Users insert own session requests" on public.session_requests;
create policy "Users insert own session requests"
  on public.session_requests for insert
  with check (
    (auth.uid() is not null and user_id = auth.uid())
    or (auth.uid() is null and user_id is null)
  );

-- 3) Only verified admins can update status or practitioner notes
drop policy if exists "Admins update session requests" on public.session_requests;
create policy "Admins update session requests"
  on public.session_requests for update
  using (public.is_admin())
  with check (public.is_admin());

-- 4) Users can delete their own requests; admins can delete if needed
drop policy if exists "Users delete own session requests" on public.session_requests;
create policy "Users delete own session requests"
  on public.session_requests for delete
  using (
    (auth.uid() is not null and user_id = auth.uid())
    or public.is_admin()
  );

-- Contact messages policies: public/auth insert allowed, ONLY admins can read
drop policy if exists "Anyone can send contact message" on public.contact_messages;
create policy "Anyone can send contact message"
  on public.contact_messages for insert
  with check (consent_accepted = true);

drop policy if exists "Admins read contact messages" on public.contact_messages;
create policy "Admins read contact messages"
  on public.contact_messages for select
  using (public.is_admin());
