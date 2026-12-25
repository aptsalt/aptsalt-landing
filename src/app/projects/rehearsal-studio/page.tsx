import { LayoutGrid, Camera, Smartphone, Clapperboard, Bot, ScanSearch } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "rehearsal-studio",
  name: "Rehearsal Studio",
  tagline: "Block a shot once with stick figures, render many takes of it as cheap 3D previs on the CPU, pick one, and let the pick direct the video model.",
  accentClass: "accent-orange",
  accentColor: "#F97316",
  heroImage: "/aptsalt-landing/workshop/tool-rehearsal-wall.webp",
  screenshots: ["/aptsalt-landing/workshop/tool-rehearsal-sheet.webp"],
  narrative: {
    hook: "AI video is made by re-rolling. You only see where the camera was after you have paid for the GPU time.",
    problem:
      "Prompt, wait, look, prompt again. The choices that make a shot (where people stand, where the camera is, how it moves, when it cuts) only become visible in the finished clip, minutes later. A film set solves this with a rehearsal: block it cheaply, look at the options, commit, then roll.",
    approach:
      "A scene is a small JSON file: a floor plan, stand-in figures, marks and moves. From one blocked shot the tool writes 6 to 12 different takes (camera setup, camera move, a multi-camera cut) and Blender renders every camera of every take as a small playblast, with a contact sheet and a .blend file. A take wall shows them side by side on a laptop or a phone. The take you pick is written back into the scene file, and from there it can export prompts and control videos or go to a local generation lane.",
    insight:
      "The previs half works. The lesson from the generation half was to put everything into the one frame the model paints from, and to check that first frame by machine before spending minutes on a clip.",
    failed:
      "The generation half is still experimental, and I say so on the tool's own status page: the first clip followed the blocking and the push-in, but with no set description the empty background became sky or sea and unnamed actors came out as strangers. Reference pictures were copied in as layout. As of 25 December no outside creator has used it; that is the biggest gap.",
  },
  features: [
    {
      icon: <LayoutGrid size={20} />,
      title: "Many takes before any generation",
      description:
        "Block a shot once. The tool makes 6 to 12 takes that differ in camera setup, camera move and cutting, so the choice is made by looking, not by imagining.",
    },
    {
      icon: <Camera size={20} />,
      title: "Every camera, rendered",
      description:
        "Blender renders each camera of each take on the CPU with Cycles, plus the edit, a contact sheet with one row per camera, and a .blend file you can open.",
    },
    {
      icon: <Smartphone size={20} />,
      title: "A take wall, phone first",
      description:
        "Takes play side by side with a plain-language label for setup, move and cut. Keep, drop, compare two, or use one.",
    },
    {
      icon: <Clapperboard size={20} />,
      title: "The pick drives the clip",
      description:
        "The picked take's cameras and cuts are written back into the scene file, then exported as prompts and control videos for a video model.",
    },
    {
      icon: <Bot size={20} />,
      title: "An MCP server, so agents can direct",
      description:
        "31 tools. An agent can block a shot, make takes, read the contact sheets and drop the broken ones, and leave the final pick to a person.",
    },
    {
      icon: <ScanSearch size={20} />,
      title: "A check on the first frame",
      description:
        "Before a clip is rendered, the first painted frame is checked against the blocking, so a wrong frame costs seconds and not minutes.",
    },
  ],
  metrics: [
    { value: "31", label: "MCP tools" },
    { value: "24", label: "Takes of 4 shots in 495 s, no GPU" },
    { value: "82", label: "Tests, per its status page" },
    { value: "0", label: "npm packages to install" },
  ],
  techStack: ["Node.js", "Blender 4.x", "Cycles on CPU", "ffmpeg", "MCP", "Plain HTML and JS", "JSON scene files"],
  localTool: true,
};

export const metadata = projectMetadata(project);

export default function RehearsalStudioPage() {
  return <ProjectLayout project={project} />;
}
