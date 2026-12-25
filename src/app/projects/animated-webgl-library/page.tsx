import { Sparkles, Waves, Hexagon, Music, Code2, Gauge } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "animated-webgl-library",
  name: "Animated WebGL Library",
  tagline: "130 visualization pages in light and motion — particles, fractal beings, human figure studies, and ambient scenes on three.js.",
  accentClass: "accent-indigo",
  accentColor: "#6366F1",
  heroImage: "/aptsalt-landing/images/animated-webgl-library-hero.jpg",
  architectureDiagram: "/aptsalt-landing/images/diagrams/animated-webgl-library.png",
  narrative: {
    hook: "130 visual experiments in light and math.",
    problem:
      "Creative coding is often dismissed as 'not real engineering.' But making an interface feel alive takes real care: geometry, motion, timing and restraint. GPU programming requires thinking in parallel. Shader math requires thinking in gradients. And doing it without a framework to lean on requires thinking in constraints.",
    approach:
      "Built a library of 130 pages in plain HTML and JavaScript, grouped into ambient journeys, human figure motion studies, a life journey series and figure compositions. Each is a standalone page with no build step, loading three.js r128 from a CDN, ready to embed as an iframe background or to copy the canvas. Some pages share particle, theme, shader and audio scripts.",
    insight:
      "The constraint of standalone pages forces simple solutions. With no build step and no framework, every piece has to carry its own scene, loop and resize handling, so what matters stays visible in the source. The beauty is a byproduct of the engineering.",
    failed:
      "I have no frame-rate numbers. CI opens every page in headless Chrome and fails on script errors, missing files or blank renders, but it uses a software renderer, so it says nothing about speed on a real device. The scenes keep moving but are not seamless loops, and each page needs the network to load three.js.",
  },
  features: [
    {
      icon: <Sparkles size={20} />,
      title: "130 Visualization Pages",
      description:
        "From quiet ambient journeys to human figure studies. Each page stands alone, with its full source in one place.",
    },
    {
      icon: <Waves size={20} />,
      title: "Particle Systems",
      description:
        "Three.js particle scenes with thousands of points forming flows, beings and constellations.",
    },
    {
      icon: <Hexagon size={20} />,
      title: "Human Figure Studies",
      description:
        "Collections of figure motion studies, a life journey series and aesthetic figure compositions, alongside branching fractal beings.",
    },
    {
      icon: <Music size={20} />,
      title: "Web Audio Soundscapes",
      description:
        "Some pages load a shared Web Audio engine that generates ambient sound, such as nature textures and binaural tones.",
    },
    {
      icon: <Code2 size={20} />,
      title: "Custom GLSL Shaders",
      description:
        "Selected scenes use hand-written vertex and fragment shaders from a shared shader library.",
    },
    {
      icon: <Gauge size={20} />,
      title: "Easy to Embed",
      description:
        "Use a page as an iframe background or corner element, or copy its canvas code into your own site.",
    },
  ],
  metrics: [
    { value: "130", label: "Visualization Pages" },
    { value: "WebGL", label: "GPU Rendered" },
    { value: "r128", label: "three.js via CDN" },
    { value: "0", label: "Build Steps" },
  ],
  techStack: [
    "Three.js",
    "WebGL",
    "GLSL",
    "JavaScript",
    "Canvas API",
    "Web Audio API",
    "HTML",
  ],
  githubUrl: "https://github.com/aptsalt/animated-webgl-library",
  liveUrl: "https://aptsalt.github.io/animated-webgl-library/",
};

export const metadata = projectMetadata(project);

export default function AnimatedWebGLLibraryPage() {
  return <ProjectLayout project={project} />;
}
