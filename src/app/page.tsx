import Link from "next/link";
import {
  Target,
  BarChart3,
  FileCheck,
  MessageSquare,
  ArrowRight,
  Shield,
  Zap,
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

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Target className="h-4 w-4" />
            </div>
            <span className="font-semibold">Career-Ops</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Войти</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Начать бесплатно</Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="gradient-hero px-4 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <Badge className="mb-6 bg-white/20 text-white hover:bg-white/30">
            Data Analyst · Data Scientist · ML Engineer · Product Analyst
          </Badge>
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Стоит ли откликаться на эту вакансию?
          </h1>
          <p className="mx-auto mb-4 max-w-2xl text-lg text-white/85">
            Career-Ops — не универсальный конструктор резюме. Это оценщик вакансий
            для специалистов Data / ML / Analytics: оценка fit, ATS-совместимость
            и подготовка к интервью для международных ролей.
          </p>
          <p className="mx-auto mb-8 max-w-xl text-sm text-white/70">
            Вставьте текст вакансии и загрузите резюме — без парсинга сайтов на старте.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/evaluations/new">
                Evaluate a Job
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10"
              asChild
            >
              <Link href="/dashboard">View Dashboard</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="mb-4 text-center text-3xl font-bold">
          Командный центр откликов в Data / ML / Analytics
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          Сначала A–F оценка fit — главный hook. Затем ATS-резюме под вакансию и
          interview prep — то, чего нет у обычных ATS-checker&apos;ов.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title}>
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="border-t bg-muted/30 px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center text-3xl font-bold">How it works</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {i + 1}
                </div>
                <h3 className="mb-2 font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <Shield className="mx-auto mb-4 h-10 w-10 text-primary" />
        <h2 className="mb-4 text-2xl font-bold">Honest evaluation, no invented experience</h2>
        <p className="mb-8 text-muted-foreground">
          Unlike generic resume builders, Career-Ops never fabricates skills or
          achievements. Every recommendation is grounded in your actual resume.
          Missing skills are flagged clearly — so you know exactly where you stand.
        </p>
        <Button size="lg" asChild>
          <Link href="/evaluations/new">Try Your First Evaluation</Link>
        </Button>
      </section>

      <footer className="border-t px-4 py-8 text-center text-sm text-muted-foreground">
        Career-Ops — для русскоязычных Data Analyst, Data Scientist, ML Engineer и Product Analyst, идущих на международный рынок.
      </footer>
    </div>
  );
}

const features = [
  {
    icon: BarChart3,
    title: "A–F Fit Grade",
    description:
      "Get a clear verdict: apply now, apply after edits, maybe, or skip. Based on 7 weighted scoring criteria.",
  },
  {
    icon: FileCheck,
    title: "ATS Match Score",
    description:
      "See how well your resume matches job keywords and what skills are missing from your profile.",
  },
  {
    icon: Zap,
    title: "Resume Improvement Plan",
    description:
      "Targeted fixes grounded in your actual experience — quick wins and rewrites, not generic advice.",
  },
  {
    icon: FileCheck,
    title: "Tailored ATS Resume",
    description:
      "Get an ATS-friendly resume rewritten for the specific job, with editable markdown and PDF export.",
  },
  {
    icon: MessageSquare,
    title: "Interview Prep Pack",
    description:
      "Recruiter, technical, behavioral, and project questions — plus strategies for skill gaps.",
  },
  {
    icon: Shield,
    title: "No Hallucinations",
    description:
      "AI safety rules ensure we never invent companies, dates, metrics, or tools you haven't listed.",
  },
];

const steps = [
  {
    title: "Paste job & resume",
    description: "Add the job description and upload or paste your resume. PDF and DOCX supported.",
  },
  {
    title: "Get your evaluation",
    description: "Receive fit grade, ATS score, matched/missing skills, and a clear apply/skip verdict.",
  },
  {
    title: "Prepare to apply",
    description: "Use the tailored resume and 7-day interview prep plan to maximize your callback rate.",
  },
];
