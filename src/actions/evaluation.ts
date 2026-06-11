"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getEffectiveUserId, isDemoMode, checkEvaluationLimit, incrementEvaluationUsage } from "@/lib/auth";
import { extractResumeText } from "@/lib/parsers/resume-parser";
import { runEvaluationPipeline } from "@/lib/ai/pipeline";
import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";
import { demoStore } from "@/lib/demo-store";
import type { NewEvaluationResult, ResumeSourceType } from "@/types";

export async function createEvaluation(formData: FormData): Promise<NewEvaluationResult> {
  try {
    const userId = await getEffectiveUserId();
    const jobDescription = (formData.get("jobDescription") as string)?.trim();
    const jobUrl = (formData.get("jobUrl") as string)?.trim() || null;
    const jobTitle = (formData.get("jobTitle") as string)?.trim() || null;
    const company = (formData.get("company") as string)?.trim() || null;
    const resumeTextInput = (formData.get("resumeText") as string)?.trim();
    const resumeSourceType = formData.get("resumeSourceType") as ResumeSourceType;
    const resumeFile = formData.get("resumeFile") as File | null;

    if (!jobDescription || jobDescription.length < 50) {
      return { success: false, error: "Job description must be at least 50 characters." };
    }

    let resumeText = resumeTextInput;
    let sourceType: ResumeSourceType = resumeSourceType || "paste";
    let fileName: string | null = null;

    if (resumeFile && resumeFile.size > 0) {
      const extracted = await extractResumeText(resumeFile);
      resumeText = extracted.text;
      sourceType = extracted.sourceType;
      fileName = resumeFile.name;
    }

    if (!resumeText || resumeText.length < 100) {
      return {
        success: false,
        error: "Resume must be at least 100 characters. Upload a PDF/DOCX or paste your resume text.",
      };
    }

    if (!isDemoMode()) {
      const limit = await checkEvaluationLimit(userId);
      if (!limit.allowed) {
        return {
          success: false,
          error: `Лимит оценок исчерпан (${limit.used}/${limit.limit}). Перейдите на Pro в настройках.`,
        };
      }
    }

    if (isDemoMode()) {
      return createDemoEvaluation({
        userId,
        jobDescription,
        jobUrl,
        jobTitle,
        company,
        resumeText,
        sourceType,
        fileName,
      });
    }

    return createSupabaseEvaluation({
      userId,
      jobDescription,
      jobUrl,
      jobTitle,
      company,
      resumeText,
      sourceType,
      fileName,
    });
  } catch (error) {
    console.error("createEvaluation error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create evaluation.",
    };
  }
}

async function createDemoEvaluation(params: {
  userId: string;
  jobDescription: string;
  jobUrl: string | null;
  jobTitle: string | null;
  company: string | null;
  resumeText: string;
  sourceType: ResumeSourceType;
  fileName: string | null;
}): Promise<NewEvaluationResult> {
  const pipeline = await runEvaluationPipeline(
    params.jobDescription,
    params.resumeText
  );

  const resume = demoStore.createResume({
    user_id: params.userId,
    title: params.fileName ?? "Pasted Resume",
    source_type: params.sourceType,
    raw_text: params.resumeText,
    parsed_data: pipeline.parsedResume,
    file_path: null,
    file_name: params.fileName,
  });

  const job = demoStore.createJob({
    user_id: params.userId,
    title: params.jobTitle ?? pipeline.parsedJob.title ?? null,
    company: params.company ?? pipeline.parsedJob.company ?? null,
    location: pipeline.parsedJob.location ?? null,
    job_url: params.jobUrl,
    raw_description: params.jobDescription,
    parsed_data: pipeline.parsedJob,
  });

  const evaluation = demoStore.createEvaluation({
    user_id: params.userId,
    resume_id: resume.id,
    job_id: job.id,
    status: "completed",
    grade: pipeline.evaluation.grade,
    fit_score: pipeline.evaluation.fit_score,
    ats_score: pipeline.evaluation.ats_score,
    verdict: pipeline.evaluation.verdict,
    matched_skills: pipeline.evaluation.matched_skills,
    missing_skills: pipeline.evaluation.missing_skills,
    seniority_fit: pipeline.evaluation.seniority_fit,
    score_breakdown: pipeline.evaluation.score_breakdown,
    top_strengths: pipeline.evaluation.top_strengths,
    top_risks: pipeline.evaluation.top_risks,
    resume_fixes: pipeline.evaluation.resume_fixes,
    interview_risks: pipeline.evaluation.interview_risks,
    suggested_actions: pipeline.evaluation.suggested_actions,
    improvement_plan: pipeline.improvementPlan,
    ai_provider: pipeline.aiMeta.evaluation.provider,
    ai_model: pipeline.aiMeta.evaluation.model,
    raw_ai_response: pipeline.rawAiResponse as Record<string, unknown>,
    error_message: null,
  });

  redirect(`/evaluations/${evaluation.id}`);
}

async function createSupabaseEvaluation(params: {
  userId: string;
  jobDescription: string;
  jobUrl: string | null;
  jobTitle: string | null;
  company: string | null;
  resumeText: string;
  sourceType: ResumeSourceType;
  fileName: string | null;
}): Promise<NewEvaluationResult> {
  const supabase = await createClient();

  const { data: resume, error: resumeError } = await supabase
    .from(TABLES.resumes)
    .insert({
      user_id: params.userId,
      title: params.fileName ?? "Pasted Resume",
      source_type: params.sourceType,
      raw_text: params.resumeText,
      file_name: params.fileName,
    })
    .select()
    .single();

  if (resumeError) throw new Error(resumeError.message);

  const { data: job, error: jobError } = await supabase
    .from(TABLES.jobs)
    .insert({
      user_id: params.userId,
      title: params.jobTitle,
      company: params.company,
      job_url: params.jobUrl,
      raw_description: params.jobDescription,
    })
    .select()
    .single();

  if (jobError) throw new Error(jobError.message);

  const { data: evaluation, error: evalError } = await supabase
    .from(TABLES.evaluations)
    .insert({
      user_id: params.userId,
      resume_id: resume.id,
      job_id: job.id,
      status: "processing",
    })
    .select()
    .single();

  if (evalError) throw new Error(evalError.message);

  try {
    const pipeline = await runEvaluationPipeline(
      params.jobDescription,
      params.resumeText
    );

    await supabase
      .from(TABLES.resumes)
      .update({ parsed_data: pipeline.parsedResume })
      .eq("id", resume.id);

    await supabase
      .from(TABLES.jobs)
      .update({
        parsed_data: pipeline.parsedJob,
        title: params.jobTitle ?? pipeline.parsedJob.title,
        company: params.company ?? pipeline.parsedJob.company,
        location: pipeline.parsedJob.location,
      })
      .eq("id", job.id);

    await supabase
      .from(TABLES.evaluations)
      .update({
        status: "completed",
        grade: pipeline.evaluation.grade,
        fit_score: pipeline.evaluation.fit_score,
        ats_score: pipeline.evaluation.ats_score,
        verdict: pipeline.evaluation.verdict,
        matched_skills: pipeline.evaluation.matched_skills,
        missing_skills: pipeline.evaluation.missing_skills,
        seniority_fit: pipeline.evaluation.seniority_fit,
        score_breakdown: pipeline.evaluation.score_breakdown,
        top_strengths: pipeline.evaluation.top_strengths,
        top_risks: pipeline.evaluation.top_risks,
        resume_fixes: pipeline.evaluation.resume_fixes,
        interview_risks: pipeline.evaluation.interview_risks,
        suggested_actions: pipeline.evaluation.suggested_actions,
        improvement_plan: pipeline.improvementPlan,
        ai_provider: pipeline.aiMeta.evaluation.provider,
        ai_model: pipeline.aiMeta.evaluation.model,
        raw_ai_response: pipeline.rawAiResponse,
      })
      .eq("id", evaluation.id);
  } catch (pipelineError) {
    await supabase
      .from(TABLES.evaluations)
      .update({
        status: "failed",
        error_message:
          pipelineError instanceof Error
            ? pipelineError.message
            : "Pipeline failed",
      })
      .eq("id", evaluation.id);
    throw pipelineError;
  }

  revalidatePath("/dashboard");
  await incrementEvaluationUsage(params.userId);
  redirect(`/evaluations/${evaluation.id}`);
}

export async function getEvaluation(id: string) {
  if (isDemoMode()) {
    const evaluation = demoStore.getEvaluation(id);
    if (!evaluation) return null;
    const resume = demoStore.getResume(evaluation.resume_id);
    const job = demoStore.getJob(evaluation.job_id);
    return { evaluation, resume, job };
  }

  const supabase = await createClient();
  const { data: evaluation } = await supabase
    .from(TABLES.evaluations)
    .select("*")
    .eq("id", id)
    .single();

  if (!evaluation) return null;

  const { data: resume } = await supabase
    .from(TABLES.resumes)
    .select("*")
    .eq("id", evaluation.resume_id)
    .single();

  const { data: job } = await supabase
    .from(TABLES.jobs)
    .select("*")
    .eq("id", evaluation.job_id)
    .single();

  return { evaluation, resume, job };
}

export async function getEvaluations() {
  const userId = await getEffectiveUserId();

  if (isDemoMode()) {
    return demoStore.getEvaluationsByUser(userId);
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from(TABLES.evaluations)
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  return data ?? [];
}
