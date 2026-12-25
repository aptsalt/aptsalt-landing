import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SmoothScrollProvider } from "./components/smooth-scroll-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const SITE = "https://aptsalt.github.io/aptsalt-landing";
const OG = `${SITE}/og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Deepak Singh Kandari | Senior Frontend & AI Engineer",
  description: "13+ years building enterprise applications and AI-first interfaces. Angular, React, Next.js, LLM pipelines, multi-agent systems — agentic AI products shipped end to end.",
  alternates: { canonical: "/" },
  authors: [{ name: "Deepak Singh Kandari" }],
  keywords: ["AI Engineer", "Frontend Lead", "Angular", "Next.js", "LangGraph", "Agentic AI", "RAG", "Tech Lead"],
  openGraph: {
    title: "Deepak Singh Kandari | Senior Frontend & AI Engineer",
    description: "A decade building the screens banks run on, then down to the weights and back up. 27 projects in four chapters.",
    type: "website",
    url: SITE,
    siteName: "Deepak Singh Kandari — Portfolio",
    images: [{ url: OG, width: 1200, height: 630, alt: "Deepak Singh Kandari — Senior Frontend & AI Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deepak Singh Kandari | Senior Frontend & AI Engineer",
    description: "Down to the weights and back up: 27 projects in four chapters.",
    images: [OG],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Deepak Singh Kandari",
  jobTitle: "Senior Frontend & AI Engineer",
  email: "mailto:deepchand89k@gmail.com",
  url: SITE,
  sameAs: ["https://github.com/aptsalt", "https://linkedin.com/in/deepaksinghkandari"],
  knowsAbout: ["Agentic AI", "LangGraph", "RAG", "Angular", "Next.js", "LLM Infrastructure", "Multi-agent systems"],
};

/** Without JavaScript nothing may wait for a script to become visible. */
const NO_SCRIPT_CSS =
  ".reveal,.reveal-left,.reveal-right,.reveal-scale,.reveal-card{opacity:1!important;transform:none!important;filter:none!important}.story-rail{opacity:1!important;pointer-events:auto!important}.motion-toggle{display:none!important}";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${serif.variable} antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: NO_SCRIPT_CSS }} />
        </noscript>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
