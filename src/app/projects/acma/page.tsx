import {
  Layers,
  Scale,
  Gauge,
  Scissors,
  Boxes,
  Cpu,
} from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "acma",
  name: "ACMA",
  tagline:
    "Adaptive Context Memory Allocator — a research prototype for jointly allocating prompt compression, KV-cache quantization, and token eviction under a single GPU memory budget.",
  accentClass: "accent-violet",
  accentColor: "#a78bfa",
  narrative: {
    hook: "Long-context inference isn't a memory problem. It's an allocation problem.",
    problem:
      "Every long-context LLM eventually slams into the same wall: the KV cache won't fit. The field responded with three separate escape hatches — compress the prompt (LLMLingua), quantize the cache (KIVI), or evict tokens (H2O) — each invented in isolation, each tuned against its own baseline. In practice you're forced to pick one lever, apply it uniformly, and eat the accuracy cost. Nobody was asking the obvious question: under a fixed memory budget, which lever should you pull for which token?",
    approach:
      "ACMA reframes the whole thing as one allocation. Each token gets a value score from its attention entropy, then a single greedy search decides its fate: compress it with LLMLingua-2, assign it a KV precision tier, or evict it entirely — all against one GPU memory budget. Precision tiers and eviction run under one budget today; the compression ratio is still set separately. INT8, INT4 and INT2 are all stored at their real width. Designed around Llama-3.1-8B-Instruct.",
    insight:
      "The three levers aren't competitors — they're a single design space. My hypothesis is that a token that's cheap to compress shouldn't also be paying for FP16 cache, and a token worth keeping at full precision shouldn't be a candidate for eviction. Once you score tokens by attention entropy and let one allocator trade compression against precision against eviction, the budget can become a dial instead of a cliff.",
    failed:
      "No quality result exists yet. Nothing has been run with the target Llama 3.1 8B model or on a GPU; the behaviour is covered by CPU tests on a tiny random model. What I can back is storage size only: for an 8,192-token prompt the mixed-precision cache stores 45.9% of the FP16 size. Peak memory during attention is not reduced, and the compression ratio is still set manually instead of chosen jointly.",
  },
  features: [
    {
      icon: <Boxes size={20} />,
      title: "Joint Allocation",
      description:
        "Casts long-context inference as a single constrained allocation: every token competes for the same GPU memory budget across compression, precision, and eviction, solved with a greedy search.",
    },
    {
      icon: <Gauge size={20} />,
      title: "Attention-Entropy Scoring",
      description:
        "Each token earns a value from its attention entropy, identifying which context actually carries signal so the allocator knows what to protect and what to sacrifice.",
    },
    {
      icon: <Scale size={20} />,
      title: "Per-Token Precision Tiers",
      description:
        "Mixed-precision KV cache assigned per token rather than uniformly. INT4 and INT2 are bit-packed, so the stored size really shrinks.",
    },
    {
      icon: <Layers size={20} />,
      title: "LLMLingua-2 Compression",
      description:
        "Prompt compression is one lever in the joint allocation, not a separate preprocessing step. The integration is in place, tested so far with a mock.",
    },
    {
      icon: <Scissors size={20} />,
      title: "Budget-Aware Eviction",
      description:
        "Low-value tokens are dropped only when keeping them costs more than they're worth under the budget — eviction becomes a decision, not a fixed cache-size cutoff.",
    },
    {
      icon: <Cpu size={20} />,
      title: "Research Prototype",
      description:
        "Designed for Llama-3.1-8B-Instruct. The benchmark runner calls the allocator, but it has not been run on that model, so there are no retrieval results to report.",
    },
  ],
  metrics: [
    { value: "45.9%", label: "Stored cache, mixed tiers vs FP16 (8,192 tokens)" },
    { value: "51.2%", label: "Stored cache, INT8 vs FP16" },
    { value: "26.2%", label: "Stored cache, INT4 vs FP16" },
    { value: "None yet", label: "Quality results on the target model" },
  ],
  techStack: [
    "Python",
    "PyTorch",
    "Llama-3.1-8B-Instruct",
    "LLMLingua-2",
    "Mixed-Precision KV Cache",
    "Attention Entropy",
    "Greedy Search",
  ],
  githubUrl: "https://github.com/aptsalt/acma",
};

export const metadata = projectMetadata(project);

export default function AcmaPage() {
  return <ProjectLayout project={project} />;
}
