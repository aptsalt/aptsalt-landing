import {
  ShieldAlert,
  Cpu,
  ScanLine,
  Workflow,
  Gauge,
  Activity,
} from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "git-sentry",
  name: "Git Sentry",
  tagline:
    "An AI git guardian that reviews your changes for free locally, then can spend premium API tokens only where the diff actually demands them.",
  accentClass: "accent-red",
  accentColor: "#ef4444",
  narrative: {
    hook: "The cheapest code review is the one that never reaches a paid API.",
    problem:
      "Sending every diff to a frontier model for review is slow and expensive, and the bill scales linearly with how often you commit. But skipping review is worse: a leaked API key, an unguarded eval(), or a SQL injection sails straight into main. Most teams pick one failure mode or the other — either they pay on every push, or they trust the author and hope.",
    approach:
      "Git Sentry splits review into two cost layers. Layer 1 runs three local Ollama reviewers plus a rule-based gatekeeper on git add and git push — zero API cost, feedback at the keyboard, and only the push can be blocked. Layer 2 lives in GitHub Actions CI and can call Claude Sonnet on just the files Layer 1 flagged as complex; by default it reviews the whole diff.",
    insight:
      "Treating model spend as an architectural decision instead of a config value changes the economics: CI can send only the flagged files to the API and skip the boilerplate. The local pass also gives the dual-phase scanner a free first look — instant regex catches the obvious leaks before a single token is spent, and the LLM phase reserves its budget for the OWASP and auth reasoning that regex can't do.",
    failed:
      "In CI, files the classifier leaves out are not reviewed by any model, so a wrong classification is a blind spot. When the whole diff is sent instead, it is cut at 15,000 characters. The commit hook only reports; the push hook is the one that blocks. How often the reviewers are right has not been measured here.",
  },
  features: [
    {
      icon: <Cpu size={20} />,
      title: "Three Local Reviewers + Gatekeeper",
      description:
        "git add and git push trigger three Ollama reviewers (qwen2.5-coder:14b) and a rule-based gatekeeper — fully local, $0 in API cost.",
    },
    {
      icon: <Workflow size={20} />,
      title: "Two-Layer Cost Architecture",
      description:
        "Layer 1 reviews for free locally; Layer 2 in GitHub Actions invokes Claude Sonnet, and can limit it to files marked complex. By default CI reviews the whole diff.",
    },
    {
      icon: <ScanLine size={20} />,
      title: "Dual-Phase Security Scanner",
      description:
        "Phase 1 is instant regex for API keys, eval(), and SQL/command injection. Phase 2 is an LLM deep pass covering OWASP categories and authentication logic that pattern matching can't reason about.",
    },
    {
      icon: <Gauge size={20} />,
      title: "Deduction-Based Scoring",
      description:
        "Each finding subtracts from the score, producing a single legible health number per change instead of an unranked wall of warnings to triage manually.",
    },
    {
      icon: <ShieldAlert size={20} />,
      title: "Zero-Tolerance Push Block",
      description:
        "Any critical-severity finding blocks the push outright — leaked secrets, injection, broken auth. git add and commits are not blocked.",
    },
    {
      icon: <Activity size={20} />,
      title: "Live WebSocket Dashboard",
      description:
        "While git-sentry push runs, the CLI streams agent progress and findings over a WebSocket into a Next.js dashboard, so each agent's result appears as it finishes.",
    },
  ],
  metrics: [
    { value: "Push", label: "Block Point" },
    { value: "3", label: "Local Reviewers" },
    { value: "$0", label: "Local Review Cost" },
    { value: "2", label: "Scanner Phases" },
  ],
  techStack: [
    "TypeScript",
    "Next.js 15",
    "Ollama",
    "qwen2.5-coder:14b",
    "Claude Sonnet API",
    "GitHub Actions",
    "SQLite",
    "WebSocket",
  ],
  githubUrl: "https://github.com/aptsalt/git-sentry",
};

export const metadata = projectMetadata(project);

export default function GitSentryPage() {
  return <ProjectLayout project={project} />;
}
