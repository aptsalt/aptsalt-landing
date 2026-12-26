import { Map, Search, PanelRight, Inbox, PencilLine, ShieldCheck } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "taste-brain",
  name: "Taste Brain",
  tagline: "One searchable graph of everything I have shared, made, tested, liked or rejected, so that an agent checks my taste before it proposes a look.",
  accentClass: "accent-violet",
  accentColor: "#8B5CF6",
  heroImage: "/aptsalt-landing/workshop/tool-brain.webp",
  narrative: {
    hook: "An agent that forgets what you rejected last week will propose it again this week.",
    problem:
      "After three months there were thousands of small verdicts scattered across notes, test folders and chat logs: this look passed, that voice was flat, this cut was too slow. No session could hold them all, so the same rejected ideas kept coming back.",
    approach:
      "Every item becomes a node in a plain JSONL file under a written schema: a look, a cue, a voice, a test, a verdict. A build step links them with typed edges, adds similarity edges from embeddings computed on the CPU, and groups them into clusters. The app has a map, hybrid search, a panel for each node, a tray for brainstorming, lists, and a written taste profile. Corrections go into a separate file that overrides the extracted data and is never overwritten.",
    insight:
      "Extracted opinions have to be checked against the original words. The screenshot here is from 24 December, a day before the build counted below.",
    failed:
      "The first version was a static page, and the verdict was blunt: a picture of data, not something to work in. It was rebuilt as an app inside Karkhana with a help page and a tour. Auditing it found a second problem: about 6% of the sampled machine-extracted verdicts were over-stated, for example marked as loved with no praise behind them.",
  },
  features: [
    {
      icon: <Map size={20} />,
      title: "A map you can read",
      description:
        "Dotted islands for music, looks, stories, reels and tools, each with a count, so the shape of three months of work is visible at once.",
    },
    {
      icon: <Search size={20} />,
      title: "Hybrid search",
      description:
        "Keyword and embedding search together. Words such as rejected or to test steer the ranking.",
    },
    {
      icon: <PanelRight size={20} />,
      title: "A panel per node",
      description:
        "Each look, cue or test opens with its verdict, its sources and its neighbours.",
    },
    {
      icon: <Inbox size={20} />,
      title: "A brainstorm tray",
      description:
        "Pick references into a tray and send the tray to an agent as the brief for the next piece.",
    },
    {
      icon: <PencilLine size={20} />,
      title: "Corrections that stick",
      description:
        "Fixes live in their own override file, so a rebuild never loses a human correction.",
    },
    {
      icon: <ShieldCheck size={20} />,
      title: "Audited verdicts",
      description:
        "Sampled verdicts were checked against the original words, and the over-stated ones corrected.",
    },
  ],
  metrics: [
    { value: "10,489", label: "Nodes, build of 25 Dec" },
    { value: "26,036", label: "Typed edges" },
    { value: "38,188", label: "Similarity edges" },
    { value: "36", label: "Clusters" },
  ],
  techStack: ["Python", "JSONL nodes", "Hybrid search", "CPU embeddings", "Next.js 16", "Inside Karkhana"],
  localTool: true,
};

export const metadata = projectMetadata(project);

export default function TasteBrainPage() {
  return <ProjectLayout project={project} />;
}
