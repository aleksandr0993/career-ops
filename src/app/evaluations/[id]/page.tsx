import { notFound } from "next/navigation";
import { getEvaluation } from "@/actions/evaluation";
import { EvaluationResult } from "@/components/evaluation/evaluation-result";
import type { Evaluation, Job, Resume } from "@/types";

export default async function EvaluationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getEvaluation(id);

  if (!data) notFound();

  return (
    <EvaluationResult
      evaluation={data.evaluation as Evaluation}
      job={data.job as Job | null}
      resume={data.resume as Resume | null}
    />
  );
}
