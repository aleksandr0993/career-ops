"use client";

import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  MessageSquare,
  CheckCircle2,
  AlertTriangle,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  gradeColor,
  verdictLabel,
} from "@/lib/utils";
import { gradeDescription } from "@/lib/scoring/evaluation-scoring";
import type { Evaluation, Job, Resume, SkillMatch, ResumeFix } from "@/types";

interface EvaluationResultProps {
  evaluation: Evaluation;
  job: Job | null;
  resume: Resume | null;
}

export function EvaluationResult({
  evaluation,
  job,
  resume,
}: EvaluationResultProps) {
  if (evaluation.status === "failed") {
    return (
      <div className="space-y-4">
        <Button variant="ghost" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-800">Evaluation Failed</CardTitle>
            <CardDescription className="text-red-700">
              {evaluation.error_message ?? "An unknown error occurred."}
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const breakdown = evaluation.score_breakdown;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Button variant="ghost" size="sm" asChild className="mb-2 -ml-2">
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" />
              Dashboard
            </Link>
          </Button>
          <h1 className="text-3xl font-bold tracking-tight">
            {job?.title ?? "Job Evaluation"}
          </h1>
          {job?.company && (
            <p className="text-muted-foreground">{job.company}</p>
          )}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href={`/evaluations/${evaluation.id}/resume`}>
              <FileText className="h-4 w-4" />
              Tailored Resume
            </Link>
          </Button>
          <Button asChild>
            <Link href={`/evaluations/${evaluation.id}/interview`}>
              <MessageSquare className="h-4 w-4" />
              Interview Prep
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader className="text-center">
            {evaluation.grade && (
              <div
                className={`mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-2xl border-2 text-5xl font-bold ${gradeColor(evaluation.grade)}`}
              >
                {evaluation.grade}
              </div>
            )}
            <CardTitle>{evaluation.grade ? gradeDescription(evaluation.grade) : "Evaluating..."}</CardTitle>
            {evaluation.verdict && (
              <Badge variant="secondary" className="mx-auto mt-2">
                {verdictLabel(evaluation.verdict)}
              </Badge>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            <ScoreRow label="Fit Score" value={evaluation.fit_score} />
            <ScoreRow label="ATS Score" value={evaluation.ats_score} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Score Breakdown
            </CardTitle>
            <CardDescription>Weighted scoring criteria</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {breakdown && (
              <>
                <BreakdownBar label="Must-have Skills (25%)" value={breakdown.must_have_skills} />
                <BreakdownBar label="Seniority Match (15%)" value={breakdown.seniority_match} />
                <BreakdownBar label="Relevant Projects (20%)" value={breakdown.relevant_projects} />
                <BreakdownBar label="Business Impact (15%)" value={breakdown.business_impact} />
                <BreakdownBar label="ATS Keywords (10%)" value={breakdown.ats_keywords} />
                <BreakdownBar label="Interview Readiness (10%)" value={breakdown.interview_readiness} />
                <BreakdownBar label="Red Flags (5%)" value={breakdown.red_flags} />
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {evaluation.seniority_fit && (
        <Card>
          <CardHeader>
            <CardTitle>Seniority Fit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="outline">Job: {evaluation.seniority_fit.job_level}</Badge>
              <Badge variant="outline">You: {evaluation.seniority_fit.candidate_level}</Badge>
              <Badge
                variant={
                  evaluation.seniority_fit.match === "strong"
                    ? "success"
                    : evaluation.seniority_fit.match === "partial"
                      ? "warning"
                      : "danger"
                }
              >
                {evaluation.seniority_fit.match}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {evaluation.seniority_fit.explanation}
            </p>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" />
              Matched Skills
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SkillList skills={evaluation.matched_skills} type="matched" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="h-5 w-5" />
              Missing Skills
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SkillList skills={evaluation.missing_skills} type="missing" />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ListCard title="Top Strengths" items={evaluation.top_strengths} variant="success" />
        <ListCard title="Top Risks" items={evaluation.top_risks} variant="danger" />
      </div>

      {evaluation.resume_fixes?.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Resume Fixes</CardTitle>
            <CardDescription>Prioritized improvements grounded in your resume</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {evaluation.resume_fixes.map((fix: ResumeFix, i: number) => (
              <div key={i} className="rounded-lg border p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Badge
                    variant={
                      fix.priority === "high"
                        ? "danger"
                        : fix.priority === "medium"
                          ? "warning"
                          : "secondary"
                    }
                  >
                    {fix.priority}
                  </Badge>
                  <span className="text-sm font-medium">{fix.section}</span>
                </div>
                <p className="mb-1 text-sm">{fix.issue}</p>
                <p className="text-sm text-muted-foreground">{fix.suggestion}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <ListCard title="Interview Risks" items={evaluation.interview_risks} />
        <ListCard title="Suggested Next Actions" items={evaluation.suggested_actions} />
      </div>

      {evaluation.improvement_plan?.summary && (
        <Card>
          <CardHeader>
            <CardTitle>Resume Improvement Plan</CardTitle>
            <CardDescription>{evaluation.improvement_plan.summary}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {evaluation.improvement_plan.quick_wins?.length > 0 && (
              <div>
                <h4 className="mb-2 text-sm font-semibold">Quick Wins</h4>
                <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                  {evaluation.improvement_plan.quick_wins.map((w: string, i: number) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            )}
            {evaluation.improvement_plan.timeline && (
              <p className="text-sm">
                <strong>Timeline:</strong> {evaluation.improvement_plan.timeline}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      <Separator />

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href={`/evaluations/${evaluation.id}/resume`}>
            <FileText className="h-4 w-4" />
            Generate Tailored Resume
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href={`/evaluations/${evaluation.id}/interview`}>
            <MessageSquare className="h-4 w-4" />
            Interview Prep Pack
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/evaluations/new">Evaluate Another Job</Link>
        </Button>
      </div>
    </div>
  );
}

function ScoreRow({ label, value }: { label: string; value: number | null }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span>{label}</span>
        <span className="font-semibold">{value != null ? `${Math.round(value)}%` : "—"}</span>
      </div>
      <Progress value={value ?? 0} />
    </div>
  );
}

function BreakdownBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span>{label}</span>
        <span className="font-medium">{Math.round(value)}%</span>
      </div>
      <Progress value={value} className="h-1.5" />
    </div>
  );
}

function SkillList({
  skills,
  type,
}: {
  skills: SkillMatch[];
  type: "matched" | "missing";
}) {
  if (!skills?.length) {
    return <p className="text-sm text-muted-foreground">None identified</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, i) => (
        <Badge
          key={i}
          variant={type === "matched" ? "success" : "danger"}
          className="text-xs"
        >
          {skill.skill}
          {skill.confidence === "inferred" && " (inferred)"}
        </Badge>
      ))}
    </div>
  );
}

function ListCard({
  title,
  items,
  variant,
}: {
  title: string;
  items: string[];
  variant?: "success" | "danger";
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle
          className={
            variant === "success"
              ? "text-emerald-700"
              : variant === "danger"
                ? "text-red-700"
                : ""
          }
        >
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {items?.length > 0 ? (
          <ul className="space-y-2">
            {items.map((item, i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="text-muted-foreground">•</span>
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">None identified</p>
        )}
      </CardContent>
    </Card>
  );
}
