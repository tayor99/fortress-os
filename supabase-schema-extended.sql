-- FORTRESS OS - EXTENDED DATABASE SCHEMA
-- Run this SQL in your Supabase project SQL editor
-- This extends the original schema with school applications, countries, and visa tracking

-- School/University Applications Tracking
create table if not exists school_applications (
  id uuid default uuid_generate_v4() primary key,
  school_name text not null,
  program text not null,
  country text not null,
  status text check (status in ('Researching', 'Applying', 'Applied', 'Accepted', 'Rejected', 'Enrolled')) default 'Researching',
  deadline date,
  tuition_usd numeric,
  application_link text,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Country Research and Comparison
create table if not exists countries (
  id uuid default uuid_generate_v4() primary key,
  name text not null unique,
  pros text,
  cons text,
  cost_of_living_usd numeric,
  visa_difficulty int check (visa_difficulty >= 1 and visa_difficulty <= 10), -- 1 (Easy) to 10 (Very Hard)
  is_shortlisted boolean default false,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Visa and Immigration Document Checklist
create table if not exists visa_checklist (
  id uuid default uuid_generate_v4() primary key,
  country text not null,
  item_name text not null,
  description text,
  status text check (status in ('Not Started', 'In Progress', 'Submitted', 'Approved', 'Rejected')) default 'Not Started',
  deadline date,
  notes text,
  completed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Add relocation readiness score to existing monthly_finance table
-- This tracks overall progress toward relocation goals
alter table monthly_finance 
add column if not exists relocation_score int default 0 check (relocation_score >= 0 and relocation_score <= 100);

-- Indexes for better performance
create index if not exists idx_school_applications_status on school_applications(status);
create index if not exists idx_school_applications_country on school_applications(country);
create index if not exists idx_countries_shortlisted on countries(is_shortlisted);
create index if not exists idx_visa_checklist_country on visa_checklist(country);
create index if not exists idx_visa_checklist_completed on visa_checklist(completed);

-- Function to auto-update updated_at timestamp
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- Triggers for auto-updating timestamps
drop trigger if exists update_school_applications_updated_at on school_applications;
create trigger update_school_applications_updated_at
  before update on school_applications
  for each row
  execute function update_updated_at_column();

drop trigger if exists update_visa_checklist_updated_at on visa_checklist;
create trigger update_visa_checklist_updated_at
  before update on visa_checklist
  for each row
  execute function update_updated_at_column();
