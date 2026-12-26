import { Download, Search, Film, ListChecks, Bot, Library } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "karkhana",
  name: "Karkhana",
  tagline: "A local workshop for the whole content cycle: bring in, find, edit, transform, voice and score, output. Everything runs on one desk-side machine, and an agent can drive all of it.",
  accentClass: "accent-amber",
  accentColor: "#F59E0B",
  heroImage: "/aptsalt-landing/workshop/karkhana-timeline.webp",
  narrative: {
    hook: "Karkhana means workshop. It is the one place where I bring footage in, find the moment, cut, and render.",
    problem:
      "Making a short film with open models means a dozen separate steps: collect footage and references, find the right five seconds, cut, restyle, voice, score, render, check. Done as loose scripts, each step forgets what the last one knew, and an agent helping you has nothing stable to call.",
    approach:
      "One FastAPI service and one Next.js app over a single library. Everything that comes in is transcribed, split into scenes and embedded as both text and frames, so a moment can be found by what was said or by what it looks like. Finished clips land in project bins, a multi-track timeline cuts them, and one renderer produces the output with captions and an audio spine. The same operations are exposed as an MCP server, so an agent works through the tools I use.",
    insight:
      "The part that mattered most was the dullest: a job queue with one GPU lane and two CPU lanes, and a lease that makes every heavy job check free memory before it starts.",
    failed:
      "The first version had no guard on memory, and two sessions launching at once could take the whole machine down. The screenshot shows an end-to-end test project, not a film: a cathedral set I rebuilt in Blender to match a frame from a public Google demo, then rendered locally.",
  },
  features: [
    {
      icon: <Download size={20} />,
      title: "Intake and indexing",
      description:
        "Links, feeds and local files become library assets: speech-to-text, scene detection, a frame every two seconds, and text and image embeddings stored in SQLite.",
    },
    {
      icon: <Search size={20} />,
      title: "Find the moment",
      description:
        "Text and visual nearest-neighbour search are fused into moments, then a local vision-language model re-ranks them against the brief.",
    },
    {
      icon: <Film size={20} />,
      title: "Timeline editor",
      description:
        "A multi-track editor with a clip bin, an inbox for finished generations and a storyboard view, rendered through one edit-list renderer.",
    },
    {
      icon: <ListChecks size={20} />,
      title: "One queue, three lanes",
      description:
        "Jobs run on one GPU lane and two CPU lanes, stored in SQLite and streamed to the interface as they progress.",
    },
    {
      icon: <Bot size={20} />,
      title: "72 tools for an agent",
      description:
        "Two MCP modules expose the workshop, including the timeline, to Claude Code. Nothing is ever published automatically.",
    },
    {
      icon: <Library size={20} />,
      title: "A taste library",
      description:
        "Shows, looks, sounds and verdicts live beside the media, with a tray that gives an agent the references picked for the current piece.",
    },
  ],
  metrics: [
    { value: "72", label: "Tools an agent can call" },
    { value: "33", label: "Commits, 10 Oct to 25 Dec" },
    { value: "18k", label: "Lines in the API" },
    { value: "3", label: "Job lanes: 1 GPU, 2 CPU" },
  ],
  techStack: ["Python 3.12", "FastAPI", "Next.js 16", "Tailwind CSS 4", "SQLite", "sqlite-vec", "Whisper", "SigLIP2", "ComfyUI", "ffmpeg", "MCP"],
  localTool: true,
};

export const metadata = projectMetadata(project);

export default function KarkhanaPage() {
  return <ProjectLayout project={project} />;
}
