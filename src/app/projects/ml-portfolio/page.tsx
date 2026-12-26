import { Brain, Cpu, Zap, Target, GitBranch, BarChart3 } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "ml-portfolio",
  name: "ML Portfolio",
  tagline: "Three ML systems built from scratch in PyTorch — because understanding comes from building, not importing.",
  accentClass: "accent-violet",
  accentColor: "#8B5CF6",
  heroImage: "/aptsalt-landing/images/ml-portfolio-hero.jpg",
  architectureDiagram: "/aptsalt-landing/images/diagrams/ml-portfolio.png",
  narrative: {
    hook: "Everyone fine-tunes. Very few build from the ground up.",
    problem:
      "The ML ecosystem is drowning in wrappers. Engineers pip-install their way to a demo, call it a project, and move on. But when something breaks in production — when the loss curve plateaus, when the reward signal is sparse, when retrieval quality degrades — you need to understand every layer of the stack.",
    approach:
      "I built three ML systems in PyTorch: a GPT transformer with DPO preference tuning, a PPO game agent, and a hybrid BM25 + FAISS retriever with feedback collection. The model, DPO and PPO are built from scratch; tokenizing and retrieval use libraries. No HuggingFace Trainer. No LangChain.",
    insight:
      "The gap between a tutorial and production is understanding why each architectural decision exists. BPE tokenization isn't just an algorithm — it's the interface between human language and tensor math. DPO isn't just an alternative to PPO — it removes the reward model bottleneck entirely. These aren't abstractions to learn; they're engineering tradeoffs to internalize.",
    failed:
      "The alignment stages have no reported results, because no checkpoints or logs from them are committed. In the language-model test a longer context did not help: 16 and 64 characters finished level. The game agent solves two small grids with few layouts, which shows that the code learns, not that the policy generalises.",
  },
  features: [
    {
      icon: <Brain size={20} />,
      title: "GPT Transformer + DPO",
      description:
        "From-scratch decoder-only transformer with pre-training, SFT, and DPO preference tuning. Cosine LR schedule, mixed precision.",
    },
    {
      icon: <Target size={20} />,
      title: "PPO Game Agent",
      description:
        "From-scratch Proximal Policy Optimization with GAE and clipped surrogate for MiniGrid, with a CNN observation encoder.",
    },
    {
      icon: <GitBranch size={20} />,
      title: "Hybrid Retrieval + Feedback",
      description:
        "Retriever combining BM25 + an exact flat FAISS index with Reciprocal Rank Fusion. Retrieval only; a feedback collection system generates DPO pairs.",
    },
    {
      icon: <Cpu size={20} />,
      title: "Custom BPE Tokenizer",
      description:
        "Byte-Pair Encoding built from scratch — merge rules, vocabulary building, special tokens. A study piece: the training runs use a library tokenizer.",
    },
    {
      icon: <Zap size={20} />,
      title: "Mixed Precision Training",
      description:
        "FP16 mixed-precision training, with careful numerical stability for transformer attention and loss computation.",
    },
    {
      icon: <BarChart3 size={20} />,
      title: "DPO Alignment",
      description:
        "Direct Preference Optimization eliminates the reward model from RLHF. Simpler, more stable, and theoretically grounded preference learning.",
    },
  ],
  metrics: [
    { value: "0.703", label: "SciFact NDCG@10 after fine-tuning MiniLM (0.645 before)" },
    { value: "0.860", label: "Recall@10 (0.783 before)" },
    { value: "200 / 200", label: "PPO evaluation episodes solved, two grids, three seeds" },
    { value: "3", label: "Complete Systems" },
  ],
  techStack: [
    "Python",
    "PyTorch",
    "CUDA",
    "BPE Tokenizer",
    "GPT Architecture",
    "DPO",
    "PPO + GAE",
    "FAISS",
    "BM25",
    "MiniGrid",
  ],
  githubUrl: "https://github.com/aptsalt/ml-portfolio",
};

export const metadata = projectMetadata(project);

export default function MLPortfolioPage() {
  return <ProjectLayout project={project} />;
}
