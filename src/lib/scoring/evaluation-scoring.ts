import type { ScoreBreakdown, Grade, Verdict } from "@/types";

export const SCORE_WEIGHTS = {
  must_have_skills: 0.25,
  seniority_match: 0.15,
  relevant_projects: 0.2,
  business_impact: 0.15,
  ats_keywords: 0.1,
  interview_readiness: 0.1,
  red_flags: 0.05,
} as const;

export function calculateTotalScore(breakdown: Omit<ScoreBreakdown, "total">): number {
  const total =
    breakdown.must_have_skills * SCORE_WEIGHTS.must_have_skills +
    breakdown.seniority_match * SCORE_WEIGHTS.seniority_match +
    breakdown.relevant_projects * SCORE_WEIGHTS.relevant_projects +
    breakdown.business_impact * SCORE_WEIGHTS.business_impact +
    breakdown.ats_keywords * SCORE_WEIGHTS.ats_keywords +
    breakdown.interview_readiness * SCORE_WEIGHTS.interview_readiness +
    breakdown.red_flags * SCORE_WEIGHTS.red_flags;

  return Math.round(total * 100) / 100;
}

export function scoreToGrade(score: number): Grade {
  if (score >= 85) return "A";
  if (score >= 72) return "B";
  if (score >= 58) return "C";
  if (score >= 40) return "D";
  return "F";
}

export function gradeToVerdict(grade: Grade): Verdict {
  switch (grade) {
    case "A":
      return "apply_now";
    case "B":
      return "apply_after_edits";
    case "C":
      return "maybe";
    default:
      return "skip";
  }
}

export function gradeDescription(grade: Grade): string {
  const descriptions: Record<Grade, string> = {
    A: "Strong fit — apply now",
    B: "Good fit — apply after minor edits",
    C: "Possible fit — needs resume rewrite",
    D: "Weak fit — high risk",
    F: "Skip or build missing experience first",
  };
  return descriptions[grade];
}

export function normalizeScoreBreakdown(
  raw: Partial<ScoreBreakdown>
): ScoreBreakdown {
  const breakdown: Omit<ScoreBreakdown, "total"> = {
    must_have_skills: clamp(raw.must_have_skills ?? 0),
    seniority_match: clamp(raw.seniority_match ?? 0),
    relevant_projects: clamp(raw.relevant_projects ?? 0),
    business_impact: clamp(raw.business_impact ?? 0),
    ats_keywords: clamp(raw.ats_keywords ?? 0),
    interview_readiness: clamp(raw.interview_readiness ?? 0),
    red_flags: clamp(raw.red_flags ?? 0),
  };

  return {
    ...breakdown,
    total: calculateTotalScore(breakdown),
  };
}

function clamp(value: number): number {
  return Math.max(0, Math.min(100, value));
}
