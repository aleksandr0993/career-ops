/** Supabase table names (co_ prefix to coexist in shared project) */
export const TABLES = {
  profiles: "profiles",
  resumes: "co_resumes",
  jobs: "co_jobs",
  evaluations: "co_evaluations",
  generatedResumes: "co_generated_resumes",
  interviewPrepPacks: "co_interview_prep_packs",
} as const;

export const STORAGE_BUCKETS = {
  resumes: "co-resumes",
} as const;
