export type Grade = "A" | "B" | "C" | "D" | "F";
export type Verdict = "apply_now" | "apply_after_edits" | "maybe" | "skip";
export type EvaluationStatus = "pending" | "processing" | "completed" | "failed";
export type ResumeSourceType = "paste" | "pdf" | "docx";

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  locale: string;
  plan: "free" | "pro" | "team";
  stripe_customer_id: string | null;
  evaluations_used: number;
  evaluations_limit: number;
  created_at: string;
  updated_at: string;
}

export interface Resume {
  id: string;
  user_id: string;
  title: string;
  source_type: ResumeSourceType;
  raw_text: string;
  parsed_data: ParsedResume;
  file_path: string | null;
  file_name: string | null;
  created_at: string;
  updated_at: string;
}

export interface Job {
  id: string;
  user_id: string;
  title: string | null;
  company: string | null;
  location: string | null;
  job_url: string | null;
  raw_description: string;
  parsed_data: ParsedJob;
  created_at: string;
  updated_at: string;
}

export interface Evaluation {
  id: string;
  user_id: string;
  resume_id: string;
  job_id: string;
  status: EvaluationStatus;
  grade: Grade | null;
  fit_score: number | null;
  ats_score: number | null;
  verdict: Verdict | null;
  matched_skills: SkillMatch[];
  missing_skills: SkillMatch[];
  seniority_fit: SeniorityFit;
  score_breakdown: ScoreBreakdown;
  top_strengths: string[];
  top_risks: string[];
  resume_fixes: ResumeFix[];
  interview_risks: string[];
  suggested_actions: string[];
  improvement_plan: ImprovementPlan;
  ai_provider: string | null;
  ai_model: string | null;
  raw_ai_response: Record<string, unknown>;
  error_message: string | null;
  created_at: string;
  updated_at: string;
}

export interface GeneratedResume {
  id: string;
  evaluation_id: string;
  user_id: string;
  markdown_content: string;
  version: number;
  created_at: string;
  updated_at: string;
}

export interface InterviewPrepPack {
  id: string;
  evaluation_id: string;
  user_id: string;
  content: InterviewPrepContent;
  created_at: string;
  updated_at: string;
}

export interface ParsedJob {
  title?: string;
  company?: string;
  location?: string;
  seniority_level?: string;
  required_skills?: string[];
  preferred_skills?: string[];
  responsibilities?: string[];
  qualifications?: string[];
  keywords?: string[];
}

export interface ParsedResume {
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  summary?: string;
  skills?: string[];
  experience?: ResumeExperience[];
  education?: ResumeEducation[];
  projects?: ResumeProject[];
  certifications?: string[];
  languages?: string[];
}

export interface ResumeExperience {
  company: string;
  title: string;
  start_date?: string;
  end_date?: string;
  bullets: string[];
  inferred?: boolean;
}

export interface ResumeEducation {
  institution: string;
  degree?: string;
  field?: string;
  end_date?: string;
}

export interface ResumeProject {
  name: string;
  description?: string;
  technologies?: string[];
  bullets?: string[];
}

export interface SkillMatch {
  skill: string;
  evidence?: string;
  confidence: "high" | "medium" | "low" | "inferred";
}

export interface SeniorityFit {
  job_level: string;
  candidate_level: string;
  match: "strong" | "partial" | "weak" | "overqualified" | "underqualified";
  explanation: string;
}

export interface ScoreBreakdown {
  must_have_skills: number;
  seniority_match: number;
  relevant_projects: number;
  business_impact: number;
  ats_keywords: number;
  interview_readiness: number;
  red_flags: number;
  total: number;
}

export interface ResumeFix {
  priority: "high" | "medium" | "low";
  section: string;
  issue: string;
  suggestion: string;
}

export interface ImprovementPlan {
  summary: string;
  quick_wins: string[];
  rewrites: string[];
  missing_evidence: string[];
  timeline: string;
}

export interface InterviewPrepContent {
  recruiter_questions: InterviewQuestion[];
  technical_questions: InterviewQuestion[];
  project_questions: InterviewQuestion[];
  behavioral_questions: InterviewQuestion[];
  gap_responses: GapResponse[];
  prep_plan: PrepDay[];
}

export interface InterviewQuestion {
  question: string;
  why_asked: string;
  suggested_answer: string;
  tips?: string[];
}

export interface GapResponse {
  gap: string;
  strategy: string;
  sample_answer: string;
}

export interface PrepDay {
  day: number;
  focus: string;
  tasks: string[];
}

export interface FitEvaluationResult {
  grade: Grade;
  fit_score: number;
  ats_score: number;
  verdict: Verdict;
  matched_skills: SkillMatch[];
  missing_skills: SkillMatch[];
  seniority_fit: SeniorityFit;
  score_breakdown: ScoreBreakdown;
  top_strengths: string[];
  top_risks: string[];
  resume_fixes: ResumeFix[];
  interview_risks: string[];
  suggested_actions: string[];
}

export interface NewEvaluationInput {
  jobDescription: string;
  jobUrl?: string;
  jobTitle?: string;
  company?: string;
  resumeText?: string;
  resumeFile?: File;
  resumeSourceType: ResumeSourceType;
}

export interface NewEvaluationResult {
  success: boolean;
  evaluationId?: string;
  error?: string;
}
