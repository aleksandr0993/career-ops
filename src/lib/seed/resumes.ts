import type { SeedResume } from "./types";

export const SEED_RESUMES: SeedResume[] = [
  {
    id: "alexey-petrov-da-mid",
    label: "Alexey Petrov — Data Analyst (mid, strong baseline)",
    targetRole: "data_analyst",
    seniority: "mid",
    qualityNote: "Strong fit for Senior DA roles; good A/B and SQL story",
    text: `Alexey Petrov
alexey.petrov@email.com | +7 999 123 4567 | Moscow, Russia (open to remote)
LinkedIn: linkedin.com/in/alexeypetrov

SUMMARY
Data Analyst with 5 years of experience in analytics and pipeline optimization. Strong SQL, Python, and A/B testing background for product teams at scale.

EXPERIENCE

Data Analyst | Yandex | March 2021 – June 2024
- Built automated reporting dashboards serving 50+ stakeholders across product and engineering
- Reduced data pipeline runtime by 40% through SQL query optimization and indexing
- Led A/B test analysis for product features impacting 2M users
- Created Python scripts for automated data quality monitoring
- Partnered with product managers to define success metrics for new features

Junior Data Analyst | SberTech | June 2019 – February 2021
- Created ETL pipelines processing 10M daily records
- Developed Python scripts for data validation and quality checks
- Built internal dashboards for engineering team KPIs
- Wrote complex SQL queries for business reporting

PROJECTS

Customer Churn Prediction (Personal Project)
- Built ML classification model using Python, Scikit-learn, and XGBoost
- Achieved 0.85 AUC on holdout test set
- Deployed as batch scoring pipeline with Docker

EDUCATION
Bachelor of Applied Mathematics | Moscow State University | 2019

SKILLS
Python, SQL, Pandas, Scikit-learn, PostgreSQL, Git, Docker, A/B Testing, Statistics

CERTIFICATIONS
Google Data Analytics Certificate

LANGUAGES
Russian (Native), English (B2)`,
  },
  {
    id: "maria-sokolova-pa-transition",
    label: "Maria Sokolova — Analyst → Product Analyst (partial fit)",
    targetRole: "product_analyst",
    seniority: "junior-mid",
    qualityNote: "Good SQL/Excel; weak on Amplitude/Mixpanel and formal experimentation",
    text: `Maria Sokolova
maria.sokolova@email.com | +7 916 555 8899 | Saint Petersburg, Russia
LinkedIn: linkedin.com/in/mariasokolova

SUMMARY
Business analyst transitioning into product analytics. 3 years of reporting and stakeholder support in e-commerce.

EXPERIENCE

Business Analyst | Ozon | January 2022 – Present
- Prepared weekly sales and category performance reports in Excel and SQL
- Supported category managers with ad-hoc requests on conversion and returns
- Built Tableau dashboards for operations team (inventory, SLA)
- Documented KPI definitions with commercial team

Junior Analyst | Retail Group | July 2020 – December 2021
- Maintained Excel models for promo calendar impact
- Pulled data from PostgreSQL for monthly business reviews
- Assisted with customer survey analysis

EDUCATION
Bachelor of Economics | HSE University | 2020

SKILLS
SQL, Excel, Tableau, PostgreSQL, Basic Python, Google Analytics

LANGUAGES
Russian (Native), English (B1)`,
  },
  {
    id: "dmitry-volkov-ds-mid",
    label: "Dmitry Volkov — Data Scientist (mid)",
    targetRole: "data_scientist",
    seniority: "mid",
    qualityNote: "Solid ML/stats; limited production MLOps exposure",
    text: `Dmitry Volkov
dmitry.volkov@email.com | +7 903 444 2211 | Remote (EU timezone)
LinkedIn: linkedin.com/in/dmitryvolkovds

SUMMARY
Data Scientist with 4 years building predictive models and experimentation analyses for B2B SaaS and fintech.

EXPERIENCE

Data Scientist | Tinkoff | August 2021 – Present
- Built churn and upsell models using gradient boosting (AUC 0.82 on holdout)
- Designed and analyzed product experiments with frequentist and Bayesian methods
- Created feature pipelines in Python and SQL on ClickHouse
- Presented model impact estimates to product leadership quarterly

ML Analyst | DataLab Consulting | June 2019 – July 2021
- Delivered classification and forecasting projects for retail clients
- Prototyped NLP sentiment models for customer feedback tagging
- Used Jupyter, scikit-learn, and XGBoost for client deliverables

PROJECTS
Fraud Detection Prototype — imbalanced classification, precision-recall optimization

EDUCATION
MS Applied Mathematics | MSU | 2019

SKILLS
Python, SQL, scikit-learn, XGBoost, PyTorch (basics), Statistics, A/B Testing, ClickHouse, Git

LANGUAGES
Russian (Native), English (B2+)`,
  },
  {
    id: "ivan-kozlov-mle-senior",
    label: "Ivan Kozlov — ML Engineer (senior)",
    targetRole: "ml_engineer",
    seniority: "senior",
    qualityNote: "Strong production ML; good fit for MLE/MLOps senior roles",
    text: `Ivan Kozlov
ivan.kozlov@email.com | +7 985 777 3344 | Remote (EU)
LinkedIn: linkedin.com/in/ivankozlovml

SUMMARY
Senior ML Engineer with 7 years deploying recommendation, ranking, and NLP systems on AWS and Kubernetes.

EXPERIENCE

Senior ML Engineer | VK | March 2020 – Present
- Owned feed ranking model serving 20M+ DAU; improved CTR by 3.2% in online A/B test
- Built training pipelines with Airflow, feature store integration, and model registry (MLflow)
- Reduced p99 inference latency by 35% via batching and GPU optimization
- Led on-call rotation for production ML services

ML Engineer | Mail.ru Group | June 2017 – February 2020
- Deployed text classification models with Docker and Kubernetes
- Implemented data drift monitoring and automated retraining triggers
- Collaborated with data engineers on Spark feature pipelines

EDUCATION
BS Computer Science | ITMO University | 2017

SKILLS
Python, PyTorch, TensorFlow, SQL, Spark, Kubernetes, Docker, AWS, MLflow, Airflow, Kafka, Git

LANGUAGES
Russian (Native), English (C1)`,
  },
  {
    id: "elena-smirnova-junior-weak",
    label: "Elena Smirnova — Analytics generalist (junior, weak fit)",
    targetRole: "general",
    seniority: "junior",
    qualityNote: "Stress-tests D/F grades for senior or ML-heavy roles",
    text: `Elena Smirnova
elena.smirnova@email.com | +7 927 111 5566 | Kazan, Russia
LinkedIn: linkedin.com/in/elenasmirnova

SUMMARY
Recent graduate interested in data and analytics. Completed online courses and one internship.

EXPERIENCE

Analytics Intern | Local Retail Chain | June 2023 – August 2023
- Helped prepare monthly sales summaries in Excel
- Learned basic SQL SELECT queries on a small PostgreSQL database
- Assisted manager with customer survey data entry

EDUCATION
Bachelor of Management | Kazan Federal University | 2023

SKILLS
Excel, Basic SQL, Python (pandas intro course), PowerPoint

COURSES
Yandex Practicum Data Analyst (in progress)
Coursera Google Data Analytics (completed)

LANGUAGES
Russian (Native), English (A2–B1)`,
  },
];

export function getResumeById(id: string): SeedResume | undefined {
  return SEED_RESUMES.find((r) => r.id === id);
}
