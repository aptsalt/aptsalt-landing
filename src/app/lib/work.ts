export type Work = {
  slug: string;
  name: string;
  line: string;
  stat: string;
  statLabel: string;
  tags: string[];
  live?: string;
  /** No case-study page under /projects. */
  noPage?: boolean;
  lead?: boolean;
};

export type WorkChapter = {
  id: string;
  numeral: string;
  name: string;
  accent: string;
  title: string[];
  body: string;
  work: Work[];
};

export const chapters: WorkChapter[] = [
  {
    id: "weights",
    numeral: "I",
    name: "Weights",
    accent: "#9aa6ff",
    title: ["First, down", "to the weights."],
    body: "A GPT, preference tuning with DPO, a PPO agent, and a KV cache that drops to 2 bits. I wrote these in PyTorch to understand what an API hides.",
    work: [
      {
        slug: "ml-portfolio",
        name: "ML Portfolio",
        line: "Fine-tuning MiniLM lifts SciFact NDCG@10 from 0.645 to 0.703 on 300 held-out queries. A PPO agent reaches the goal in 200 of 200 evaluation episodes on two MiniGrid grids, for each of three seeds. A 0.8M-parameter GPT written by hand reaches 2.42 bits per character on held-out Shakespeare, against 3.60 for a bigram model.",
        stat: "0.703",
        statLabel: "NDCG@10 on SciFact, up from 0.645",
        tags: ["PyTorch", "DPO", "PPO + GAE"],
        lead: true,
      },
      {
        slug: "parameter-golf",
        name: "Parameter Golf",
        line: "OpenAI's efficiency challenge: the best language model that fits in 16 MB and trains in ten minutes. My entry builds on the baseline with EMA, late QAT and a bigram hash. Not yet scored.",
        stat: "16 MB",
        statLabel: "whole-model budget",
        tags: ["Quantization", "EMA", "Bigram hash"],
      },
      {
        slug: "acma",
        name: "ACMA",
        line: "A research prototype that spends one GPU memory budget across prompt compression, KV-cache precision and token eviction.",
        stat: "INT2",
        statLabel: "lowest KV-cache tier",
        tags: ["KV cache", "Bit-packing", "Greedy search"],
      },
    ],
  },
  {
    id: "plumbing",
    numeral: "II",
    name: "Plumbing",
    accent: "#62ccff",
    title: ["Then the system", "around the model."],
    body: "Routing, caching, retrieval, evaluation and code review: the parts of a product that are not the model. Most of it is sized to run on one consumer GPU.",
    work: [
      {
        slug: "llm-gateway",
        name: "LLM Gateway",
        line: "One OpenAI-style API in front of five providers, with cost routing, a similarity cache and circuit breakers. The repo tests its own decisions. On held-out prompts matched for length, the routing classifier scores 62% against 41% for the best length rule. On prompts typed by real people it is no more accurate than always answering \"moderate\". The cache is unsafe when one swapped word changes the answer.",
        stat: "5",
        statLabel: "providers, one API",
        tags: ["Hono", "Redis", "157 tests"],
        lead: true,
      },
      {
        slug: "rag-eval-engine",
        name: "RAG Eval Engine",
        line: "On SciFact, BM25 and dense search fused with RRF score NDCG@10 0.687, against 0.654 for BM25 alone, with the blend chosen on training queries. An LLM judge scores the answers, so a quality regression shows up.",
        stat: "0.687",
        statLabel: "hybrid NDCG@10 on SciFact",
        tags: ["Qdrant", "RRF", "LLM as judge"],
        lead: true,
      },
      {
        slug: "agenthire",
        name: "AgentHire",
        line: "A job-search assistant with five agent roles, built three ways: a web app on a local model, a LangGraph graph that can pause for human approval, and a set of MCP servers. The three are not wired together.",
        stat: "5",
        statLabel: "agent roles",
        tags: ["LangGraph", "MCP", "Ollama"],
        lead: true,
      },
      {
        slug: "enterprise-playground",
        name: "Enterprise Playground",
        line: "A proof of concept: describe a banking screen, and a local 14B model with retrieval over real UI patterns writes the HTML prototype.",
        stat: "$0",
        statLabel: "per token",
        tags: ["QLoRA", "ChromaDB", "One GPU"],
      },
      {
        slug: "git-sentry",
        name: "Git Sentry",
        line: "Three local reviewers and a rule-based gatekeeper stop a risky push before it leaves the machine.",
        stat: "3",
        statLabel: "local reviewers",
        tags: ["Ollama", "Git hooks", "GitHub Actions"],
      },
      {
        slug: "context-engineering-academy",
        name: "Context Engineering Academy",
        line: "Six academies that teach context, evals, agents, MCP and observability through scored playgrounds.",
        stat: "74",
        statLabel: "chapters",
        tags: ["Next.js", "Scored playgrounds"],
        live: "https://aptsalt.github.io/context-engineering-academy/",
      },
      {
        slug: "claude-pilot",
        name: "Claude Pilot",
        line: "A monitoring dashboard for Claude Code: sessions, agents, costs and MCP servers in one place.",
        stat: "321",
        statLabel: "tests",
        tags: ["TypeScript", "SQLite", "SSE"],
      },
      {
        slug: "claude-dashboard",
        name: "Claude Dashboard",
        line: "A canvas view of every agent, skill, team and MCP server in a Claude Code setup.",
        stat: "10 s",
        statLabel: "refresh",
        tags: ["Hooks", "Canvas"],
        live: "https://aptsalt.github.io/claude-dashboard/",
      },
      {
        slug: "tech-deep-dive",
        name: "Tech Deep Dive",
        line: "Written breakdowns of the projects on this page and the technology under each one.",
        stat: "67",
        statLabel: "write-ups",
        tags: ["TypeScript", "Static export"],
        live: "https://aptsalt.github.io/tech-deep-dive/",
      },
      {
        slug: "harvest",
        name: "Harvest",
        line: "Fans a batch of AI tasks out across free model quotas and local models, and recovers when one fails.",
        stat: "$0",
        statLabel: "per batch",
        tags: ["Playwright", "Local models"],
        noPage: true,
      },
      {
        slug: "composio-hiring-pipeline",
        name: "Composio Hiring Pipeline",
        line: "A hiring-pipeline agent on the Composio SDK, built as a platform engineering exercise.",
        stat: "Demo",
        statLabel: "SDK exercise",
        tags: ["Composio", "LLM agent"],
        noPage: true,
      },
    ],
  },
  {
    id: "trust",
    numeral: "III",
    name: "Trust",
    accent: "#63e2ac",
    title: ["Then back to the", "bank, with agents."],
    body: "Three demos of one pattern: an answer that cites its source, and an action that waits for a person to approve it. Two of them also keep a hash-chained audit trail.",
    work: [
      {
        slug: "meridian",
        name: "Meridian",
        line: "A banking-policy copilot simulated in the browser: grounded answers, human approval, and a hash chain you can verify. Angular 22, zoneless, signals first.",
        stat: "0",
        statLabel: "zones",
        tags: ["Angular 22", "Signals", "DPoP"],
        live: "https://aptsalt.github.io/meridian/",
        lead: true,
      },
      {
        slug: "alpha-advisor",
        name: "ALPHA Advisor",
        line: "A wealth-advisory copilot on LangGraph. It pauses for a human, retrieves from a knowledge graph, and writes every step to a SHA-256 hash chain.",
        stat: "SHA-256",
        statLabel: "audit chain",
        tags: ["LangGraph", "GraphRAG", "Neo4j"],
        live: "https://aptsalt.github.io/alpha-advisor/",
        lead: true,
      },
      {
        slug: "beacon",
        name: "Beacon",
        line: "An agentic workspace with no UI, markdown or streaming libraries: cited answers, approved actions, feedback on a span of text.",
        stat: "74 KB",
        statLabel: "whole client, gzipped",
        tags: ["React 19", "Cohere v2", "SSE"],
        lead: true,
      },
      {
        slug: "sentinel-l4-trust-engine",
        name: "Sentinel",
        line: "A prototype trust score for purchases made by agents, with a dispute model trained on synthetic data.",
        stat: "0–1000",
        statLabel: "trust score",
        tags: ["Prototype", "Stripe"],
        noPage: true,
      },
      {
        slug: "nosce",
        name: "Nosce",
        line: "Explains a new idea through something you already know, then quizzes you on it.",
        stat: "33",
        statLabel: "tests",
        tags: ["Analogy engine", "Quizzes"],
      },
      {
        slug: "brainrot-index",
        name: "BrainRot Index",
        line: "Scores a piece of thinking on six cognitive dimensions.",
        stat: "6",
        statLabel: "dimensions",
        tags: ["Gemini", "Scoring"],
        noPage: true,
      },
    ],
  },
  {
    id: "market",
    numeral: "IV",
    name: "Market",
    accent: "#ffb65c",
    title: ["And out to", "real people."],
    body: "Two products are live on their own domains, with sign-in: NavikLab and Discuria. Around them, the visual craft that sits on top of the systems.",
    work: [
      {
        slug: "naviklab",
        name: "NavikLab",
        line: "Scores how a developer steers an AI agent, across six cognitive dimensions. Live, with sign-in and plans.",
        stat: "6",
        statLabel: "dimensions scored",
        tags: ["Next.js", "Supabase", "Stripe"],
        live: "https://naviklab.com",
        lead: true,
      },
      {
        slug: "discuria",
        name: "Discuria",
        line: "Daily critical-thinking training on real scenarios, with spoken prompts, a ranked mode and a score for how you reason.",
        stat: "Live",
        statLabel: "discuria.space",
        tags: ["Next.js", "Neural TTS"],
        live: "https://discuria.space",
        noPage: true,
        lead: true,
      },
      {
        slug: "animated-webgl-library",
        name: "Animated WebGL Library",
        line: "Standalone WebGL pages with no build step. Shaders, figures and generated ambient sound.",
        stat: "130",
        statLabel: "pages",
        tags: ["Three.js", "GLSL", "No build"],
        live: "https://aptsalt.github.io/animated-webgl-library/",
      },
      {
        slug: "mole-world-dashboard",
        name: "Mole World Dashboard",
        line: "A film-production control room: pipeline monitoring, a storyboard viewer and a voice lab.",
        stat: "43",
        statLabel: "API routes",
        tags: ["Next.js", "SSE", "JSON jobs"],
      },
      {
        slug: "smarnh",
        name: "Smarnh",
        line: "Friends react to the same video at different times, and it is cut together as one.",
        stat: "Live",
        statLabel: "group reactions",
        tags: ["Supabase", "Async video"],
        live: "https://reaction-app-lyart.vercel.app",
        noPage: true,
      },
      {
        slug: "thinkforge",
        name: "ThinkForge",
        line: "The platform under Discuria: show how you think, not only what you know.",
        stat: "Platform",
        statLabel: "cognitive scoring",
        tags: ["Next.js", "Scoring"],
        noPage: true,
      },
      {
        slug: "podcast-factory",
        name: "Podcast Factory",
        line: "Pipeline parts for a multi-brand podcast: script, speech, video and publishing.",
        stat: "4",
        statLabel: "stages",
        tags: ["TTS", "Rendering"],
        noPage: true,
      },
    ],
  },
];

export const experience = [
  {
    period: "2026 —",
    role: "AI Engineer, Frontend Lead",
    company: "Citibank, via Scadea",
    place: "",
    note: "A writing assistant for analysts: retrieval over very large, image-heavy documents, with parallel agents drafting multi-section reports. I lead the analyst workspace.",
  },
  {
    period: "2021 — 2026",
    role: "Senior Consultant, Frontend Lead and Applied AI",
    company: "FINRA · BMO",
    place: "Toronto / New York",
    note: "Redesigned Angular and NgRx workflows on a regulatory platform, set the end-to-end testing strategy behind bi-weekly releases, and built AI tooling for test generation, design-to-code and code review.",
  },
  {
    period: "2019 — 2021",
    role: "Senior Frontend Developer",
    company: "Home Depot",
    place: "Toronto",
    note: "Architected the organisation-wide Angular component library used across customer-facing and internal apps.",
  },
  {
    period: "2019",
    role: "Full Stack Developer",
    company: "CIBC",
    place: "Toronto",
    note: "A payment platform for international student fee disbursement.",
  },
  {
    period: "2018 — 2019",
    role: "Full Stack Developer",
    company: "TD Bank",
    place: "Toronto",
    note: "A credit card application with an instant approval flow.",
  },
  {
    period: "2012 — 2016",
    role: "Full Stack Developer",
    company: "Nico Info Systems",
    place: "Hyderabad",
    note: "Enterprise web applications in Java, Spring Boot and Angular.",
  },
];

export const skills = [
  { label: "Frontend", items: ["Angular", "React", "Next.js", "TypeScript", "NgRx / RxJS", "Tailwind", "Three.js / WebGL"] },
  { label: "AI engineering", items: ["RAG pipelines", "LangGraph", "MCP", "LLM-as-judge evals", "QLoRA fine-tuning", "Semantic caching", "Multi-provider routing"] },
  { label: "Backend and data", items: ["FastAPI", "Hono", "Node.js", "Java / Spring", "PostgreSQL", "Redis", "Qdrant", "Neo4j"] },
  { label: "Testing and delivery", items: ["Playwright", "Cypress", "Vitest", "GitHub Actions", "Docker", "Prometheus", "Grafana"] },
];
