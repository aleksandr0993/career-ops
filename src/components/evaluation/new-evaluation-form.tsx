"use client";

import { useState, useTransition } from "react";
import {
  Upload,
  FileText,
  Link as LinkIcon,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { createEvaluation } from "@/actions/evaluation";
import {
  SEED_JOBS,
  SEED_RESUMES,
  JOB_ROLE_LABELS,
  getJobById,
  getResumeById,
  type JobRole,
} from "@/lib/seed";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ROLE_ORDER: JobRole[] = [
  "data_analyst",
  "data_scientist",
  "ml_engineer",
  "product_analyst",
];

interface NewEvaluationFormProps {
  sampleJobDescription?: string;
  sampleResume?: string;
}

export function NewEvaluationForm({
  sampleJobDescription,
  sampleResume,
}: NewEvaluationFormProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [resumeTab, setResumeTab] = useState<"paste" | "upload">("paste");
  const [jobDescription, setJobDescription] = useState(sampleJobDescription ?? "");
  const [resumeText, setResumeText] = useState(sampleResume ?? "");
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [selectedJobId, setSelectedJobId] = useState<string>("");
  const [selectedResumeId, setSelectedResumeId] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setResumeTab("upload");
    }
  }

  function handleJobSelect(jobId: string) {
    setSelectedJobId(jobId);
    const job = getJobById(jobId);
    if (job) {
      setJobDescription(job.description);
      setJobTitle(job.title);
      setCompany(job.company);
    }
  }

  function handleResumeSelect(resumeId: string) {
    setSelectedResumeId(resumeId);
    const resume = getResumeById(resumeId);
    if (resume) {
      setResumeText(resume.text);
      setResumeTab("paste");
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);
    formData.set("jobDescription", jobDescription);
    formData.set("jobTitle", jobTitle);
    formData.set("company", company);
    formData.set("resumeSourceType", resumeTab === "upload" ? "pdf" : "paste");

    if (resumeTab === "paste") {
      formData.set("resumeText", resumeText);
    } else if (selectedFile) {
      formData.set("resumeFile", selectedFile);
    }

    startTransition(async () => {
      const result = await createEvaluation(formData);
      if (result && !result.success && result.error) {
        setError(result.error);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <Card className="border-dashed">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Тестовые образцы</CardTitle>
          <CardDescription>
            10 вакансий (Data Analyst, DS, ML Engineer, Product Analyst) и 5
            синтетических резюме для проверки качества A–F оценки
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Образец вакансии</Label>
            <Select value={selectedJobId} onValueChange={handleJobSelect}>
              <SelectTrigger>
                <SelectValue placeholder="Выберите вакансию..." />
              </SelectTrigger>
              <SelectContent>
                {ROLE_ORDER.map((role) => (
                  <SelectGroup key={role}>
                    <SelectLabel>{JOB_ROLE_LABELS[role]}</SelectLabel>
                    {SEED_JOBS.filter((j) => j.role === role).map((job) => (
                      <SelectItem key={job.id} value={job.id}>
                        {job.title} — {job.company}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Образец резюме</Label>
            <Select value={selectedResumeId} onValueChange={handleResumeSelect}>
              <SelectTrigger>
                <SelectValue placeholder="Выберите персону..." />
              </SelectTrigger>
              <SelectContent>
                {SEED_RESUMES.map((resume) => (
                  <SelectItem key={resume.id} value={resume.id}>
                    {resume.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Job Description
            </CardTitle>
            <CardDescription>
              Вставьте полный текст вакансии. Scraping — позже; сейчас paste-first.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="jobTitle">Job Title (optional)</Label>
                <Input
                  id="jobTitle"
                  name="jobTitle"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="Senior Data Analyst"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company (optional)</Label>
                <Input
                  id="company"
                  name="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="TechCorp"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="jobUrl" className="flex items-center gap-1">
                <LinkIcon className="h-3 w-3" />
                Job URL (optional, for future use)
              </Label>
              <Input
                id="jobUrl"
                name="jobUrl"
                type="url"
                placeholder="https://company.com/jobs/123"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="jobDescription">Job Description *</Label>
              <Textarea
                id="jobDescription"
                name="jobDescription"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the complete job description here..."
                className="min-h-[320px] font-mono text-xs"
                required
              />
              <p className="text-xs text-muted-foreground">
                {jobDescription.length} characters (minimum 50)
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Your Resume
            </CardTitle>
            <CardDescription>
              Загрузите PDF/DOCX или вставьте текст. Опыт не выдумываем — только анализируем.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs
              value={resumeTab}
              onValueChange={(v) => setResumeTab(v as "paste" | "upload")}
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="paste">Paste Text</TabsTrigger>
                <TabsTrigger value="upload">Upload File</TabsTrigger>
              </TabsList>

              <TabsContent value="paste" className="space-y-2 pt-4">
                <Label htmlFor="resumeText">Resume Text *</Label>
                <Textarea
                  id="resumeText"
                  name="resumeText"
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste your full resume text here..."
                  className="min-h-[320px] font-mono text-xs"
                />
                <p className="text-xs text-muted-foreground">
                  {resumeText.length} characters (minimum 100)
                </p>
              </TabsContent>

              <TabsContent value="upload" className="space-y-4 pt-4">
                <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 transition-colors hover:border-muted-foreground/50">
                  <Upload className="mb-4 h-10 w-10 text-muted-foreground" />
                  <Label
                    htmlFor="resumeFile"
                    className="cursor-pointer text-sm font-medium text-primary hover:underline"
                  >
                    Choose PDF or DOCX file
                  </Label>
                  <Input
                    id="resumeFile"
                    name="resumeFile"
                    type="file"
                    accept=".pdf,.docx"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <p className="mt-2 text-xs text-muted-foreground">
                    Max 10MB. PDF and DOCX supported.
                  </p>
                  {selectedFile && (
                    <Badge variant="secondary" className="mt-4">
                      {selectedFile.name} ({(selectedFile.size / 1024).toFixed(0)} KB)
                    </Badge>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between rounded-lg border bg-muted/50 p-4">
        <div>
          <p className="text-sm font-medium">Готовы к оценке?</p>
          <p className="text-xs text-muted-foreground">
            Сначала A–F fit grade, затем ATS-резюме и interview prep.
          </p>
        </div>
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="animate-spin" />
              Analyzing...
            </>
          ) : (
            "Run Evaluation"
          )}
        </Button>
      </div>
    </form>
  );
}
