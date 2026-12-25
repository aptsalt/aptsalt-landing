import { Activity, Box, Webhook, Clock, Coins, Eye } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "claude-dashboard",
  name: "Claude Dashboard",
  tagline: "Claude Code mission control — hook events, a canvas map of your agents and tools, and token and cost charts.",
  accentClass: "accent-lime",
  accentColor: "#84CC16",
  heroImage: "/aptsalt-landing/images/claude-dashboard-hero.jpg",
  architectureDiagram: "/aptsalt-landing/images/diagrams/claude-dashboard.png",
  narrative: {
    hook: "See everything. Miss nothing.",
    problem:
      "Claude Code is powerful but opaque. When you're running autonomous coding sessions, you need to see what's happening — which files are being read, what tools are called, how many tokens are consumed, and when things go sideways. Without observability, you're trusting a black box with your codebase.",
    approach:
      "Built a monitoring dashboard that Claude Code hooks post events to. The page polls its API routes every 10 seconds, draws agents, MCP servers, skills and teams as nodes on a canvas, and charts tool usage, cost, sessions and model tokens. It reads the ~/.claude directory, and you can manage agents and MCP servers from the same place.",
    insight:
      "The canvas view makes an invisible setup visible: which agents, MCP servers, skills and teams exist, and which are active right now. Pair that with a live event feed and you stop guessing what a session is doing. Observability is the feature.",
    failed:
      "The cost chart is a rough figure, because it prices every token at output rates. The dashboard polls every 10 seconds instead of streaming, so it can lag a fast session. It has no authentication, so it stays on localhost.",
  },
  features: [
    {
      icon: <Webhook size={20} />,
      title: "Hook Event Feed",
      description:
        "Claude Code hooks post tool calls, session starts and ends, and errors to the dashboard, shown in a live feed you can filter by event type.",
    },
    {
      icon: <Box size={20} />,
      title: "Canvas Ecosystem View",
      description:
        "Agents, MCP servers, skills and teams drawn as interactive nodes on a canvas. Active ones spread outward and glow; inactive ones cluster at the center.",
    },
    {
      icon: <Activity size={20} />,
      title: "Agent Kanban & MCP Toggles",
      description:
        "A board with Inactive, Active, Working and Done columns for agents, plus switches to turn MCP servers on and off.",
    },
    {
      icon: <Clock size={20} />,
      title: "Dashboard Charts",
      description:
        "Tool distribution, daily cost, session patterns, daily activity, model token usage and an hour-of-day heatmap.",
    },
    {
      icon: <Coins size={20} />,
      title: "Token & Cost Tracking",
      description:
        "Token usage and cost figures read from Claude Code's local stats, with an Opus vs Sonnet breakdown and cache hit rates.",
    },
    {
      icon: <Eye size={20} />,
      title: "Skills & Teams",
      description:
        "Browse registered slash commands and team configurations, and keep a daily receipt log of activity as Markdown.",
    },
  ],
  metrics: [
    { value: "10 s", label: "API Polling" },
    { value: "Canvas", label: "Ecosystem View" },
    { value: "Hooks", label: "Event Source" },
    { value: "Local", label: "~/.claude Data" },
  ],
  techStack: [
    "Next.js 16",
    "Canvas API",
    "Claude Code Hooks",
    "TypeScript",
    "Tailwind CSS",
    "Recharts",
    "React 19",
  ],
  githubUrl: "https://github.com/aptsalt/claude-dashboard",
  liveUrl: "https://aptsalt.github.io/claude-dashboard/",
  liveLabel: "Project page",
};

export const metadata = projectMetadata(project);

export default function ClaudeDashboardPage() {
  return <ProjectLayout project={project} />;
}
