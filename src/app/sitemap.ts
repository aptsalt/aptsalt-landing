import type { MetadataRoute } from "next";
import { listCaseStudies } from "./lib/case-studies";
import { PRIVATE_REPOS } from "./lib/private-repos";
import { SITE_URL } from "./lib/project-meta";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, priority: 1 },
    { url: `${SITE_URL}/projects/`, priority: 0.8 },
    ...listCaseStudies(PRIVATE_REPOS).map((study) => ({
      url: `${SITE_URL}/projects/${study.slug}/`,
      priority: 0.6,
    })),
  ];
}
