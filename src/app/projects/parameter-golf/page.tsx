import {
  Minimize2,
  Binary,
  Gauge,
  Layers,
  TrendingUp,
  Hash,
} from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "parameter-golf",
  name: "Parameter Golf",
  tagline:
    "OpenAI's official efficiency challenge: train the best language model that fits in 16 MB and trains in under 10 minutes on 8xH100. My fork combines EMA, late QAT, a bigram hash and a 3.5x MLP into one configuration — a submission that has not been scored yet.",
  accentClass: "accent-pink",
  accentColor: "#ec4899",
  narrative: {
    hook: "When the budget is fixed at 16 megabytes, every bit you spend has to earn its place.",
    problem:
      "Most language-model work assumes scale is free — more parameters, more compute, more data. The Parameter Golf challenge inverts that. You get a hard 16 MB artifact cap and a 10-minute training window on 8xH100, then you race to the lowest bits/byte on held-out FineWeb. There's nowhere to hide: a single wasted layer, a sloppy quantization scheme, or an optimizer that converges slowly blows the entire budget. Doing well means questioning every default the field takes for granted.",
    approach:
      "I treated the model as a compression problem under constraint. Starting from OpenAI's baseline, which already uses the Muon optimizer, I built one configuration that combines EMA weight averaging, late Quantization-Aware Training (a technique from community records), a 20,480-bucket bigram hash and a 3.5x MLP. It lives on the branch submission/leaky-relu-ema-bigram20k.",
    insight:
      "The challenge rewards engineering judgment, not raw scale. Muon comes from the baseline and QAT from the community; the work in this fork is putting EMA, late QAT, the bigram hash and a wider MLP together inside one size and time budget. Efficiency isn't a smaller version of scale; it's a different optimization problem with its own frontier.",
    failed:
      "Nothing is scored yet: the validation score for this configuration is still to be run, so this page reports a submission, not a result.",
  },
  features: [
    {
      icon: <Binary size={20} />,
      title: "Late Quantization-Aware Training",
      description:
        "QAT switched on late in training, so the model learns to live inside its quantized weights before export. The technique comes from community records; the lever for staying under 16 MB.",
    },
    {
      icon: <Gauge size={20} />,
      title: "Muon Optimizer (Baseline)",
      description:
        "The Muon optimizer ships with OpenAI's baseline. I build on it rather than claim it, and keep the focus on what else fits inside the 10-minute training wall on 8xH100.",
    },
    {
      icon: <Hash size={20} />,
      title: "BigramHash Embeddings",
      description:
        "Hash-based bigram embeddings in 20,480 buckets give the model local token context without a full bigram table, which would never fit the budget.",
    },
    {
      icon: <Layers size={20} />,
      title: "3.5x MLP",
      description:
        "The feed-forward block is widened to 3.5x, spending part of the 16 MB budget on MLP capacity inside the same combined configuration.",
    },
    {
      icon: <TrendingUp size={20} />,
      title: "One Combined Configuration",
      description:
        "EMA, late QAT, the bigram hash and the wider MLP run together in one submission branch. It has no validation score yet.",
    },
    {
      icon: <Minimize2 size={20} />,
      title: "EMA Averaging",
      description:
        "An exponential moving average of the weights is kept during training to smooth out the noise of a short run.",
    },
  ],
  metrics: [
    { value: "16 MB", label: "Artifact Budget" },
    { value: "3.5x", label: "MLP Width" },
    { value: "8xH100", label: "Target Hardware" },
    { value: "< 10min", label: "Train Time Limit" },
  ],
  techStack: [
    "PyTorch",
    "MLX",
    "Quantization-Aware Training",
    "Muon Optimizer",
    "Neural Scaling Laws",
    "BigramHash",
    "FineWeb",
    "EMA",
  ],
  githubUrl: "https://github.com/aptsalt/parameter-golf",
};

export const metadata = projectMetadata(project);

export default function ParameterGolfPage() {
  return <ProjectLayout project={project} />;
}
