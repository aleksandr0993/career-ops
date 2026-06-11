import { completeJSON } from "@/lib/ai/provider";
import {
  normalizeScoreBreakdown,
  scoreToGrade,
  gradeToVerdict,
} from "@/lib/scoring/evaluation-scoring";
import type {
  ParsedJob,
  ParsedResume,
  FitEvaluationResult,
  ImprovementPlan,
  InterviewPrepContent,
} from "@/types";

export async function parseJobDescription(rawDescription: string) {
  const { data, meta } = await completeJSON<ParsedJob>(
    "parse-job-description",
    rawDescription
  );
  return { parsed: data, meta };
}

export async function parseResume(rawText: string) {
  const { data, meta } = await completeJSON<ParsedResume>(
    "parse-resume",
    rawText
  );
  return { parsed: data, meta };
}

export async function evaluateFit(
  parsedJob: ParsedJob,
  parsedResume: ParsedResume,
  jobDescription: string,
  resumeText: string
) {
  const context = {
    job: JSON.stringify(parsedJob, null, 2),
    resume: JSON.stringify(parsedResume, null, 2),
  };

  const userContent = `## Job Description\n${jobDescription}\n\n## Parsed Job Data\n${context.job}\n\n## Resume\n${resumeText}\n\n## Parsed Resume Data\n${context.resume}`;

  const { data, meta } = await completeJSON<{
    score_breakdown: Record<string, number>;
    ats_score: number;
    matched_skills: FitEvaluationResult["matched_skills"];
    missing_skills: FitEvaluationResult["missing_skills"];
    seniority_fit: FitEvaluationResult["seniority_fit"];
    top_strengths: string[];
    top_risks: string[];
    resume_fixes: FitEvaluationResult["resume_fixes"];
    interview_risks: string[];
    suggested_actions: string[];
  }>("evaluate-fit", userContent);

  const scoreBreakdown = normalizeScoreBreakdown(data.score_breakdown);
  const grade = scoreToGrade(scoreBreakdown.total);
  const verdict = gradeToVerdict(grade);

  const result: FitEvaluationResult = {
    grade,
    fit_score: scoreBreakdown.total,
    ats_score: data.ats_score,
    verdict,
    matched_skills: data.matched_skills,
    missing_skills: data.missing_skills,
    seniority_fit: data.seniority_fit,
    score_breakdown: scoreBreakdown,
    top_strengths: data.top_strengths,
    top_risks: data.top_risks,
    resume_fixes: data.resume_fixes,
    interview_risks: data.interview_risks,
    suggested_actions: data.suggested_actions,
  };

  return { result, meta, rawResponse: data };
}

export async function generateImprovementPlan(
  parsedJob: ParsedJob,
  parsedResume: ParsedResume,
  evaluation: FitEvaluationResult
) {
  const userContent = JSON.stringify(
    { job: parsedJob, resume: parsedResume, evaluation },
    null,
    2
  );

  const { data, meta } = await completeJSON<ImprovementPlan>(
    "generate-resume-improvement-plan",
    userContent
  );

  return { plan: data, meta };
}

export async function generateTailoredResume(
  parsedJob: ParsedJob,
  parsedResume: ParsedResume,
  resumeText: string
) {
  const userContent = `## Target Job\n${JSON.stringify(parsedJob, null, 2)}\n\n## Original Resume\n${resumeText}\n\n## Parsed Resume\n${JSON.stringify(parsedResume, null, 2)}`;

  const { data, meta } = await completeJSON<{ markdown_content: string }>(
    "generate-tailored-resume",
    userContent
  );

  return { markdown: data.markdown_content, meta };
}

export async function generateInterviewPrep(
  parsedJob: ParsedJob,
  parsedResume: ParsedResume,
  evaluation: FitEvaluationResult
) {
  const userContent = JSON.stringify(
    { job: parsedJob, resume: parsedResume, evaluation },
    null,
    2
  );

  const { data, meta } = await completeJSON<InterviewPrepContent>(
    "generate-interview-prep",
    userContent
  );

  return { content: data, meta };
}

export async function runEvaluationPipeline(
  jobDescription: string,
  resumeText: string
) {
  const jobResult = await parseJobDescription(jobDescription);
  const resumeResult = await parseResume(resumeText);
  const evalResult = await evaluateFit(
    jobResult.parsed,
    resumeResult.parsed,
    jobDescription,
    resumeText
  );
  const planResult = await generateImprovementPlan(
    jobResult.parsed,
    resumeResult.parsed,
    evalResult.result
  );

  return {
    parsedJob: jobResult.parsed,
    parsedResume: resumeResult.parsed,
    evaluation: evalResult.result,
    improvementPlan: planResult.plan,
    aiMeta: {
      job: jobResult.meta,
      resume: resumeResult.meta,
      evaluation: evalResult.meta,
      improvementPlan: planResult.meta,
    },
    rawAiResponse: evalResult.rawResponse,
  };
}
