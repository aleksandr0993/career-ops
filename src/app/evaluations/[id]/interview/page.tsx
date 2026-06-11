import { notFound } from "next/navigation";
import { getOrGenerateInterviewPrep } from "@/actions/generated-content";
import { InterviewPrepView } from "@/components/interview/interview-prep-view";
import type { InterviewPrepContent } from "@/types";

export default async function InterviewPrepPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pack = await getOrGenerateInterviewPrep(id);

  if (!pack) notFound();

  return (
    <InterviewPrepView
      evaluationId={id}
      content={pack.content as InterviewPrepContent}
    />
  );
}
