"use client";

import { useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, Copy, Download, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { exportMarkdownToPdf } from "@/lib/pdf/export";
import { updateGeneratedResume } from "@/actions/generated-content";

interface TailoredResumeEditorProps {
  evaluationId: string;
  generatedResumeId: string;
  initialMarkdown: string;
}

export function TailoredResumeEditor({
  evaluationId,
  generatedResumeId,
  initialMarkdown,
}: TailoredResumeEditorProps) {
  const [markdown, setMarkdown] = useState(initialMarkdown);
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleExportPdf() {
    setIsExporting(true);
    try {
      await exportMarkdownToPdf(markdown, "tailored-resume");
    } finally {
      setIsExporting(false);
    }
  }

  async function handleSave() {
    await updateGeneratedResume(generatedResumeId, markdown);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Button variant="ghost" size="sm" asChild className="mb-2 -ml-2">
            <Link href={`/evaluations/${evaluationId}`}>
              <ArrowLeft className="h-4 w-4" />
              Back to Evaluation
            </Link>
          </Button>
          <h1 className="text-3xl font-bold tracking-tight">Tailored Resume</h1>
          <p className="text-muted-foreground">
            ATS-friendly resume optimized for this job. Edit freely — we never invent experience.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleCopy}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </Button>
          <Button variant="outline" onClick={handleExportPdf} disabled={isExporting}>
            <Download className="h-4 w-4" />
            {isExporting ? "Exporting..." : "Export PDF"}
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Edit Markdown</CardTitle>
            <CardDescription>
              Modify the resume content. All changes stay grounded in your original experience.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              className="min-h-[600px] font-mono text-xs"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preview</CardTitle>
            <CardDescription>ATS-friendly plain layout</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none rounded-lg border bg-white p-6">
              <ReactMarkdown>{markdown}</ReactMarkdown>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
