import { BookOpen, Layers, BarChart3, Search, FileText, Code2 } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "tech-deep-dive",
  name: "Tech Deep Dive",
  tagline: "50+ technologies across 8 projects — because understanding compounds and surface-level knowledge decays.",
  accentClass: "accent-amber",
  accentColor: "#F59E0B",
  heroImage: "/aptsalt-landing/images/tech-deep-dive-hero.jpg",
  architectureDiagram: "/aptsalt-landing/images/diagrams/tech-deep-dive.png",
  narrative: {
    hook: "51 technologies. Because understanding compounds.",
    problem:
      "The tech industry has a depth problem. Developers know the API but not the protocol. They use the framework but can't explain the runtime. Blog posts skim the surface, tutorials copy-paste solutions, and Stack Overflow answers solve symptoms. Real understanding requires going deep — repeatedly.",
    approach:
      "Built a static knowledge base from TypeScript data files: 67 write-ups covering 51 distinct technologies and concepts across 8 of my projects. Each project has an overview with core concepts, its architecture and CI/CD, design patterns, and technology deep dives that go from a plain-language explanation to code and trade-offs.",
    insight:
      "Knowledge compounds, but only if you write it down where the work happened. Tying every technology to a project I built keeps the explanations honest: why it was chosen, what it costs, and what I could have used instead. 51 technologies is a curriculum, not a blog.",
    failed:
      "The write-ups are fixed text in the repository. Nothing checks them against the projects they describe, so they can go stale when that code changes. There is no test suite.",
  },
  features: [
    {
      icon: <BookOpen size={20} />,
      title: "8 Projects",
      description:
        "Write-ups are organized by the project that uses them, from LLM Gateway and RAG Eval Engine to the WebGL library.",
    },
    {
      icon: <BarChart3 size={20} />,
      title: "67 Write-Ups",
      description:
        "67 technology write-ups covering 51 distinct technologies and concepts.",
    },
    {
      icon: <Layers size={20} />,
      title: "Architecture & Design Patterns",
      description:
        "Each project gets its overview, core concepts, architecture, CI/CD and design patterns.",
    },
    {
      icon: <Search size={20} />,
      title: "Layered Explanations",
      description:
        "Each technology starts with an ELI10 and an analogy, then its origin story and how it works.",
    },
    {
      icon: <FileText size={20} />,
      title: "Typed Content",
      description:
        "Content lives in TypeScript data files and is built into a Next.js static export.",
    },
    {
      icon: <Code2 size={20} />,
      title: "Code & Trade-Offs",
      description:
        "Code examples, pros and cons, alternatives and further reading for every technology.",
    },
  ],
  metrics: [
    { value: "51", label: "Technologies" },
    { value: "8", label: "Projects" },
    { value: "67", label: "Write-Ups" },
    { value: "Static", label: "Next.js Export" },
  ],
  techStack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "Static Export",
  ],
  githubUrl: "https://github.com/aptsalt/tech-deep-dive",
};

export const metadata = projectMetadata(project);

export default function TechDeepDivePage() {
  return <ProjectLayout project={project} />;
}
