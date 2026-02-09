-- Create profiles table
create table public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  trial_ends_at timestamp with time zone default (now() + interval '14 days'),
  subscription_status text default 'trialing' check (subscription_status in ('trialing', 'active', 'canceled')),
  stripe_customer_id text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;

-- Create policies for profiles
create policy "Public profiles are viewable by everyone." on public.profiles for select using ( true );
create policy "Users can insert their own profile." on public.profiles for insert with check ( auth.uid() = id );
create policy "Users can update own profile." on public.profiles for update using ( auth.uid() = id );

-- Create cv_records table
create table public.cv_records (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  slug text unique not null,
  raw_linkedin_data jsonb,
  optimized_content jsonb,
  target_job_title text,
  is_public boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for cv_records
alter table public.cv_records enable row level security;

-- Create policies for cv_records
create policy "Users can view own CV records." on public.cv_records for select using ( auth.uid() = user_id );
create policy "Users can insert own CV records." on public.cv_records for insert with check ( auth.uid() = user_id );
create policy "Users can update own CV records." on public.cv_records for update using ( auth.uid() = user_id );
create policy "Public CVs are viewable by everyone." on public.cv_records for select using ( is_public = true );

-- Function to handle new user signup
create or replace function public.handle_new_user() 
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to create profile on signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
