"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { InterviewPrepContent } from "@/types";

interface InterviewPrepViewProps {
  evaluationId: string;
  content: InterviewPrepContent;
}

export function InterviewPrepView({
  evaluationId,
  content,
}: InterviewPrepViewProps) {
  return (
    <div className="space-y-8">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-2 -ml-2">
          <Link href={`/evaluations/${evaluationId}`}>
            <ArrowLeft className="h-4 w-4" />
            Back to Evaluation
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">Interview Prep Pack</h1>
        <p className="text-muted-foreground">
          Questions and strategies based on your resume and the target job.
        </p>
      </div>

      <QuestionSection
        title="Recruiter Screening"
        questions={content.recruiter_questions}
      />
      <QuestionSection
        title="Technical Questions"
        questions={content.technical_questions}
      />
      <QuestionSection
        title="Project Deep-Dive"
        questions={content.project_questions}
      />
      <QuestionSection
        title="Behavioral Questions"
        questions={content.behavioral_questions}
      />

      {content.gap_responses?.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>How to Answer If You Lack X</CardTitle>
            <CardDescription>
              Honest strategies for addressing skill gaps in interviews
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {content.gap_responses.map((gap, i) => (
              <div key={i} className="rounded-lg border p-4">
                <Badge variant="warning" className="mb-2">
                  Gap: {gap.gap}
                </Badge>
                <p className="mb-2 text-sm">
                  <strong>Strategy:</strong> {gap.strategy}
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>Sample answer:</strong> {gap.sample_answer}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {content.prep_plan?.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>7-Day Prep Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {content.prep_plan.map((day) => (
                <div key={day.day} className="rounded-lg border p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <Badge>Day {day.day}</Badge>
                    <span className="text-sm font-medium">{day.focus}</span>
                  </div>
                  <ul className="space-y-1">
                    {day.tasks.map((task, i) => (
                      <li key={i} className="text-xs text-muted-foreground">
                        • {task}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function QuestionSection({
  title,
  questions,
}: {
  title: string;
  questions: InterviewPrepContent["recruiter_questions"];
}) {
  if (!questions?.length) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{questions.length} questions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {questions.map((q, i) => (
          <div key={i} className="rounded-lg border p-4">
            <p className="mb-2 font-medium">{q.question}</p>
            <p className="mb-2 text-xs text-muted-foreground">
              Why asked: {q.why_asked}
            </p>
            <p className="mb-2 text-sm">{q.suggested_answer}</p>
            {(q.tips?.length ?? 0) > 0 && (
              <div className="flex flex-wrap gap-1">
                {q.tips!.map((tip, j) => (
                  <Badge key={j} variant="outline" className="text-xs">
                    {tip}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
