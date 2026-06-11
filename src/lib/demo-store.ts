import type {
  Evaluation,
  Job,
  Resume,
  GeneratedResume,
  InterviewPrepPack,
} from "@/types";

const DEMO_USER_ID = "00000000-0000-0000-0000-000000000001";

interface DemoStore {
  resumes: Map<string, Resume>;
  jobs: Map<string, Job>;
  evaluations: Map<string, Evaluation>;
  generatedResumes: Map<string, GeneratedResume>;
  interviewPreps: Map<string, InterviewPrepPack>;
}

function getStore(): DemoStore {
  const g = globalThis as typeof globalThis & { __careerOpsDemo?: DemoStore };
  if (!g.__careerOpsDemo) {
    g.__careerOpsDemo = {
      resumes: new Map(),
      jobs: new Map(),
      evaluations: new Map(),
      generatedResumes: new Map(),
      interviewPreps: new Map(),
    };
  }
  return g.__careerOpsDemo;
}

function generateId(): string {
  return crypto.randomUUID();
}

export const demoStore = {
  createResume(data: Omit<Resume, "id" | "created_at" | "updated_at">): Resume {
    const store = getStore();
    const resume: Resume = {
      ...data,
      id: generateId(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    store.resumes.set(resume.id, resume);
    return resume;
  },

  createJob(data: Omit<Job, "id" | "created_at" | "updated_at">): Job {
    const store = getStore();
    const job: Job = {
      ...data,
      id: generateId(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    store.jobs.set(job.id, job);
    return job;
  },

  createEvaluation(
    data: Omit<Evaluation, "id" | "created_at" | "updated_at">
  ): Evaluation {
    const store = getStore();
    const evaluation: Evaluation = {
      ...data,
      id: generateId(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    store.evaluations.set(evaluation.id, evaluation);
    return evaluation;
  },

  updateEvaluation(id: string, data: Partial<Evaluation>): Evaluation | null {
    const store = getStore();
    const existing = store.evaluations.get(id);
    if (!existing) return null;
    const updated = { ...existing, ...data, updated_at: new Date().toISOString() };
    store.evaluations.set(id, updated);
    return updated;
  },

  getEvaluation(id: string): Evaluation | null {
    return getStore().evaluations.get(id) ?? null;
  },

  getEvaluationsByUser(userId: string): Evaluation[] {
    return Array.from(getStore().evaluations.values())
      .filter((e) => e.user_id === userId)
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
  },

  getResume(id: string): Resume | null {
    return getStore().resumes.get(id) ?? null;
  },

  getJob(id: string): Job | null {
    return getStore().jobs.get(id) ?? null;
  },

  createGeneratedResume(
    data: Omit<GeneratedResume, "id" | "created_at" | "updated_at">
  ): GeneratedResume {
    const store = getStore();
    const gr: GeneratedResume = {
      ...data,
      id: generateId(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    store.generatedResumes.set(gr.id, gr);
    return gr;
  },

  getGeneratedResumeByEvaluation(
    evaluationId: string
  ): GeneratedResume | null {
    return (
      Array.from(getStore().generatedResumes.values()).find(
        (g) => g.evaluation_id === evaluationId
      ) ?? null
    );
  },

  createInterviewPrep(
    data: Omit<InterviewPrepPack, "id" | "created_at" | "updated_at">
  ): InterviewPrepPack {
    const store = getStore();
    const pack: InterviewPrepPack = {
      ...data,
      id: generateId(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    store.interviewPreps.set(pack.id, pack);
    return pack;
  },

  getInterviewPrepByEvaluation(
    evaluationId: string
  ): InterviewPrepPack | null {
    return (
      Array.from(getStore().interviewPreps.values()).find(
        (p) => p.evaluation_id === evaluationId
      ) ?? null
    );
  },

  DEMO_USER_ID,
};
