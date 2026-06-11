export type JobRole =
  | "data_analyst"
  | "data_scientist"
  | "ml_engineer"
  | "product_analyst";

export interface SeedJob {
  id: string;
  role: JobRole;
  title: string;
  company: string;
  location: string;
  seniority: string;
  description: string;
}

export interface SeedResume {
  id: string;
  label: string;
  targetRole: JobRole | "general";
  seniority: string;
  qualityNote: string;
  text: string;
}

export const JOB_ROLE_LABELS: Record<JobRole, string> = {
  data_analyst: "Data Analyst",
  data_scientist: "Data Scientist",
  ml_engineer: "ML Engineer",
  product_analyst: "Product Analyst",
};
