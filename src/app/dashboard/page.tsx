import Link from "next/link";
import { Plus, FileSearch, TrendingUp } from "lucide-react";
import { getEvaluations } from "@/actions/evaluation";
import { isDemoMode } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { gradeColor, formatDate, verdictLabel } from "@/lib/utils";
import type { Evaluation } from "@/types";

export default async function DashboardPage() {
  const evaluations = (await getEvaluations()) as Evaluation[];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Your job evaluation command center
          </p>
        </div>
        <Button asChild>
          <Link href="/evaluations/new">
            <Plus className="h-4 w-4" />
            New Evaluation
          </Link>
        </Button>
      </div>

      {isDemoMode() && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <strong>Demo mode:</strong> Supabase is not configured. Evaluations are
          stored in memory for this session. Configure{" "}
          <code className="rounded bg-amber-100 px-1">.env.local</code> to
          persist data.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Evaluations</CardDescription>
            <CardTitle className="text-3xl">{evaluations.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Apply Now (A/B)</CardDescription>
            <CardTitle className="text-3xl">
              {evaluations.filter((e) => e.grade === "A" || e.grade === "B").length}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Avg Fit Score</CardDescription>
            <CardTitle className="text-3xl">
              {evaluations.length > 0
                ? Math.round(
                    evaluations.reduce((sum, e) => sum + (e.fit_score ?? 0), 0) /
                      evaluations.length
                  )
                : "—"}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {evaluations.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <FileSearch className="mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="mb-2 text-lg font-semibold">No evaluations yet</h3>
            <p className="mb-6 max-w-sm text-center text-sm text-muted-foreground">
              Paste a job description and your resume to get your first fit grade,
              ATS score, and improvement plan.
            </p>
            <Button asChild>
              <Link href="/evaluations/new">
                <Plus className="h-4 w-4" />
                Create First Evaluation
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Recent Evaluations</h2>
          <div className="grid gap-4">
            {evaluations.map((evaluation) => (
              <Link key={evaluation.id} href={`/evaluations/${evaluation.id}`}>
                <Card className="transition-colors hover:bg-accent/50">
                  <CardContent className="flex items-center justify-between p-6">
                    <div className="flex items-center gap-4">
                      {evaluation.grade && (
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-lg border text-xl font-bold ${gradeColor(evaluation.grade)}`}
                        >
                          {evaluation.grade}
                        </div>
                      )}
                      <div>
                        <p className="font-medium">
                          Evaluation #{evaluation.id.slice(0, 8)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(evaluation.created_at)}
                          {evaluation.verdict && (
                            <> · {verdictLabel(evaluation.verdict)}</>
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {evaluation.fit_score != null && (
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Fit Score</p>
                          <p className="flex items-center gap-1 font-semibold">
                            <TrendingUp className="h-4 w-4" />
                            {Math.round(evaluation.fit_score)}%
                          </p>
                        </div>
                      )}
                      <Badge
                        variant={
                          evaluation.status === "completed"
                            ? "success"
                            : evaluation.status === "failed"
                              ? "danger"
                              : "secondary"
                        }
                      >
                        {evaluation.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
