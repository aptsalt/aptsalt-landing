"use client";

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
      "ACMA reframes the whole thing as one allocation. Each token gets a value score from its attention entropy, then a single greedy search decides its fate: compress it with LLMLingua-2, assign it a KV precision tier, or evict it entirely — all against one GPU memory budget. FP16 and INT8 tiers are real; INT4 and INT2 are still stored in int8, so they save nothing over INT8 today. Designed around Llama-3.1-8B-Instruct.",
    insight:
      "The three levers aren't competitors — they're a single design space. My hypothesis is that a token that's cheap to compress shouldn't also be paying for FP16 cache, and a token worth keeping at full precision shouldn't be a candidate for eviction. Once you score tokens by attention entropy and let one allocator trade compression against precision against eviction, the budget can become a dial instead of a cliff.",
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
        "Mixed-precision KV cache assigned per token rather than uniformly. FP16 / INT8 are real; INT4 / INT2 are held in int8 for now.",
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
        "Designed for Llama-3.1-8B-Instruct. The benchmark runner does not call the allocator yet, so there are no retrieval results to report.",
    },
  ],
  metrics: [
    { value: "3", label: "Joint Levers" },
    { value: "FP16/INT8", label: "Real Precision Tiers" },
    { value: "1", label: "Unified Budget" },
    { value: "Prototype", label: "Research Stage" },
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

export default function AcmaPage() {
  return <ProjectLayout project={project} />;
}
