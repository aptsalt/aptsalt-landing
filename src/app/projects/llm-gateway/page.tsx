import { Route, Gauge, DollarSign, Zap, Shield, BarChart3 } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "llm-gateway",
  name: "LLM Gateway",
  tagline: "One API endpoint. Five providers. The gateway routes every prompt to the optimal model — balancing cost, quality, and latency in real-time.",
  accentClass: "accent-blue",
  accentColor: "#3B82F6",
  heroImage: "/aptsalt-landing/images/llm-gateway-hero.jpg",
  architectureDiagram: "/aptsalt-landing/images/diagrams/llm-gateway.png",
  narrative: {
    hook: "Why choose one LLM provider when you can have all of them — and pay less?",
    problem:
      "Every LLM provider has strengths. OpenAI is reliable but expensive. Groq is fast but limited. Ollama is free but local-only. Building on a single provider means accepting its weaknesses. Switching providers means rewriting every integration. The industry treats this as an either/or choice.",
    approach:
      "LLM Gateway presents a single OpenAI-compatible API that routes prompts to the optimal provider based on complexity, cost, and latency. Virtual model names like 'auto', 'fast', 'cheap', and 'quality' let you declare intent instead of picking models. Semantic caching catches rephrased queries. Circuit breakers handle failures gracefully.",
    insight:
      "The real innovation isn't routing — it's the scoring function. Each provider gets a composite score weighted by cost, quality, and latency, with weights configurable per routing strategy. The system prefers local Ollama if it scores within 70% of the best option — because free inference that's 'good enough' beats expensive inference that's marginally better.",
    failed:
      "The complexity classifier matches English words, and it shows: on human-written test prompts it misses over half of the complex ones, and 60% of its complex calls are wrong. The similarity cache can return the answer to a different question. A stream cannot fail over once it has started, and the billing code is not mounted on any route.",
  },
  features: [
    {
      icon: <Route size={20} />,
      title: "Intelligent Routing",
      description:
        "Prompt complexity classifier routes to optimal provider. Four strategies — balanced, cost, quality, latency — with configurable weight sliders. Local-first preference.",
    },
    {
      icon: <Zap size={20} />,
      title: "Semantic Caching",
      description:
        "Redis cosine similarity over Ollama embeddings at a 0.95 threshold. For non-streaming requests. In the repo's own eval of 40 query pairs, that threshold served 35% of paraphrases from cache and a wrong answer for 10% of near-identical different questions, so it is not safe where one swapped word changes the answer.",
    },
    {
      icon: <Shield size={20} />,
      title: "Circuit Breakers",
      description:
        "Per-provider state machine with circuit-breaker failover. When a provider's breaker is open it is skipped, even as the primary, and the request goes to another provider.",
    },
    {
      icon: <DollarSign size={20} />,
      title: "Budget Control",
      description:
        "Per-key monthly token and USD limits. Global budget enforcement with per-request cost tracking. Never get a surprise bill again.",
    },
    {
      icon: <BarChart3 size={20} />,
      title: "14-Task Benchmarking",
      description:
        "Standardized evaluation across Knowledge, Code, Summarization, Reasoning, and Instruction Following. Reflects real latency through your infrastructure.",
    },
    {
      icon: <Gauge size={20} />,
      title: "Metrics & Dashboards",
      description:
        "Prometheus metrics + a Grafana dashboard. 7-page dashboard with latency charts, provider health, cache stats, and budget usage.",
    },
  ],
  metrics: [
    { value: "137", label: "Tests Passing" },
    { value: "5", label: "LLM Providers" },
    { value: "62%", label: "Routing classifier, length-matched test (best length rule: 41%)" },
    { value: "7", label: "Dashboard Pages" },
  ],
  techStack: [
    "TypeScript 5.7",
    "Hono 4.6",
    "Redis 7",
    "PostgreSQL 16",
    "Drizzle ORM",
    "Prometheus",
    "Grafana",
    "Zod",
    "Ollama",
    "Groq",
    "Together AI",
    "OpenAI",
    "Anthropic",
  ],
  githubUrl: "https://github.com/aptsalt/llm-gateway",
  liveUrl: "https://aptsalt.github.io/llm-gateway/",
  liveLabel: "Project page",
};

export const metadata = projectMetadata(project);

export default function LlmGatewayPage() {
  return <ProjectLayout project={project} />;
}
