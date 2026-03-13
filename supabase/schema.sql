-- ClipMarts Database Schema
-- Run this in your Supabase SQL Editor

-- ─── Profiles (linked to auth.users) ───
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  display_name text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

alter table public.profiles enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── Purchases ───
create table if not exists public.purchases (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete set null,
  email text not null,
  product_slug text not null,
  stripe_session_id text unique,
  amount_cents integer not null default 0,
  currency text not null default 'usd',
  status text not null default 'completed',
  created_at timestamptz default now() not null
);

alter table public.purchases enable row level security;

create policy "Users can read own purchases"
  on public.purchases for select
  using (auth.uid() = user_id);

-- Service role can insert (webhook)
create policy "Service can insert purchases"
  on public.purchases for insert
  with check (true);

-- Index for fast lookups
create index if not exists idx_purchases_user_id on public.purchases(user_id);
create index if not exists idx_purchases_email on public.purchases(email);
create index if not exists idx_purchases_product_slug on public.purchases(product_slug);

-- ─── Products metadata (optional, for dynamic updates) ───
create table if not exists public.products (
  slug text primary key,
  name text not null,
  category text not null,
  price_cents integer not null default 0,
  is_active boolean default true,
  download_count integer default 0,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

alter table public.products enable row level security;

create policy "Anyone can read active products"
  on public.products for select
  using (is_active = true);

-- ─── Newsletter subscribers ───
create table if not exists public.subscribers (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  created_at timestamptz default now() not null
);

alter table public.subscribers enable row level security;

create policy "Service can insert subscribers"
  on public.subscribers for insert
  with check (true);

-- ─── Contact messages ───
create table if not exists public.contact_messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  reason text not null,
  order_email text,
  stripe_session_id_hint text,
  message text not null,
  status text not null default 'new',
  created_at timestamptz default now() not null
);

alter table public.contact_messages enable row level security;

create policy "Service can insert contact messages"
  on public.contact_messages for insert
  with check (true);
