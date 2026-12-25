import { Users, Bot, Workflow, MessageSquare, Briefcase, Brain } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "agenthire",
  name: "AgentHire",
  tagline: "Five AI agents. One pipeline. Your entire job search — from profile analysis to interview prep — with a web app that runs on local models.",
  accentClass: "accent-red",
  accentColor: "#EF4444",
  heroImage: "/aptsalt-landing/images/agenthire-hero.jpg",
  architectureDiagram: "/aptsalt-landing/images/diagrams/agenthire.png",
  narrative: {
    hook: "Job searching is a pipeline problem. So I built a pipeline.",
    problem:
      "The job search is broken. You write one resume, blast it to 200 companies, and pray. No one analyzes their own strengths objectively. No one researches companies deeply enough. No one tailors their resume for each role. Not because they don't want to — because it takes 40 hours per company to do it right.",
    approach:
      "AgentHire splits the work across five specialized agents: a Profile Analyst, Market Researcher, Match Scorer, Resume Tailor, and Interview Coach. Each has a focused role and returns structured JSON. The web app runs the five as local Ollama calls in a fixed order. They also exist as MCP servers that call Claude, and there is a LangGraph graph that does not call those servers yet.",
    insight:
      "The key wasn't making one agent smarter — it was making five agents specialized. A Market Researcher that only suggests job ideas produces better results than a general-purpose agent asked to do everything. A fixed order keeps the handoffs predictable, Zustand manages the reactive state, and SSE streams every token to the UI in real-time. The swarm is greater than its parts.",
    failed:
      "There are three separate ways to run the agents (the web app, a LangGraph graph and MCP servers) and they are not wired into each other. The hosted demo is a static build with simulated agents and sample jobs, so no model runs there. The eval suites use their own short prompts, not the ones in the web app, so they do not yet score what a user sees.",
  },
  features: [
    {
      icon: <Users size={20} />,
      title: "5 Specialized Agents",
      description:
        "Profile Analyst, Market Researcher, Match Scorer, Resume Tailor, Interview Coach. Each returns structured JSON and has its own MCP server. Focused expertise, composable pipeline.",
    },
    {
      icon: <Workflow size={20} />,
      title: "LangGraph Graph",
      description:
        "A LangGraph graph models the agent flow with conditional edges and state management. The web app does not run through it: it calls the five steps in a fixed order.",
    },
    {
      icon: <Bot size={20} />,
      title: "Local Inference in the App",
      description:
        "The web app runs qwen2.5-coder:14b through Ollama on an RTX 4090. The MCP servers are the exception: they call Claude.",
    },
    {
      icon: <MessageSquare size={20} />,
      title: "Real-Time SSE Streaming",
      description:
        "Every token streams to the UI via Server-Sent Events. Chat system with session persistence, per-message telemetry showing model, duration, tokens, and tok/s.",
    },
    {
      icon: <Briefcase size={20} />,
      title: "AI Resume Parsing",
      description:
        "Upload a .txt resume and Ollama parses it into structured Profile JSON — skills with categories and levels, experience, education. Dynamic skill extraction.",
    },
    {
      icon: <Brain size={20} />,
      title: "4D Match Scoring",
      description:
        "Skills, experience, education, and culture fit — each scored independently. Not a single compatibility number, but a multi-dimensional breakdown of your fit.",
    },
  ],
  metrics: [
    { value: "5", label: "AI Agents" },
    { value: "MCP", label: "Agent Servers" },
    { value: "Ollama", label: "Web App Inference" },
    { value: "SSE", label: "Live Streaming" },
  ],
  techStack: [
    "Next.js 16",
    "React 19",
    "TypeScript 7",
    "Tailwind CSS 4",
    "Zustand 5",
    "React Flow 13",
    "LangGraph",
    "Ollama",
    "Supabase",
    "pgvector",
    "OpenTelemetry",
    "SSE Streaming",
    "Vitest",
    "MCP SDK",
  ],
  githubUrl: "https://github.com/aptsalt/agenthire",
  liveUrl: "https://aptsalt.github.io/agenthire/",
  liveLabel: "Simulated demo",
};

export const metadata = projectMetadata(project);

export default function AgentHirePage() {
  return <ProjectLayout project={project} />;
}
