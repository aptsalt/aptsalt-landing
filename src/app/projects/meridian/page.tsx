import {
  Workflow,
  ShieldCheck,
  Quote,
  CheckCircle2,
  Gauge,
  Activity,
} from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "meridian",
  name: "Meridian",
  tagline:
    "A fully zoneless, signals-first simulation of an agentic banking-policy copilot in Angular 22 — a bank's policy copilot pattern, with citations, governed retrieval, and a hash-chained audit trail, all in the browser.",
  accentClass: "accent-blue",
  accentColor: "#4d9fff",
  narrative: {
    hook: "In regulated banking, a copilot that can't show its work is a liability, not an asset.",
    problem:
      "Banking copilots fail the moment they leave the demo. A confident answer with no provenance is unusable when compliance asks 'where did this come from?'. Retrieval runs unscoped across data the user was never permitted to see. Approvals happen in someone's head with no record, and there is no immutable trail to reconstruct what the system did or why. Layer on FAPI 2.0 token requirements and the bar for a real financial assistant is far above 'wire up a chat box to an LLM'.",
    approach:
      "Meridian simulates a disciplined agentic RAG loop in Angular 22 — plan, retrieve, grade, call MCP tools, stream, enforce guardrails, pause for human-in-the-loop approval, then commit to a hash-chained audit log. It runs entirely in the browser: no LLM, backend, vector store or MCP server, so citations, approvals, groundedness scores and the audit chain are illustrative. The entire app is zoneless and signals-first: change detection is driven by signal / computed / effect with no zone.js anywhere. Click a citation and a drawer opens with the exact span highlighted. Retrieval scope is gated via toggles, rejections demand a reason that flows straight to the audit trail, and inline eval meters plus cost and latency readouts keep the operator in view. Security is sketched in FAPI 2.0 style: a DPoP HTTP interceptor attaches an unsigned proof, with functional route and scope guards.",
    insight:
      "The hard part of an agentic copilot in finance isn't the model — it's the seam around it. By keeping every piece of state on a signal surface, the mock engine is designed to be swapped for Azure OpenAI plus a vector store without rewriting components. Governance, provenance, and permission aren't features bolted on after the fact; they're the architecture the simulation is there to show.",
    failed:
      "It is a simulation, and the limits are listed in the repo. Retrieval is keyword scoring over a synthetic corpus, groundedness is a formula over the citation count, tool results are fixed strings, and the audit chain uses a 32-bit hash that is not cryptographic. No model has been connected yet.",
  },
  features: [
    {
      icon: <Workflow size={20} />,
      title: "Agentic RAG Loop",
      description:
        "Plan → retrieve → grade → MCP tools → stream → guardrails → human approval → audit. A simulated, inspectable pipeline that shows each step instead of a single opaque call to a model.",
    },
    {
      icon: <Quote size={20} />,
      title: "Clickable Citations",
      description:
        "Claims link to their source. Click a citation and a drawer opens with the exact span highlighted in context — the provenance experience, simulated over mock data.",
    },
    {
      icon: <CheckCircle2 size={20} />,
      title: "Human-in-the-Loop Approval",
      description:
        "The simulated agent pauses for operator sign-off. Reject-with-reason captures the rationale and writes it straight to the hash-chained audit log.",
    },
    {
      icon: <ShieldCheck size={20} />,
      title: "FAPI 2.0 Patterns",
      description:
        "An illustrative DPoP HTTP interceptor (the proof is unsigned), OAuth2 + PKCE + PAR behind a BFF modelled rather than run, and functional route and scope guards.",
    },
    {
      icon: <Gauge size={20} />,
      title: "Governed Retrieval Scope",
      description:
        "Permission-gated scope toggles show how retrieval stays inside what the user is allowed to see. Inline eval meters display simulated groundedness scores.",
    },
    {
      icon: <Activity size={20} />,
      title: "Cost & Latency Transparency",
      description:
        "Simulated cost and latency readouts plus a light/dark interface keep the operator informed at every step.",
    },
  ],
  metrics: [
    { value: "Angular 22", label: "Framework" },
    { value: "0", label: "zone.js" },
    { value: "FAPI 2.0", label: "Patterns (Simulated)" },
    { value: "100%", label: "Signals-Driven" },
  ],
  techStack: [
    "Angular 22",
    "Signals (signal/computed/effect)",
    "Signal input()",
    "Zoneless Change Detection",
    "RxJS",
    "OnPush",
    "DPoP / FAPI 2.0",
    "OAuth2 + PKCE + PAR",
    "BFF",
    "Simulated MCP Tools",
    "SCSS",
  ],
  githubUrl: "https://github.com/aptsalt/meridian",
  liveUrl: "https://aptsalt.github.io/meridian/",
};

export const metadata = projectMetadata(project);

export default function MeridianPage() {
  return <ProjectLayout project={project} />;
}
