export type TimelineEntry = {
  year: string;
  title: string;
  subtitle?: string;
  description: string;
  highlight?: boolean;
};

export const timelineData: TimelineEntry[] = [
  {
    year: "2022 – 2025",
    title: "Bachelor of Computer Applications (BCA)",
    subtitle: "Kristu Jayanti College, Bengaluru",
    description: "Completed undergraduate degree in computer applications. Built practical foundations in software engineering, databases, and big data analytics (Hadoop, MapReduce, NoSQL, Hive, Pig)."
  },
  {
    year: "2025 – 2027",
    title: "Master of Computer Applications (MCA)",
    subtitle: "St. Joseph's University, Bengaluru",
    description: "Pursuing Master's degree with dedicated focus on agentic AI systems, Hybrid RAG architectures, deterministic evaluation harnesses, and low-latency inference."
  },
  {
    year: "Jun 2025 – Jun 2026",
    title: "Applied AI & Systems Engineer (Independent & Contract)",
    subtitle: "Bengaluru / Remote",
    description: "Architected Alpha Studi0 (24/7 full-duplex AI voice employee SaaS with <1s latency), Alpha Lead Engine (6 Python/FastAPI microservices via Docker), and hybrid pgvector + metadata search pipelines."
  },
  {
    year: "Jun 2026 – Present",
    title: "AI Evaluator & AI Researcher at Mercor",
    subtitle: "Remote, US",
    description: "Benchmarking frontier reasoning and coding models across 2,000+ evaluation scenarios, designing programmatic verification rubrics for RLHF/DPO and selective unlearning, and profiling multi-GPU vLLM workloads."
  },
  {
    year: "2026",
    title: "Global Competitions, Research & Certifications",
    subtitle: "Meta Hackathon Top 50 · IEEE Top 25 · NASA Space Apps · IBM & MongoDB",
    description: "Ranked Top 50 Worldwide Finalist (10,000+ participants) at Meta x Cerebral Valley Global AI Hackathon (OmniInspect AI), Top 25 Worldwide Finalist in IEEE IES GenAI Challenge 2026 (Surgical Amnesia), Shortlisted at NASA Space Apps 2026 (Echoes of Metal), and earned IBM AI Engineer & MongoDB certifications."
  },
  {
    year: "Current Direction",
    title: "Building for Global Remote AI Engineering Teams",
    subtitle: "Bengaluru → Global Remote (US / EU / Spain)",
    description: "Available immediately for full-time, contract, and remote AI Engineering roles across US, European, and Spanish technology teams, combining agentic orchestration with deterministic evaluation rigor.",
    highlight: true
  }
];
