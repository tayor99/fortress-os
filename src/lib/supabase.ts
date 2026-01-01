import { createClient } from "@supabase/supabase-js";

// Supabase configuration
// TODO: Replace with your actual Supabase URL and anon key
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface DailyLog {
  id: string;
  date: string;
  no_phone_am: boolean;
  prayer_study: boolean;
  deep_work: boolean;
  workout: boolean;
  notes: string | null;
  created_at: string;
}

export interface JobApplication {
  id: string;
  company_name: string;
  role_title: string;
  status: "To Apply" | "Applied" | "Interviewing" | "Offer" | "Rejected";
  salary_range: string | null;
  link: string | null;
  notes: string | null;
  last_updated: string;
}

export interface MonthlyFinance {
  id: string;
  month: string;
  income_naira: number;
  income_usd: number;
  saved_naira: number;
  saved_usd: number;
  visa_readiness_score: number;
}

export interface FitnessLog {
  id: string;
  week_start_date: string;
  body_weight_kg: number | null;
  max_pushups: number | null;
  max_skip_time_sec: number | null;
  squat_50kg_reps: number | null;
}

// Extended schema types
export interface SchoolApplication {
  id: string;
  school_name: string;
  program: string;
  country: string;
  status:
    | "Researching"
    | "Applying"
    | "Applied"
    | "Accepted"
    | "Rejected"
    | "Enrolled";
  deadline: string | null;
  tuition_usd: number | null;
  application_link: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Country {
  id: string;
  name: string;
  pros: string | null;
  cons: string | null;
  cost_of_living_usd: number | null;
  visa_difficulty: number | null; // 1-10 scale
  is_shortlisted: boolean;
  notes: string | null;
  created_at: string;
}

export interface VisaChecklistItem {
  id: string;
  country: string;
  item_name: string;
  description: string | null;
  status: "Not Started" | "In Progress" | "Submitted" | "Approved" | "Rejected";
  deadline: string | null;
  notes: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
}
