"use server";

import { getEvaluation } from "@/actions/evaluation";
import { generateTailoredResume, generateInterviewPrep } from "@/lib/ai/pipeline";
import { demoStore } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";
import type { Evaluation, ParsedJob, ParsedResume } from "@/types";

export async function getOrGenerateTailoredResume(evaluationId: string) {
  const data = await getEvaluation(evaluationId);
  if (!data) return null;

  const evaluation = data.evaluation as Evaluation;
  const job = data.job;
  const resume = data.resume;

  if (isDemoMode()) {
    const existing = demoStore.getGeneratedResumeByEvaluation(evaluationId);
    if (existing) return existing;

    const result = await generateTailoredResume(
      job?.parsed_data as ParsedJob,
      resume?.parsed_data as ParsedResume,
      resume?.raw_text ?? ""
    );

    return demoStore.createGeneratedResume({
      evaluation_id: evaluationId,
      user_id: evaluation.user_id,
      markdown_content: result.markdown,
      version: 1,
    });
  }

  const supabase = await createClient();
  const { data: existing } = await supabase
    .from(TABLES.generatedResumes)
    .select("*")
    .eq("evaluation_id", evaluationId)
    .single();

  if (existing) return existing;

  const result = await generateTailoredResume(
    job?.parsed_data as ParsedJob,
    resume?.parsed_data as ParsedResume,
    resume?.raw_text ?? ""
  );

  const { data: created } = await supabase
    .from(TABLES.generatedResumes)
    .insert({
      evaluation_id: evaluationId,
      user_id: evaluation.user_id,
      markdown_content: result.markdown,
    })
    .select()
    .single();

  return created;
}

export async function getOrGenerateInterviewPrep(evaluationId: string) {
  const data = await getEvaluation(evaluationId);
  if (!data) return null;

  const evaluation = data.evaluation as Evaluation;
  const job = data.job;
  const resume = data.resume;

  const evalForPrep = {
    grade: evaluation.grade!,
    fit_score: evaluation.fit_score!,
    ats_score: evaluation.ats_score!,
    verdict: evaluation.verdict!,
    matched_skills: evaluation.matched_skills,
    missing_skills: evaluation.missing_skills,
    seniority_fit: evaluation.seniority_fit,
    score_breakdown: evaluation.score_breakdown,
    top_strengths: evaluation.top_strengths,
    top_risks: evaluation.top_risks,
    resume_fixes: evaluation.resume_fixes,
    interview_risks: evaluation.interview_risks,
    suggested_actions: evaluation.suggested_actions,
  };

  if (isDemoMode()) {
    const existing = demoStore.getInterviewPrepByEvaluation(evaluationId);
    if (existing) return existing;

    const result = await generateInterviewPrep(
      job?.parsed_data as ParsedJob,
      resume?.parsed_data as ParsedResume,
      evalForPrep
    );

    return demoStore.createInterviewPrep({
      evaluation_id: evaluationId,
      user_id: evaluation.user_id,
      content: result.content,
    });
  }

  const supabase = await createClient();
  const { data: existing } = await supabase
    .from(TABLES.interviewPrepPacks)
    .select("*")
    .eq("evaluation_id", evaluationId)
    .single();

  if (existing) return existing;

  const result = await generateInterviewPrep(
    job?.parsed_data as ParsedJob,
    resume?.parsed_data as ParsedResume,
    evalForPrep
  );

  const { data: created } = await supabase
    .from(TABLES.interviewPrepPacks)
    .insert({
      evaluation_id: evaluationId,
      user_id: evaluation.user_id,
      content: result.content,
    })
    .select()
    .single();

  return created;
}

export async function updateGeneratedResume(id: string, markdown: string) {
  if (isDemoMode()) {
    return { success: true };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from(TABLES.generatedResumes)
    .update({ markdown_content: markdown })
    .eq("id", id);

  return { success: !error, error: error?.message };
}
