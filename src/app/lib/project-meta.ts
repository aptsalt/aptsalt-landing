import type { Metadata } from "next";

const ORIGIN = "https://aptsalt.github.io";
const BASE = "/aptsalt-landing";
export const SITE_URL = `${ORIGIN}${BASE}`;
const AUTHOR = "Deepak Singh Kandari";

function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/** Title, description, canonical and share image for one case-study page. */
export function projectMetadata(project: {
  slug: string;
  name: string;
  tagline: string;
}): Metadata {
  const title = `${project.name} | Case study | ${AUTHOR}`;
  const description = clip(project.tagline, 200);
  const path = `/projects/${project.slug}/`;
  const image = `${SITE_URL}/og/${project.slug}.jpg`;
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${SITE_URL}${path}`,
      siteName: `${AUTHOR} — Portfolio`,
      images: [{ url: image, width: 1200, height: 630, alt: `${project.name} case study` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
