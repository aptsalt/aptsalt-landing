import { Globe2, BarChart3, Film, Lock, Radio, MapPin } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "mole-world-dashboard",
  name: "Mole World Dashboard",
  tagline: "216+ Claude sessions built a film production studio — a dashboard for AI content pipelines, from WhatsApp message to finished clip.",
  accentClass: "accent-pink",
  accentColor: "#EC4899",
  heroImage: "/aptsalt-landing/images/mole-world-dashboard-hero.jpg",
  architectureDiagram: "/aptsalt-landing/images/diagrams/mole-world-dashboard.png",
  narrative: {
    hook: "216+ Claude sessions made a film production studio.",
    problem:
      "Producing films with AI means juggling prompts, images, videos, narration and compositing across many tools. Without a dashboard, you're flying blind through a creative tornado. Jobs overlap, context gets lost, and no one knows where each asset is.",
    approach:
      "Built a production dashboard over a file-based pipeline: WhatsApp messages become jobs that workers process, job state lives in JSON files, and Next.js API routes read them and stream status to the browser over Server-Sent Events. It covers the queue, storyboard, clips and composing, a voice lab, research and analytics. The pipeline workers live in a separate private repo; without them the dashboard shows demo data.",
    insight:
      "The magic wasn't any single screen — it was making the invisible visible. When every job has a status you can watch, you see where the bottlenecks are and what needs a retry. Plain JSON files were enough to connect the pipeline to the dashboard. The dashboard became the production's memory.",
    failed:
      "The repo has no automated tests. There is no hosted demo either; it runs locally, with a demo mode that needs no backend.",
  },
  features: [
    {
      icon: <Globe2 size={20} />,
      title: "Production Queue",
      description:
        "Queue and production views show each job as it moves through the pipeline, with a queue editor for what runs next.",
    },
    {
      icon: <BarChart3 size={20} />,
      title: "Content Analytics",
      description:
        "Performance insights across the content pipeline, charted with Recharts.",
    },
    {
      icon: <Film size={20} />,
      title: "Storyboard & Compose",
      description:
        "Storyboard view, clip browser and a timeline composition editor for assembling finished shots.",
    },
    {
      icon: <Lock size={20} />,
      title: "Voice Lab",
      description:
        "A voice library for playing reference clips and marking voices to keep or replace.",
    },
    {
      icon: <Radio size={20} />,
      title: "Live Status Stream",
      description:
        "A Server-Sent Events route pushes job status changes to the browser as the workers update the JSON files.",
    },
    {
      icon: <MapPin size={20} />,
      title: "Demo Mode",
      description:
        "The GitHub Pages build drops the API routes and serves demo JSON, so anyone can look around without the pipeline.",
    },
  ],
  metrics: [
    { value: "216+", label: "Claude Sessions" },
    { value: "43", label: "API Routes" },
    { value: "SSE", label: "Live Updates" },
    { value: "28", label: "Page Routes" },
  ],
  techStack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "Zustand",
    "Recharts",
    "Server-Sent Events",
    "JSON Job Files",
  ],
  githubUrl: "https://github.com/aptsalt/mole-world-dashboard",
};

export const metadata = projectMetadata(project);

export default function MoleWorldDashboardPage() {
  return <ProjectLayout project={project} />;
}
