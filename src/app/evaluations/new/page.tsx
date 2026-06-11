import { NewEvaluationForm } from "@/components/evaluation/new-evaluation-form";

export default function NewEvaluationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">New Evaluation</h1>
        <p className="mt-2 text-muted-foreground">
          Paste a job description and your resume. Career-Ops will evaluate your
          fit, score ATS compatibility, and create an improvement plan.
        </p>
      </div>

      <NewEvaluationForm />
    </div>
  );
}
