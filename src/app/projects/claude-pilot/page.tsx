import { Compass, Workflow, Terminal, Brain, Shield, Layers } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "claude-pilot",
  name: "Claude Pilot",
  tagline: "Mission control for Claude Code — a dashboard for live activity, token costs, agents and handoffs, run from source.",
  accentClass: "accent-orange",
  accentColor: "#F97316",
  heroImage: "/aptsalt-landing/images/claude-pilot-hero.jpg",
  architectureDiagram: "/aptsalt-landing/images/diagrams/claude-pilot.png",
  narrative: {
    hook: "Your coding agent is busy. Do you know with what?",
    problem:
      "A coding agent reads files, runs commands and spends tokens faster than you can follow in a terminal. Which tools did it call, what did the session cost, which agents and MCP servers are switched on, where did a handoff stall? Without a dashboard those answers are scattered across log files.",
    approach:
      "Claude Pilot installs hook scripts into Claude Code that send events to Next.js API routes. They are stored in SQLite and streamed to the dashboard over Server-Sent Events, with views for sessions, projects and costs, agents, MCP servers, hooks and alerts. It runs from source: clone, build and start it locally.",
    insight:
      "You can only steer what you can see. Once every tool call leaves a receipt, a session stops being a scroll of terminal output and becomes something you can replay, price and hand off. The dashboard watches and organizes the work; Claude Code still does it.",
    failed:
      "The package name was already taken: claude-pilot on npm is a different project by another author, so this one runs from source and has no one-line install.",
  },
  features: [
    {
      icon: <Compass size={20} />,
      title: "Live Activity Tracking",
      description:
        "Hook scripts report tool calls, session starts and ends, and errors. Events appear in the dashboard over Server-Sent Events.",
    },
    {
      icon: <Workflow size={20} />,
      title: "MCP Server",
      description:
        "An MCP server with 6 tools lets Claude Code query the dashboard itself: stats, events, agents, MCP servers, tool stats and receipts.",
    },
    {
      icon: <Terminal size={20} />,
      title: "Handoff Pipeline",
      description:
        "A typed Task, Claim, Act, Receipt, Verify pipeline with PLAN, ACT and VERIFY phase gates for coordinating work between agents.",
    },
    {
      icon: <Brain size={20} />,
      title: "Sessions & Costs",
      description:
        "Session replay with a tool call timeline and cost per step, plus per-project cost tracking read from local Claude Code data.",
    },
    {
      icon: <Shield size={20} />,
      title: "Alerts & Webhooks",
      description:
        "Configurable rules for cost thresholds, error spikes and long sessions, with browser notifications and Slack or Discord webhooks.",
    },
    {
      icon: <Layers size={20} />,
      title: "Manage From the UI",
      description:
        "Activate agents, toggle MCP servers and build Claude Code hooks from templates or from scratch.",
    },
  ],
  metrics: [
    { value: "13", label: "Dashboard Views" },
    { value: "7", label: "Hook Scripts" },
    { value: "321", label: "Tests" },
    { value: "SQLite", label: "Local Storage" },
  ],
  techStack: [
    "TypeScript",
    "Next.js 16",
    "Claude Code Hooks",
    "Model Context Protocol",
    "Node.js",
    "SQLite",
    "Server-Sent Events",
    "Vitest",
  ],
  githubUrl: "https://github.com/aptsalt/claude-pilot",
};

export const metadata = projectMetadata(project);

export default function ClaudePilotPage() {
  return <ProjectLayout project={project} />;
}
