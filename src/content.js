export const profile = {
  name: "Frank Leo",
  email: "frankhaydenleo@gmail.com",
  resume: "/Frank_Leo_Resume.pdf",
  github: "https://github.com/frahay123",
  linkedin: "https://www.linkedin.com/in/frank-hayden/",
};

export const about = [
  "I'm a computer science student at UMBC (minor in biology) and a system engineer intern at Aplura, where I automate infrastructure with Terraform and Ansible and build AI-assisted security alerting in Python.",
  "I'm an AWS Certified Solutions Architect – Associate, and I enjoy designing serverless systems on AWS that are secure, reliable, and inexpensive to run.",
  "Outside of code, I'm a big soccer fan.",
];

export const experience = [
  {
    slug: "aplura",
    role: "System Engineer Intern",
    company: "Aplura",
    location: "Towson, MD",
    period: "Feb 2026 – Present",
    points: [
      "Built an event-driven Python alerting service that queries Splunk through MCP, classifies intrusion events with a locally served llama.cpp model, enriches source IPs with geolocation, and posts structured Slack alerts, cutting manual triage by 60%.",
      "Automated container and VM provisioning with Terraform and Ansible, upgrading 10 production services through repeatable, version-controlled deployments with pre-migration backups and post-deployment checks.",
      "Built a Python ETL pipeline that securely archives legacy databases, enabling verified decommissioning of outdated production VMs.",
      "Wrote a Python pipeline for DMARC security reports, with unit tests in GitLab CI/CD that validate every change before production.",
    ],
    tags: ["Python", "Splunk", "MCP", "llama.cpp", "Terraform", "Ansible", "GitLab CI/CD"],
  },
  {
    slug: "umbc-ta",
    role: "Teaching Assistant, CMSC 201",
    company: "UMBC",
    location: "Baltimore, MD",
    period: "Aug 2025 – Present",
    points: [
      "Lead weekly discussions and office hours for 20+ students, teaching Python fundamentals and giving feedback on debugging, code structure, and project implementation.",
    ],
  },
  {
    slug: "erill-lab",
    role: "Software Engineering Intern",
    company: "Erill Lab, UMBC",
    location: "Baltimore, MD",
    period: "Dec 2024 – Jan 2025",
    points: [
      "Made ViPhy, a Python viral phylogeny tool, 3× faster on 500+ genome datasets by optimizing random number generation and eliminating redundant BLAST distance calculations.",
      "Improved memory efficiency to scale analysis from 200 to 400+ genomes within 8 GB, profiling bottlenecks with cProfile.",
    ],
    tags: ["Python", "cProfile", "Matplotlib", "Seaborn"],
  },
];

export const projects = [
  {
    slug: "book-quiz-platform",
    name: "Book Quiz Platform",
    summary: "Serverless AI quiz generator on AWS",
    description:
      "Turns PDF and EPUB books into chapter-by-chapter quizzes, grades them on the server, and emails parents a nightly score summary. Every AI-generated question must quote a passage from the chapter it covers, and model output is schema-validated before it is saved.",
    stats: [
      { value: "25", label: "Lambda functions" },
      { value: "14", label: "JWT-protected routes" },
      { value: "12", label: "Terraform modules" },
      { value: "190", label: "Unit tests" },
    ],
    tags: ["React", "Node.js", "Lambda", "API Gateway", "Step Functions", "DynamoDB", "S3", "Cognito", "Terraform", "Bedrock", "Gemini"],
  },
  {
    slug: "battletaskai",
    name: "BattleTaskAI",
    summary: "Productivity analytics Chrome extension",
    description:
      "A Chrome extension backed by a Cloud Run service with sub-500 ms responses and an autosave pipeline that persists analytics every 15 seconds. A server-side Gemini classifier labels web content and videos with 85%+ accuracy, and caching repeated classifications cut LLM API costs by 90%.",
    tags: ["JavaScript", "Node.js", "Cloud Run", "Gemini API", "Docker"],
  },
  {
    slug: "networksec-pro",
    name: "NetworkSec Pro",
    summary: "Full-stack DDoS detection",
    description:
      "An ensemble ML pipeline trained on 225K+ CIC-IDS2017 network flows and 80+ features that detects DDoS traffic with 95%+ accuracy. Predictions are served through a REST API to a React and D3.js dashboard for traffic and attack classification.",
    tags: ["Python", "scikit-learn", "Spring Boot", "React", "D3.js", "PostgreSQL", "Docker"],
    href: "https://github.com/frahay123/NetworkSec-Pro",
  },
  {
    slug: "elitefpl",
    name: "EliteFPL",
    summary: "ML-powered Fantasy Premier League optimizer",
    description:
      "Turns 600+ player performance metrics into 20+ predictive features. A gradient boosting model beat the FPL average by 12 points while building optimal teams under budget, formation, and ownership constraints.",
    tags: ["Python", "scikit-learn", "Pandas", "PostgreSQL"],
  },
];

export const certification = {
  name: "AWS Certified Solutions Architect – Associate",
  issuer: "Amazon Web Services",
  description: "Designing secure, resilient, high-performing, and cost-optimized architectures on AWS.",
};

export const education = {
  school: "University of Maryland, Baltimore County",
  degree: "B.S. Computer Science, Minor in Biology",
  detail: "Expected June 2027 · GPA 3.85",
};

export const skills = [
  { group: "Languages", items: ["Python", "Java", "C/C++", "JavaScript", "SQL", "Bash"] },
  {
    group: "AWS",
    items: ["Lambda", "API Gateway", "Step Functions", "DynamoDB", "S3", "Cognito", "EventBridge", "IAM", "KMS", "Bedrock"],
  },
  {
    group: "Infrastructure",
    items: ["Linux", "Docker", "Terraform", "Ansible", "GitLab CI/CD", "GitHub Actions", "GCP Cloud Run", "Splunk"],
  },
  { group: "Web & Data", items: ["Node.js", "React", "Spring Boot", "FastAPI", "PostgreSQL", "REST APIs", "ETL pipelines"] },
  { group: "AI & ML", items: ["llama.cpp", "MCP", "Gemini API", "scikit-learn", "Pandas"] },
];
