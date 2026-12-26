import { Move3d, MessageSquare, Columns2, RefreshCw, Bot, Plug } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "shotloop",
  name: "ShotLoop",
  tagline: "Review Blender previs in the browser, try a better camera in the real 3D scene, and have Blender re-render only the shots you changed.",
  accentClass: "accent-cyan",
  accentColor: "#06B6D4",
  heroImage: "/aptsalt-landing/workshop/tool-shotloop-compare.webp",
  narrative: {
    hook: "Most review tools stop at a comment on a video. This one keeps going until the note closes itself.",
    problem:
      "Reviewing previs usually means writing 'camera too low in shot 3', waiting for someone to open Blender, and re-rendering the whole cut to see one change. With an agent in the loop it is worse: a comment in prose is not something an agent can act on.",
    approach:
      "A closed loop. You pause on a frame, draw on it and write a note. Or you drag two dots on a plan map (camera and target) and see the new framing live in the real scene. The change becomes a proposal, Blender re-renders only the shots it touches, ffmpeg splices them into a new version, and a side-by-side compare opens by itself. Notes marked for an agent come out as versioned JSON with the frame and the drawing attached.",
    insight:
      "It was the first attempt at replacing 're-roll and hope' with direction, and it taught me what the next tool needed. ShotLoop is good at fixing a shot that exists.",
    failed:
      "What I was missing was a way to see many options before any shot exists. ShotLoop could not give me that, and it became Rehearsal Studio a month later.",
  },
  features: [
    {
      icon: <Move3d size={20} />,
      title: "Direct",
      description:
        "A live camera view beside a top-down plan. Drag the camera and its target, choose wide, medium, close or extreme close-up, and the lens is solved for you, with an occlusion warning.",
    },
    {
      icon: <MessageSquare size={20} />,
      title: "Review",
      description:
        "Frame stepping, vector drawings and notes on a shot-aware timeline.",
    },
    {
      icon: <Columns2 size={20} />,
      title: "Compare",
      description:
        "Any two versions side by side or as a wipe, in sync. It opens automatically after a re-render.",
    },
    {
      icon: <RefreshCw size={20} />,
      title: "Re-render only what changed",
      description:
        "A Blender add-on and a headless command apply proposals, render only the touched shots and splice the cut.",
    },
    {
      icon: <Bot size={20} />,
      title: "An agent layer",
      description:
        "Versioned notes with a JSON schema, and an MCP server that can do what the interface can.",
    },
    {
      icon: <Plug size={20} />,
      title: "Render adapters",
      description:
        "Blender is built in. ComfyUI and plain HTTP adapters pass a layout clip and a start frame to another renderer.",
    },
  ],
  metrics: [
    { value: "5", label: "Camera moves: lock, dolly, truck, arc, custom" },
    { value: "3", label: "Render adapters" },
    { value: "3,800", label: "Lines of my own Python and JS" },
    { value: "16 Nov", label: "First working version" },
  ],
  techStack: ["Python 3.10+", "Blender 4.x add-on", "ffmpeg", "Three.js", "MCP", "JSON Schema"],
  localTool: true,
};

export const metadata = projectMetadata(project);

export default function ShotLoopPage() {
  return <ProjectLayout project={project} />;
}
