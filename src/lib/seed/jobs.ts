import type { SeedJob } from "./types";

export const SEED_JOBS: SeedJob[] = [
  {
    id: "da-senior-techcorp",
    role: "data_analyst",
    title: "Senior Data Analyst",
    company: "TechCorp International",
    location: "Remote (EU)",
    seniority: "senior",
    description: `Senior Data Analyst — TechCorp International
Location: Remote (EU) | Full-time

About the Role:
We are looking for a Senior Data Analyst to join our analytics team and drive data-informed decisions across product and marketing.

Responsibilities:
- Build and maintain dashboards for product and marketing teams
- Design and analyze A/B tests for product features
- Write complex SQL queries and optimize data pipelines
- Partner with product managers to define metrics and KPIs
- Create data models using dbt for our Snowflake warehouse
- Present insights to stakeholders including C-level executives

Requirements:
- 5+ years of experience in data analytics or business intelligence
- Expert-level SQL (window functions, CTEs, query optimization)
- Strong Python skills (Pandas, NumPy)
- Experience with dbt and modern data stack
- Proficiency with Tableau or Looker
- Solid understanding of statistics and A/B testing methodology
- Excellent English communication skills
- Experience with Snowflake or BigQuery

Nice to Have:
- Experience with Airflow or similar orchestration tools
- Knowledge of R for statistical analysis
- Previous experience in tech/product companies`,
  },
  {
    id: "da-bi-fintech",
    role: "data_analyst",
    title: "BI Analyst",
    company: "NordPay",
    location: "Remote (EMEA)",
    seniority: "mid",
    description: `BI Analyst — NordPay
Location: Remote (EMEA) | Full-time

About the Role:
Join our finance analytics team to deliver reporting and self-serve analytics for revenue, risk, and operations.

Responsibilities:
- Build executive dashboards in Looker and BigQuery
- Maintain semantic layers and KPI definitions with finance stakeholders
- Automate recurring reports with SQL and scheduled queries
- Support ad-hoc analysis for pricing and merchant onboarding funnels
- Document data definitions and ensure metric consistency

Requirements:
- 3+ years in BI, analytics, or finance reporting
- Advanced SQL on BigQuery or similar cloud warehouse
- Looker or similar BI tool experience
- Understanding of SaaS/fintech metrics (MRR, churn, LTV)
- Strong attention to detail and stakeholder communication
- English B2+ for international team collaboration

Nice to Have:
- dbt experience
- Python for light automation
- Experience with payment or fintech data models`,
  },
  {
    id: "da-marketing-analytics",
    role: "data_analyst",
    title: "Marketing Data Analyst",
    company: "GrowthLoop",
    location: "Hybrid, Berlin",
    seniority: "mid",
    description: `Marketing Data Analyst — GrowthLoop
Location: Hybrid, Berlin | Full-time

About the Role:
Support performance marketing and lifecycle teams with attribution, cohort analysis, and campaign measurement.

Responsibilities:
- Analyze paid media performance across Meta, Google, and LinkedIn
- Build cohort and retention reports for acquisition channels
- Partner with marketing ops on UTM governance and tracking quality
- Design incrementality tests and marketing mix analyses
- Present weekly insights to growth and brand teams

Requirements:
- 3–5 years in marketing analytics or growth analytics
- SQL and spreadsheet modeling at scale
- Experience with GA4, Amplitude, or Mixpanel
- Understanding of attribution models and funnel analysis
- Ability to translate metrics into actionable recommendations
- English fluency required

Nice to Have:
- Python or R for statistical analysis
- Experience in B2B SaaS or mobile apps
- Familiarity with marketing data pipelines (Fivetran, Segment)`,
  },
  {
    id: "ds-experimentation",
    role: "data_scientist",
    title: "Data Scientist — Experimentation",
    company: "StreamBox",
    location: "Remote (EU)",
    seniority: "senior",
    description: `Data Scientist, Experimentation — StreamBox
Location: Remote (EU) | Full-time

About the Role:
Lead experimentation for our streaming product: design tests, analyze results, and advise product on ship/kill decisions.

Responsibilities:
- Own the experimentation platform roadmap with engineering
- Design A/B tests with proper power analysis and guardrail metrics
- Build causal inference analyses for complex product changes
- Develop reusable Python libraries for experiment analysis
- Mentor analysts on statistical best practices

Requirements:
- 4+ years in data science with focus on product experimentation
- Strong statistics (hypothesis testing, regression, causal methods)
- Python (Pandas, SciPy, statsmodels) and SQL
- Experience with large-scale event data and metric definition
- Clear communication with product and engineering leaders
- English C1 for stakeholder presentations

Nice to Have:
- Experience with Bayesian methods or sequential testing
- Spark or distributed compute for big data
- Published work or open-source contributions`,
  },
  {
    id: "ds-nlp",
    role: "data_scientist",
    title: "Data Scientist — NLP",
    company: "LexAI",
    location: "Remote (Global)",
    seniority: "mid",
    description: `Data Scientist, NLP — LexAI
Location: Remote (Global) | Full-time

About the Role:
Build NLP models for document classification, entity extraction, and semantic search in a legal-tech product.

Responsibilities:
- Fine-tune transformer models for domain-specific text tasks
- Evaluate model quality with precision/recall and human-in-the-loop review
- Collaborate with ML engineers on deployment and monitoring
- Curate training datasets and labeling guidelines
- Research improvements using LLMs and retrieval-augmented generation

Requirements:
- 3+ years applied ML/NLP in production or near-production settings
- Python, PyTorch or Hugging Face ecosystem
- Experience with text classification, NER, or embeddings
- SQL for data extraction and feature pipelines
- Solid ML fundamentals and experiment tracking (MLflow, W&B)
- English B2+ for documentation and team syncs

Nice to Have:
- Experience with LangChain, vector databases, or RAG systems
- Multilingual NLP (English + other languages)
- MS in CS, ML, or related field`,
  },
  {
    id: "mle-senior-platform",
    role: "ml_engineer",
    title: "Senior ML Engineer",
    company: "TechCorp International",
    location: "Remote (EU)",
    seniority: "senior",
    description: `Senior ML Engineer — TechCorp International
Location: Remote (EU) | Full-time

About the Role:
Join our ML platform team to build, deploy, and maintain production machine learning systems at scale.

Responsibilities:
- Design and implement ML models for recommendation and ranking systems
- Build end-to-end ML pipelines from training to deployment
- Implement MLOps best practices (monitoring, versioning, A/B testing)
- Optimize model inference latency and throughput
- Collaborate with data engineers on feature store architecture
- Mentor junior ML engineers

Requirements:
- 5+ years of experience in machine learning engineering
- Strong Python programming (PyTorch or TensorFlow)
- Production ML deployment experience (Docker, Kubernetes)
- SQL and data pipeline experience
- Cloud platform experience (AWS, GCP, or Azure)
- Understanding of ML system design and architecture
- Experience with model monitoring and drift detection
- Excellent English communication skills

Nice to Have:
- Experience with Spark for large-scale data processing
- Knowledge of LLMs and generative AI applications
- Feature store experience (Feast, Tecton)`,
  },
  {
    id: "mle-mlops",
    role: "ml_engineer",
    title: "MLOps Engineer",
    company: "CloudScale AI",
    location: "Remote (US/EU overlap)",
    seniority: "mid",
    description: `MLOps Engineer — CloudScale AI
Location: Remote (US/EU overlap) | Full-time

About the Role:
Own CI/CD, model registry, and observability for our ML platform serving multiple product teams.

Responsibilities:
- Build reusable training and deployment pipelines (Kubeflow, Airflow, or custom)
- Implement model versioning, canary releases, and rollback procedures
- Set up monitoring for latency, throughput, data drift, and model drift
- Partner with data scientists on reproducible experiment workflows
- Harden security and access controls for model artifacts

Requirements:
- 3+ years MLOps, platform engineering, or backend with ML focus
- Kubernetes, Docker, and cloud infrastructure (AWS or GCP)
- Python and experience with ML frameworks
- CI/CD (GitHub Actions, GitLab CI) and IaC basics
- Understanding of batch and real-time inference patterns
- English B2+ for cross-timezone collaboration

Nice to Have:
- Feast, MLflow, or Vertex AI / SageMaker experience
- Terraform or Pulumi
- On-call experience for production ML services`,
  },
  {
    id: "mle-recommendations",
    role: "ml_engineer",
    title: "ML Engineer — Recommendations",
    company: "ShopWave",
    location: "Remote (EU)",
    seniority: "senior",
    description: `ML Engineer, Recommendations — ShopWave
Location: Remote (EU) | Full-time

About the Role:
Improve personalization and ranking for e-commerce home feed, search, and email recommendations.

Responsibilities:
- Train and deploy ranking models (two-tower, learning-to-rank, re-ranking)
- Build feature pipelines from clickstream and catalog data
- Run online experiments to measure revenue and engagement lift
- Optimize inference cost and latency at millions of requests per day
- Work with data engineers on real-time feature serving

Requirements:
- 4+ years ML engineering with production recommendation or search systems
- Python, PyTorch or TensorFlow, and strong SQL
- Experience with Spark or Flink for large-scale data
- Understanding of offline/online metric alignment
- A/B testing in production ML systems
- English fluency

Nice to Have:
- Vector retrieval, embeddings, or LLM-based retrieval
- Experience with Redis, Kafka, or similar real-time stacks
- Papers or talks on recsys`,
  },
  {
    id: "pa-product",
    role: "product_analyst",
    title: "Product Analyst",
    company: "FinFlow",
    location: "Remote (EU)",
    seniority: "mid",
    description: `Product Analyst — FinFlow
Location: Remote (EU) | Full-time

About the Role:
Be the analytics partner for our mobile banking product squad — activation, engagement, and feature adoption.

Responsibilities:
- Define north-star and feature-level metrics with product managers
- Analyze funnels, retention cohorts, and user segmentation
- Run and interpret A/B tests for onboarding and core flows
- Build self-serve dashboards in Amplitude and Looker
- Present insights that influence roadmap prioritization

Requirements:
- 3+ years in product analytics or growth analytics
- SQL and experience with product analytics tools (Amplitude, Mixpanel, or Heap)
- Strong understanding of funnels, retention, and experimentation
- Ability to communicate with designers, PMs, and engineers
- Experience in fintech, SaaS, or consumer mobile apps
- English B2+ minimum

Nice to Have:
- Python for deeper analysis
- Experience with event tracking design (Segment, Snowplow)
- Knowledge of regulatory constraints in financial products`,
  },
  {
    id: "pa-growth",
    role: "product_analyst",
    title: "Growth Analyst",
    company: "ViralApp",
    location: "Remote (Global)",
    seniority: "mid",
    description: `Growth Analyst — ViralApp
Location: Remote (Global) | Full-time

About the Role:
Drive user acquisition and activation analytics for a consumer social app scaling internationally.

Responsibilities:
- Monitor acquisition funnel from install to activated user
- Analyze referral loops, viral coefficients, and channel efficiency
- Partner with growth marketing on campaign and creative testing
- Build cohort models for LTV and payback by channel and geography
- Identify friction in onboarding through qualitative + quantitative synthesis

Requirements:
- 2–4 years in growth, product, or marketing analytics
- SQL and proficiency with GA4, Amplitude, or Adjust/AppsFlyer
- Experience with mobile app metrics (DAU, retention D1/D7/D30)
- Comfort with fast iteration and ambiguous problem framing
- Strong storytelling with data for leadership reviews
- English C1 preferred for global team

Nice to Have:
- Python or R for predictive LTV models
- Experience in emerging markets user behavior
- Familiarity with paid UA and organic growth levers`,
  },
];

export function getJobById(id: string): SeedJob | undefined {
  return SEED_JOBS.find((j) => j.id === id);
}

export function getJobsByRole(role: SeedJob["role"]): SeedJob[] {
  return SEED_JOBS.filter((j) => j.role === role);
}
