export type SkillCategory = {
  title: string;
  skills: string[];
};

export const skillCategoriesData: SkillCategory[] = [
  {
    title: "AI Systems & Evals",
    skills: [
      "LangGraph ReAct & State Machines",
      "Hybrid RAG (BM25 + Dense + RRF)",
      "PyTorch, vLLM & Dynamic Batching",
      "HuggingFace (PEFT, LoRA, TRL)",
      "RLHF / DPO & Selective Unlearning",
      "DeepEval, RAGAS & Automated Evals",
      "Deterministic Guardrails & Refusal Layers",
      "Multi-Model & Tool-Calling Routing"
    ]
  },
  {
    title: "Languages & Backend",
    skills: [
      "Python (AsyncIO, FastAPI)",
      "TypeScript & Node.js (Fastify)",
      "C++ & SQL",
      "PostgreSQL (pgvector, Supabase)",
      "MongoDB (Certified) & ChromaDB",
      "Redis & Celery",
      "WebSockets & gRPC",
      "Microservices & REST APIs"
    ]
  },
  {
    title: "Infra, Voice & Frontend",
    skills: [
      "Docker & Kubernetes",
      "AWS (EC2, S3) & GCP",
      "GitHub Actions & Linux",
      "Twilio Voice PSTN & ElevenLabs TTS",
      "Google Gemini 2.0 & OpenAI APIs",
      "Next.js (App Router) & React",
      "Tailwind CSS & PWA",
      "Baseten & Modal Serverless Inference"
    ]
  },
  {
    title: "Certifications & Honors",
    skills: [
      "IBM Certified AI Engineer",
      "MongoDB Certified",
      "Meta Global AI Hackathon Top 50",
      "IEEE GenAI Challenge Top 25 (2026)",
      "NASA Space Apps 2026 Shortlisted",
      "CodeZen India 2026 Round 2"
    ]
  }
];

export const currentlyExploring = [
  "Multi-GPU vLLM & dynamic batching throughput",
  "Programmatic CoT verification & RLHF/DPO rubrics",
  "Edge-to-cloud cyber-physical ML safety gates",
  "Deterministic LLM refusal & schema guardrails",
  "Hybrid BM25 + dense vector retrieval with RRF"
];

export const techMatrixData = [
  { name: "AthleteIQ", tech: ["Python", "LangGraph", "Hybrid RAG", "ChromaDB", "RRF", "FastAPI", "Automated Evals"] },
  { name: "OmniInspect AI", tech: ["Python", "Edge Isolation Forest", "Computer Vision", "Meta Open Weights", "Baseten", "Modal"] },
  { name: "Alpha Studi0", tech: ["Next.js", "TypeScript", "Fastify", "Supabase", "Twilio PSTN", "Gemini 2.0", "ElevenLabs"] },
  { name: "Alpha Lead Engine", tech: ["Python", "FastAPI", "Docker", "PostgreSQL", "Pandas", "n8n", "Next.js"] },
  { name: "Echoes of Metal", tech: ["React 18", "Vite", "Web Audio API", "NASA PDS", "JPL HORIZONS", "1D VAE"] },
  { name: "Kalai Pechu", tech: ["Next.js", "TypeScript", "Wispr Flow", "Gemini", "ONDC Beckn", "Docker"] }
];
