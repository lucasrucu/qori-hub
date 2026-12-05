import type { Metadata } from "next";

import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Interests } from "@/components/Interests";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Research } from "@/components/Research";
import { SiteContact } from "@/components/SiteContact";
import { FEATURED_PROJECTS, PRODUCTS, SECTIONS } from "@/lib/profile";
import { personJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Qori first: what it makes, then the case studies, then who is behind it.
export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Person entity JSON-LD: the main signal that tells search + AI
          engines who "Lucas Ruiz" is on this domain. */}
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />
      <Nav />
      <main id="main">
        <Hero />
        <Projects id="products" items={PRODUCTS} copy={SECTIONS.products} />
        <Projects id="work" items={FEATURED_PROJECTS} copy={SECTIONS.work} showAllLink tinted />
        <About />
        <Interests />
        <Experience />
        <Research />
      </main>
      <SiteContact />
    </div>
  );
}
