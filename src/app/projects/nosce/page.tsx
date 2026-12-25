import { Search, Network, BarChart3, Lightbulb, BookOpen, Sparkles } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "nosce",
  name: "Nosce",
  tagline: "γνῶθι σεαυτόν — Know thyself. Then learn anything through your world, with an analogy engine that explains new ideas in terms you already know.",
  accentClass: "accent-cyan",
  accentColor: "#06B6D4",
  heroImage: "/aptsalt-landing/images/nosce-hero.jpg",
  architectureDiagram: "/aptsalt-landing/images/diagrams/nosce.png",
  narrative: {
    hook: "The ancient Greeks carved it above the Oracle at Delphi. Two thousand years later, we still don't have good tools for it.",
    problem:
      "Most explanations are written for nobody in particular. The same paragraph is handed to a nurse, a chef and an accountant, and each has to do the translation work alone. New ideas stick when they attach to something you already understand, and a generic textbook has no idea what that is.",
    approach:
      "Nosce starts with you: what you already know and the world you work in. When you ask about a new concept, its analogy engine explains it through that world, so the unfamiliar arrives in familiar terms. Spaced repetition is there at the API level for coming back to what you learned.",
    insight:
      "Self-knowledge turns out to be a learning tool. The same concept needs a different door for different people, and the best one is usually built from things they already know well. Personalizing the analogy matters more than polishing one explanation for everyone.",
    failed:
      "I have not measured whether a personal analogy helps anyone learn faster, and that is the whole premise. Without a model key, generation falls back to a built-in template, which is a placeholder and not a real analogy.",
  },
  features: [
    {
      icon: <Network size={20} />,
      title: "Analogy Engine",
      description:
        "The core of the product: a new concept goes in, and an explanation comes back built as an analogy to something you already understand.",
    },
    {
      icon: <Search size={20} />,
      title: "Your World as the Lens",
      description:
        "Learn anything through your world. The things you already know become the reference points for the things you don't.",
    },
    {
      icon: <BarChart3 size={20} />,
      title: "Personalized Explanations",
      description:
        "Two people asking about the same idea can get two different analogies, because the explanation is written for the person asking.",
    },
    {
      icon: <Lightbulb size={20} />,
      title: "Cross-Domain Bridges",
      description:
        "An analogy is a bridge between domains: it carries the structure of a familiar idea over to an unfamiliar one.",
    },
    {
      icon: <BookOpen size={20} />,
      title: "Learn Anything",
      description:
        "Not tied to one subject. Bring the concept you are stuck on and get it explained from where you stand.",
    },
    {
      icon: <Sparkles size={20} />,
      title: "Spaced Repetition (API)",
      description:
        "Review scheduling with spaced repetition is available through the API, so what you learn can come back before it fades.",
    },
  ],
  metrics: [
    { value: "Yours", label: "World as the Lens" },
    { value: "Analogy", label: "Core Engine" },
    { value: "Personal", label: "Explanations" },
    { value: "API", label: "Spaced Repetition" },
  ],
  techStack: [
    "Analogy Engine",
    "Personalization",
    "Spaced Repetition API",
    "Next.js",
    "TypeScript",
  ],
  githubUrl: "https://github.com/aptsalt/nosce",
};

export const metadata = projectMetadata(project);

export default function NoscePage() {
  return <ProjectLayout project={project} />;
}
