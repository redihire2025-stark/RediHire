import { supabase, type RhireproJob } from "./supabase";

export type Category = "technology" | "business" | "publicServices";

export type Job = {
  id: string;
  title: string;
  type: string;
  location: string;
  description: string;
  applyUrl: string;
};

const RHIREPRO_JOB_URL = (id: string) => `https://rhirepro.com/job/${id}`;

function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function formatLocation(job: RhireproJob): string {
  return job.location?.trim() || job.work_mode?.trim() || "Flexible";
}

function formatType(job: RhireproJob): string {
  return job.employment_type?.trim() || job.work_mode?.trim() || "Full Time";
}

function formatDescription(job: RhireproJob): string {
  const raw = job.description || job.roles_responsibilities || job.requirements;
  return raw?.trim() ? stripHtml(raw) : "Explore this opportunity and apply now.";
}

const PUBLIC_SERVICE_TERMS = ["government", "public sector", "ngo", "non-profit", "compliance", "legal", "policy"];
const BUSINESS_TERMS = ["sales", "marketing", "finance", "hr", "human resources", "operations", "business", "recruit", "admin", "support", "customer"];

function categorize(job: RhireproJob): Category {
  const haystack = [job.department, job.industry, job.title].filter(Boolean).join(" ").toLowerCase();
  if (PUBLIC_SERVICE_TERMS.some((term) => haystack.includes(term))) return "publicServices";
  if (BUSINESS_TERMS.some((term) => haystack.includes(term))) return "business";
  return "technology";
}

function isExpired(job: RhireproJob): boolean {
  if (!job.deadline) return false;
  return new Date(job.deadline).getTime() < Date.now();
}

export async function fetchRedihireJobs(): Promise<Record<Category, Job[]>> {
  const result: Record<Category, Job[]> = { technology: [], business: [], publicServices: [] };

  const { data, error } = await supabase
    .from("jobs")
    .select("id,title,description,roles_responsibilities,requirements,location,work_mode,employment_type,department,industry,status,deadline,created_at")
    .ilike("company_name", "%redihire%")
    .eq("status", "Active")
    .order("created_at", { ascending: false });

  if (error || !data) {
    console.error("Failed to load Redihire jobs from Rhirepro:", error);
    return result;
  }

  for (const dbJob of data as RhireproJob[]) {
    if (isExpired(dbJob)) continue;
    const job: Job = {
      id: dbJob.id,
      title: dbJob.title,
      type: formatType(dbJob),
      location: formatLocation(dbJob),
      description: formatDescription(dbJob),
      applyUrl: RHIREPRO_JOB_URL(dbJob.id),
    };
    result[categorize(dbJob)].push(job);
  }

  return result;
}
