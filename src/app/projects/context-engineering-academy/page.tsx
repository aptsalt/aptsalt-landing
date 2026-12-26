import { GraduationCap, BookOpen, Dumbbell, TrendingUp, Terminal, Award } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "context-engineering-academy",
  name: "Context Engineering Academy",
  tagline: "6 academies. 70+ modules. The discipline of shaping AI context — taught through interactive exercises and real-world patterns.",
  accentClass: "accent-teal",
  accentColor: "#14B8A6",
  heroImage: "/aptsalt-landing/images/context-engineering-academy-hero.jpg",
  architectureDiagram: "/aptsalt-landing/images/diagrams/context-engineering-academy.png",
  narrative: {
    hook: "6 academies. 70+ modules. Teaching what I learned.",
    problem:
      "Prompt engineering is a buzzword. Context engineering is a discipline. Most AI education teaches you to write clever prompts — but production AI systems fail because of bad context management, not bad prompts. Missing retrieval, overloaded windows, lost instructions, hallucinated tool calls — these are context problems, not prompt problems.",
    approach:
      "Built 6 academies as one static site: Context Engineering, Agent Observability, LLM Evals, Agentic RAG, Multi-Agent, and Tool Use & MCP. 74 chapters with bad-versus-good code examples, anti-patterns, best-practice checklists and curated resources, plus playgrounds where you toggle context components and watch a quality score move.",
    insight:
      "The best teaching tool turned out to be contrast. In the playgrounds you switch context components on and off and watch the quality score change, and the chapters put bad code next to good. Seeing what goes missing teaches context budgeting faster than any lecture could.",
    failed:
      "The playgrounds are scripted. Every response and every 0 to 100 score was authored as a fixed value; no model is called and nothing is measured, so they show the idea and do not prove it. The enterprise edition is a set of types and notes, with no server behind it.",
  },
  features: [
    {
      icon: <GraduationCap size={20} />,
      title: "6 Structured Academies",
      description:
        "Context Engineering, Agent Observability, LLM Evals, Agentic RAG, Multi-Agent, and Tool Use & MCP. Each one is its own track of chapters.",
    },
    {
      icon: <BookOpen size={20} />,
      title: "74 Chapters",
      description:
        "From 11 to 13 chapters per academy, each written as TypeScript content and built into the static site.",
    },
    {
      icon: <Dumbbell size={20} />,
      title: "Quality-Scored Playgrounds",
      description:
        "Toggle context components and see a 0-100 quality score. Five scenarios for Context Engineering, three for each other academy.",
    },
    {
      icon: <TrendingUp size={20} />,
      title: "Bad vs Good Code",
      description:
        "Code examples show the failing pattern next to the working one, so the difference is concrete.",
    },
    {
      icon: <Terminal size={20} />,
      title: "Anti-Patterns & Checklists",
      description:
        "Each academy collects common anti-patterns and best-practice checklists you can apply to your own system.",
    },
    {
      icon: <Award size={20} />,
      title: "Curated Resources",
      description:
        "Each academy ends with a curated reading list for going further than the chapters.",
    },
  ],
  metrics: [
    { value: "6", label: "Academies" },
    { value: "74", label: "Chapters" },
    { value: "Interactive", label: "Playgrounds" },
    { value: "Open Source", label: "Free Forever" },
  ],
  techStack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "Static Export",
    "GitHub Pages",
  ],
  githubUrl: "https://github.com/aptsalt/context-engineering-academy",
  liveUrl: "https://aptsalt.github.io/context-engineering-academy/",
};

export const metadata = projectMetadata(project);

export default function ContextEngineeringAcademyPage() {
  return <ProjectLayout project={project} />;
}
