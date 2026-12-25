import { Grid3x3, Ruler, Eclipse, Wrench, BookOpen, FlaskConical } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "token-sparsity",
  name: "Token Sparsity",
  tagline: "A measurement project: when one person is swapped into a video, how much of the frame really has to be redrawn, and what would it cost to redraw only that?",
  accentClass: "accent-indigo",
  accentColor: "#6366F1",
  narrative: {
    hook: "The model redraws every token of every frame, though most of the picture does not change.",
    problem:
      "A five-second character swap costs minutes of GPU time because the video model recomputes the whole frame. The obvious saving is to recompute only the tokens under the person. Whether that works depends on a number nobody had given me: how many tokens the edit truly touches once shadows, reflections and contact are counted.",
    approach:
      "Measure before building. On 58 DAVIS clips with a perfect person mask, I counted the share of tokens a mask needs at different safety margins. On 171 paired clips from a public object-removal set, where the same scene exists with and without an object, I measured how much of the true changed area lies outside the mask. The measurement code has tests, every figure is rebuilt from a results file, and 26 of the references were checked on their source pages.",
    insight:
      "A margin is an expensive way to be safe. A perfect person mask covers a median 13% of tokens; add a two-token margin and it is 33%; at eight tokens, 83%. Covering 95% of the true footprint by margin alone needs a median 68% of tokens, against 19% for the exact footprint.",
    failed:
      "I found my own early numbers assumed a token was 16 pixels wide when the model code says 32; I re-ran everything and the results got worse. No speed-up has been achieved yet: the token-dropping hook passes a toy test on the CPU and has not been run on the real model. The work is unpublished.",
  },
  features: [
    {
      icon: <Grid3x3 size={20} />,
      title: "Mask cost by margin",
      description:
        "The token share a person mask needs at margins of 0, 2 and 8 tokens, on 58 clips, split by camera motion.",
    },
    {
      icon: <Ruler size={20} />,
      title: "Effects outside the mask",
      description:
        "Shadows, reflections and light fall outside any person mask. Measured on 171 pairs with and without the object.",
    },
    {
      icon: <Eclipse size={20} />,
      title: "Exact footprint against margin",
      description:
        "The token cost of covering 95% of what truly changes: by growing the mask, or by knowing the footprint.",
    },
    {
      icon: <Wrench size={20} />,
      title: "A token-dropping hook",
      description:
        "Written for the real model class and passing a toy CPU test. Not yet run on the real model.",
    },
    {
      icon: <BookOpen size={20} />,
      title: "A checked bibliography",
      description:
        "The README records 26 entries confirmed on their source pages, after a scoop check moved the question. The file has since grown to 45.",
    },
    {
      icon: <FlaskConical size={20} />,
      title: "Figures from results files",
      description:
        "One script rebuilds every figure from the stored results, so a correction propagates.",
    },
  ],
  metrics: [
    { value: "13% to 33%", label: "Token share, mask plus 2-token margin" },
    { value: "68% vs 19%", label: "Tokens to cover 95%: margin vs exact" },
    { value: "58 + 171", label: "Clips measured" },
    { value: "None yet", label: "Speed-up achieved" },
  ],
  techStack: ["Python", "PyTorch", "pytest", "DAVIS 2017", "BeyondMasks", "ComfyUI nodes", "LaTeX"],
  localTool: true,
};

export const metadata = projectMetadata(project);

export default function TokenSparsityPage() {
  return <ProjectLayout project={project} />;
}
