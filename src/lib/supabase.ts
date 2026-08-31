import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(
  SUPABASE_URL || "https://placeholder.supabase.co",
  SUPABASE_ANON_KEY || "placeholder"
);

// Subset of the Rhirepro `jobs` table columns needed to render postings here.
export interface RhireproJob {
  id: string;
  title: string;
  description: string | null;
  roles_responsibilities: string | null;
  requirements: string | null;
  location: string | null;
  work_mode: string | null;
  employment_type: string | null;
  department: string | null;
  industry: string | null;
  status: "Active" | "Paused" | "Closed" | "Expired";
  deadline: string | null;
  created_at: string;
}
