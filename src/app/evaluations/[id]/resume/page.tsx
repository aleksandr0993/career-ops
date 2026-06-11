import { notFound } from "next/navigation";
import { getOrGenerateTailoredResume } from "@/actions/generated-content";
import { TailoredResumeEditor } from "@/components/resume/tailored-resume-editor";

export default async function TailoredResumePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const generated = await getOrGenerateTailoredResume(id);

  if (!generated) notFound();

  return (
    <TailoredResumeEditor
      evaluationId={id}
      generatedResumeId={generated.id}
      initialMarkdown={generated.markdown_content}
    />
  );
}
