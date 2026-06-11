import { buildPrompt } from "./prompt-loader";

export type AIProvider = "openai" | "anthropic" | "mock";

export interface AIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface AICompletionOptions {
  messages: AIMessage[];
  jsonMode?: boolean;
  temperature?: number;
  maxTokens?: number;
}

export interface AICompletionResult {
  content: string;
  provider: AIProvider;
  model: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export function getAIProvider(): AIProvider {
  const provider = process.env.AI_PROVIDER as AIProvider;
  if (provider === "openai" && process.env.OPENAI_API_KEY) return "openai";
  if (provider === "anthropic" && process.env.ANTHROPIC_API_KEY)
    return "anthropic";
  return "mock";
}

export async function complete(
  options: AICompletionOptions
): Promise<AICompletionResult> {
  const provider = getAIProvider();

  switch (provider) {
    case "openai":
      return completeWithOpenAI(options);
    case "anthropic":
      return completeWithAnthropic(options);
    default:
      return completeWithMock(options);
  }
}

async function completeWithOpenAI(
  options: AICompletionOptions
): Promise<AICompletionResult> {
  const OpenAI = (await import("openai")).default;
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: options.messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
    temperature: options.temperature ?? 0.3,
    max_tokens: options.maxTokens ?? 4096,
    response_format: options.jsonMode ? { type: "json_object" } : undefined,
  });

  return {
    content: response.choices[0]?.message?.content ?? "",
    provider: "openai",
    model: response.model,
    usage: response.usage
      ? {
          promptTokens: response.usage.prompt_tokens,
          completionTokens: response.usage.completion_tokens,
          totalTokens: response.usage.total_tokens,
        }
      : undefined,
  };
}

async function completeWithAnthropic(
  options: AICompletionOptions
): Promise<AICompletionResult> {
  const systemMessage = options.messages.find((m) => m.role === "system");
  const userMessages = options.messages.filter((m) => m.role !== "system");

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: options.maxTokens ?? 4096,
      system: systemMessage?.content ?? "",
      messages: userMessages.map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content,
      })),
      temperature: options.temperature ?? 0.3,
    }),
  });

  if (!response.ok) {
    throw new Error(`Anthropic API error: ${response.statusText}`);
  }

  const data = await response.json();
  const content =
    data.content?.[0]?.type === "text" ? data.content[0].text : "";

  return {
    content,
    provider: "anthropic",
    model: data.model,
    usage: data.usage
      ? {
          promptTokens: data.usage.input_tokens,
          completionTokens: data.usage.output_tokens,
          totalTokens: data.usage.input_tokens + data.usage.output_tokens,
        }
      : undefined,
  };
}

async function completeWithMock(
  options: AICompletionOptions
): Promise<AICompletionResult> {
  const userMessage = options.messages.find((m) => m.role === "user")?.content ?? "";
  const systemMessage = options.messages.find((m) => m.role === "system")?.content ?? "";

  let mockResponse: Record<string, unknown> = {};

  if (systemMessage.includes("job description parser")) {
    mockResponse = getMockParsedJob(userMessage);
  } else if (systemMessage.includes("resume parser")) {
    mockResponse = getMockParsedResume(userMessage);
  } else if (systemMessage.includes("career evaluator")) {
    mockResponse = getMockEvaluation();
  } else if (systemMessage.includes("resume improvement")) {
    mockResponse = getMockImprovementPlan();
  } else if (systemMessage.includes("ATS-friendly resume writer")) {
    mockResponse = getMockTailoredResume(userMessage);
  } else if (systemMessage.includes("interview preparation")) {
    mockResponse = getMockInterviewPrep();
  }

  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    content: JSON.stringify(mockResponse),
    provider: "mock",
    model: "mock-v1",
  };
}

function getMockParsedJob(text: string): Record<string, unknown> {
  const isML = /machine learning|ml engineer|deep learning|pytorch|tensorflow/i.test(text);
  return {
    title: isML ? "Senior ML Engineer" : "Senior Data Analyst",
    company: "TechCorp International",
    location: "Remote (EU)",
    seniority_level: "senior",
    required_skills: isML
      ? ["Python", "PyTorch", "SQL", "MLOps", "Docker", "AWS"]
      : ["SQL", "Python", "dbt", "Tableau", "A/B Testing", "Statistics"],
    preferred_skills: isML
      ? ["Kubernetes", "Spark", "LLMs", "Feature Stores"]
      : ["Looker", "Snowflake", "Airflow", "R"],
    responsibilities: [
      "Build and deploy ML models to production",
      "Collaborate with cross-functional teams",
      "Define metrics and measure business impact",
    ],
    qualifications: [
      "5+ years of experience in data/ML roles",
      "Strong communication skills in English",
      "Experience with cloud platforms",
    ],
    keywords: isML
      ? ["machine learning", "python", "pytorch", "mlops", "model deployment", "aws"]
      : ["data analyst", "sql", "python", "dbt", "tableau", "analytics", "a/b testing"],
  };
}

function getMockParsedResume(text: string): Record<string, unknown> {
  return {
    name: "Alexey Petrov",
    email: "alexey.petrov@email.com",
    phone: "+7 999 123 4567",
    location: "Moscow, Russia (open to remote)",
    summary: text.slice(0, 200) || "Data professional with 4+ years of experience",
    skills: ["Python", "SQL", "Pandas", "Scikit-learn", "PostgreSQL", "Git", "Docker"],
    experience: [
      {
        company: "Yandex",
        title: "Data Analyst",
        start_date: "2021-03",
        end_date: "2024-06",
        bullets: [
          "Built automated reporting dashboards serving 50+ stakeholders",
          "Reduced data pipeline runtime by 40% through SQL optimization",
          "Led A/B test analysis for product features impacting 2M users",
        ],
        inferred: false,
      },
      {
        company: "SberTech",
        title: "Junior Data Analyst",
        start_date: "2019-06",
        end_date: "2021-02",
        bullets: [
          "Created ETL pipelines processing 10M daily records",
          "Developed Python scripts for data quality monitoring",
        ],
        inferred: false,
      },
    ],
    education: [
      {
        institution: "Moscow State University",
        degree: "Bachelor",
        field: "Applied Mathematics",
        end_date: "2019",
      },
    ],
    projects: [
      {
        name: "Customer Churn Prediction",
        description: "ML model for telecom churn prediction",
        technologies: ["Python", "Scikit-learn", "XGBoost"],
        bullets: ["Achieved 0.85 AUC on holdout set", "Deployed as batch scoring pipeline"],
      },
    ],
    certifications: ["Google Data Analytics Certificate"],
    languages: ["Russian (native)", "English (B2)"],
  };
}

function getMockEvaluation(): Record<string, unknown> {
  return {
    score_breakdown: {
      must_have_skills: 78,
      seniority_match: 72,
      relevant_projects: 80,
      business_impact: 75,
      ats_keywords: 68,
      interview_readiness: 70,
      red_flags: 85,
    },
    ats_score: 72,
    matched_skills: [
      { skill: "Python", evidence: "Used across multiple roles and projects", confidence: "high" },
      { skill: "SQL", evidence: "SQL optimization mentioned at Yandex", confidence: "high" },
      { skill: "A/B Testing", evidence: "Led A/B test analysis at Yandex", confidence: "high" },
      { skill: "Statistics", evidence: "Applied Mathematics degree", confidence: "medium" },
    ],
    missing_skills: [
      { skill: "dbt", evidence: null, confidence: "high" },
      { skill: "Tableau", evidence: null, confidence: "high" },
      { skill: "Looker", evidence: null, confidence: "high" },
    ],
    seniority_fit: {
      job_level: "Senior",
      candidate_level: "Mid-Senior",
      match: "partial",
      explanation: "Candidate has strong analytical experience but may be slightly junior for a senior role requiring 5+ years. Title progression suggests readiness.",
    },
    top_strengths: [
      "Strong SQL and Python foundation with measurable impact",
      "Experience with A/B testing at scale (2M users)",
      "Clear progression from junior to senior analyst roles",
    ],
    top_risks: [
      "Missing key visualization tools (Tableau/Looker)",
      "No dbt experience — common requirement for modern analytics stacks",
      "English level B2 may need verification for international role",
    ],
    resume_fixes: [
      {
        priority: "high",
        section: "Skills",
        issue: "Missing dbt and Tableau despite being job requirements",
        suggestion: "If you have any exposure to these tools, add them. Otherwise, consider a quick dbt tutorial project.",
      },
      {
        priority: "high",
        section: "Summary",
        issue: "Summary doesn't mention years of experience or target role",
        suggestion: "Rewrite: 'Senior Data Analyst with 5+ years building analytics pipelines and A/B testing frameworks'",
      },
      {
        priority: "medium",
        section: "Experience",
        issue: "Bullets lack specific metrics in SberTech role",
        suggestion: "Add quantified impact where possible from your actual work",
      },
    ],
    interview_risks: [
      "May struggle with dbt-specific technical questions",
      "Senior-level system design questions for analytics infrastructure",
      "Behavioral questions about leading cross-functional projects",
    ],
    suggested_actions: [
      "Complete a dbt fundamentals course and add a project to resume",
      "Rewrite resume summary to target senior analyst positioning",
      "Prepare STAR stories for A/B testing and pipeline optimization work",
      "Apply after resume edits — current fit is B grade",
    ],
  };
}

function getMockImprovementPlan(): Record<string, unknown> {
  return {
    summary: "Your resume has strong technical foundations but needs repositioning for senior analyst roles. Focus on adding missing tool keywords and strengthening your summary.",
    quick_wins: [
      "Update summary to include '5+ years' and target title",
      "Add a Skills section grouped by category (Languages, Tools, Methods)",
      "Quantify the SberTech ETL pipeline impact with actual numbers",
    ],
    rewrites: [
      "Original: 'Built automated reporting dashboards' → 'Built automated reporting dashboards using Python and SQL, serving 50+ stakeholders and reducing manual reporting time by 60%'",
      "Original: 'Created ETL pipelines' → 'Designed and maintained ETL pipelines processing 10M daily records with 99.5% uptime'",
    ],
    missing_evidence: [
      "Any experience with BI tools (even Excel dashboards, Metabase, or Superset)",
      "Cross-functional leadership examples with product or engineering teams",
      "Cloud platform experience (AWS, GCP, or Azure)",
    ],
    timeline: "2-3 hours for high-priority fixes, 1-2 days for dbt project addition",
  };
}

function getMockTailoredResume(userMessage: string): Record<string, unknown> {
  return {
    markdown_content: `# Alexey Petrov
alexey.petrov@email.com | +7 999 123 4567 | Moscow, Russia (Remote) | linkedin.com/in/alexeypetrov

## Professional Summary
Senior Data Analyst with 5+ years of experience building analytics pipelines, A/B testing frameworks, and automated reporting systems. Proven track record of driving data-informed decisions for products serving millions of users.

## Skills
**Programming:** Python, SQL, R
**Data Tools:** Pandas, PostgreSQL, Git, Docker
**Analytics:** A/B Testing, Statistical Analysis, ETL Pipelines, Data Quality
**ML:** Scikit-learn, XGBoost

## Professional Experience

### Data Analyst | Yandex | Mar 2021 – Jun 2024
- Built automated reporting dashboards using Python and SQL, serving 50+ stakeholders across product and engineering teams
- Reduced data pipeline runtime by 40% through SQL query optimization and indexing strategies
- Led A/B test analysis for product features impacting 2M users, providing actionable recommendations to product managers

### Junior Data Analyst | SberTech | Jun 2019 – Feb 2021
- Created ETL pipelines processing 10M daily records with automated data quality monitoring
- Developed Python scripts for data validation, reducing manual QA time by 50%

## Projects

### Customer Churn Prediction
- Built ML classification model achieving 0.85 AUC using Python, Scikit-learn, and XGBoost
- Deployed as batch scoring pipeline integrated with existing data infrastructure

## Education
**Bachelor of Applied Mathematics** | Moscow State University | 2019

## Certifications
Google Data Analytics Certificate

## Languages
Russian (Native) | English (B2 - Professional Working Proficiency)`,
  };
}

function getMockInterviewPrep(): Record<string, unknown> {
  return {
    recruiter_questions: [
      {
        question: "Tell me about yourself and why you're interested in this role.",
        why_asked: "Standard opener to assess communication and motivation",
        suggested_answer: "I'm a data analyst with 5 years of experience, most recently at Yandex where I built analytics pipelines and led A/B testing for features impacting 2M users. I'm excited about this role because...",
        tips: ["Keep it under 2 minutes", "Connect your Yandex experience to their needs"],
      },
      {
        question: "What are your salary expectations?",
        why_asked: "Budget alignment check",
        suggested_answer: "Based on my research of the market for senior analyst roles in remote EU positions, I'm looking for a range of X-Y. I'm flexible depending on the full compensation package.",
        tips: ["Research market rates beforehand", "Give a range, not a single number"],
      },
    ],
    technical_questions: [
      {
        question: "Write a SQL query to find the top 10 users by revenue in the last 30 days.",
        why_asked: "Tests core SQL skills",
        suggested_answer: "SELECT user_id, SUM(revenue) as total_revenue FROM transactions WHERE created_at >= CURRENT_DATE - 30 GROUP BY user_id ORDER BY total_revenue DESC LIMIT 10;",
        tips: ["Explain your approach before coding", "Mention indexes if relevant"],
      },
      {
        question: "How would you design an A/B test for a new feature?",
        why_asked: "Directly relevant to your Yandex experience",
        suggested_answer: "Define hypothesis, select primary metric, calculate sample size, randomize users, run test for full business cycle, check for novelty effects...",
        tips: ["Reference your actual A/B testing work at Yandex"],
      },
    ],
    project_questions: [
      {
        question: "Walk me through your Customer Churn Prediction project.",
        why_asked: "Deep dive into ML project on resume",
        suggested_answer: "The goal was to predict telecom customer churn. I used XGBoost on historical data, achieved 0.85 AUC, and deployed as a batch scoring pipeline...",
        tips: ["Use STAR format", "Be ready for 'what would you do differently'"],
      },
    ],
    behavioral_questions: [
      {
        question: "Tell me about a time you had to influence a decision without authority.",
        why_asked: "Tests soft skills for senior role",
        suggested_answer: "At Yandex, I identified a data quality issue affecting A/B test results. I prepared evidence, presented to the product team, and we delayed the launch to fix it...",
        tips: ["Use STAR: Situation, Task, Action, Result"],
      },
    ],
    gap_responses: [
      {
        gap: "No dbt experience",
        strategy: "Acknowledge honestly, show transferable skills and learning plan",
        sample_answer: "I haven't used dbt in production yet, but I've built similar transformation layers with Python ETL pipelines at SberTech. I've started the dbt Fundamentals course and understand the core concepts of modular SQL transformations.",
      },
      {
        gap: "No Tableau/Looker experience",
        strategy: "Highlight alternative visualization experience",
        sample_answer: "My primary visualization work has been through Python-based dashboards and automated reporting. I'm confident I can ramp up quickly on Tableau — the underlying analytics skills transfer directly.",
      },
    ],
    prep_plan: [
      { day: 1, focus: "Resume & Role Alignment", tasks: ["Review job description requirements", "Update resume with priority fixes", "Prepare 2-minute intro pitch"] },
      { day: 2, focus: "SQL Deep Dive", tasks: ["Practice 5 window function queries", "Review query optimization techniques", "Prepare SQL portfolio examples"] },
      { day: 3, focus: "Analytics & A/B Testing", tasks: ["Review A/B testing framework", "Prepare Yandex A/B test story", "Study statistical significance concepts"] },
      { day: 4, focus: "Python & Data Pipelines", tasks: ["Review ETL pipeline architecture", "Prepare SberTech pipeline story", "Practice pandas transformations"] },
      { day: 5, focus: "Gap Skills", tasks: ["Complete dbt Fundamentals intro", "Research Tableau basics", "Prepare gap response scripts"] },
      { day: 6, focus: "Behavioral & Communication", tasks: ["Prepare 5 STAR stories", "Practice English technical explanations", "Mock recruiter call"] },
      { day: 7, focus: "Final Review", tasks: ["Full mock interview", "Review all gap responses", "Prepare questions for interviewer"] },
    ],
  };
}

export async function completeJSON<T>(
  promptName: string,
  userContent: string,
  context?: Record<string, string>
): Promise<{ data: T; meta: AICompletionResult }> {
  const { system, user } = buildPrompt(promptName, userContent, context);
  const result = await complete({
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    jsonMode: getAIProvider() === "openai",
    temperature: 0.3,
  });

  let parsed: T;
  try {
    const cleaned = result.content.replace(/```json\n?|\n?```/g, "").trim();
    parsed = JSON.parse(cleaned) as T;
  } catch {
    throw new Error(`Failed to parse AI response as JSON: ${result.content.slice(0, 200)}`);
  }

  return { data: parsed, meta: result };
}
