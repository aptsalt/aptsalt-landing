import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

export type CaseStudy = {
  slug: string;
  name: string;
  tagline: string;
  accent: string;
  kind: "open" | "private" | "local";
  /** What the live link is, when there is one. */
  live?: string;
};

const DIR = join(process.cwd(), "src", "app", "projects");

function field(source: string, key: string): string | undefined {
  const match = source.match(new RegExp(`\\b${key}:\\s*"((?:[^"\\\\]|\\\\.)*)"`));
  return match ? match[1].replace(/\\(.)/g, "$1") : undefined;
}

/**
 * Build-time list of every case-study page, read from the page files themselves
 * so the index and the sitemap cannot drift from what is actually published.
 */
export function listCaseStudies(privateRepos: Set<string>): CaseStudy[] {
  return readdirSync(DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(DIR, entry.name, "page.tsx")))
    .map((entry) => {
      const source = readFileSync(join(DIR, entry.name, "page.tsx"), "utf8");
      const slug = entry.name;
      const kind: CaseStudy["kind"] = /\blocalTool:\s*true/.test(source)
        ? "local"
        : privateRepos.has(slug)
          ? "private"
          : "open";
      return {
        slug,
        name: field(source, "name") ?? slug,
        tagline: field(source, "tagline") ?? "",
        accent: field(source, "accentColor") ?? "#ece7df",
        kind,
        live: field(source, "liveUrl") && (field(source, "liveLabel") ?? "Live"),
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}
