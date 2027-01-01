import { Brain, ListTree, Plug, Terminal, Users, Building2 } from "lucide-react";
import { ProjectLayout } from "../../components/project-layout";
import type { ProjectData } from "../../components/project-layout";
import { projectMetadata } from "../../lib/project-meta";

const project: ProjectData = {
  slug: "discuria",
  name: "Discuria",
  tagline:
    "A live product where you work an open problem in writing and get scored on how you reasoned, not only on the answer.",
  accentClass: "accent-cyan",
  accentColor: "#19b5b0",
  narrative: {
    hook: "When a model can produce the answer, the path you took to it is what is left to judge.",
    problem:
      "A good answer can now be pasted in seconds, so the answer alone says little about the person. The dead ends, the checks and the change of mind are where judgment shows, and a resume or a test score keeps none of it.",
    approach:
      "Each problem is open-ended, with constraints and no answer key. You add your reasoning one step at a time, branch, reject your own ideas and record a decision. A model judge reads the whole trail and scores it on six dimensions. Next.js on the front, Supabase for accounts and data.",
    insight:
      "The same work had to be reachable from the tools people already think in. Discuria ships an MCP connector with OAuth 2.1 and PKCE, so an assistant can list problems and send a trail for scoring without a second account flow.",
    failed:
      "Pages showed old data after a write, in production only. The framework was reusing an identical read within one server render, and the development server hid it. End-to-end tests against a production build found it. It is still a beta, and I have not measured how well the judge agrees with human graders.",
  },
  features: [
    { icon: <ListTree size={20} />, title: "Thinking trace", description: "Every step is kept in order: iterations, new approaches, rejections and decisions. The trail is what gets scored." },
    { icon: <Brain size={20} />, title: "Six-dimension judge", description: "Analytical rigor, creative range, metacognitive depth, intellectual humility, synthesis and persistence." },
    { icon: <Users size={20} />, title: "Public record", description: "Profiles, a leaderboard, discussion, share cards and replays of how a solution was reached." },
    { icon: <Building2 size={20} />, title: "For companies", description: "A company can post its own problem and review how candidates worked through it." },
    { icon: <Plug size={20} />, title: "MCP connector", description: "List problems and score thinking from an MCP client, signed in with OAuth or a personal token." },
    { icon: <Terminal size={20} />, title: "CLI and terminal bridge", description: "Share a coding session for scoring, or capture local terminal work." },
  ],
  metrics: [
    { value: "6", label: "Dimensions scored" },
    { value: "Live", label: "On discuria.space" },
  ],
  techStack: ["Next.js", "React", "Supabase", "PostgreSQL", "MCP", "OAuth 2.1", "Tailwind CSS", "Playwright", "Vercel"],
  liveUrl: "https://discuria.space",
  recording: {
    bar: "discuria.space",
    label: "Discuria in use: the home page, then a problem opened and three steps of reasoning added",
    note: "Recorded on the live site without an account. The steps typed are a sample. Scoring needs a sign-in and is not shown.",
  },
};

export const metadata = projectMetadata(project);

export default function DiscuriaPage() {
  return <ProjectLayout project={project} />;
}
