-- FORTRESS OS DATABASE SCHEMA
-- Run this SQL in your Supabase project SQL editor

-- 1. DAILY HABITS (The Monk Mode Tracker)
create table daily_logs (
  id uuid default uuid_generate_v4() primary key,
  date date unique not null,
  no_phone_am boolean default false, -- Did not touch phone before 8am
  prayer_study boolean default false, -- Completed spiritual routine
  deep_work boolean default false, -- Completed 4h deep work
  workout boolean default false, -- Completed gym/skipping
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. CAREER PIPELINE (The Job Hunt)
create table job_applications (
  id uuid default uuid_generate_v4() primary key,
  company_name text not null,
  role_title text not null,
  status text check (status in ('To Apply', 'Applied', 'Interviewing', 'Offer', 'Rejected')),
  salary_range text,
  link text,
  notes text,
  last_updated timestamp with time zone default now()
);

-- 3. FINANCE & VISA (The War Chest)
create table monthly_finance (
  id uuid default uuid_generate_v4() primary key,
  month date not null, -- e.g., '2026-01-01'
  income_naira numeric default 0,
  income_usd numeric default 0,
  saved_naira numeric default 0,
  saved_usd numeric default 0, -- The "Japa" Fund
  visa_readiness_score integer default 0 -- 0 to 100% based on doc checklist
);

-- 4. FITNESS METRICS (The Body)
create table fitness_logs (
  id uuid default uuid_generate_v4() primary key,
  week_start_date date not null,
  body_weight_kg numeric,
  max_pushups int,
  max_skip_time_sec int,
  squat_50kg_reps int
);

-- Optional: Add indexes for better performance
create index idx_daily_logs_date on daily_logs(date desc);
create index idx_job_applications_status on job_applications(status);
create index idx_monthly_finance_month on monthly_finance(month desc);
create index idx_fitness_logs_week on fitness_logs(week_start_date desc);
