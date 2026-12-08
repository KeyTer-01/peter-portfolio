import Hero from "@/components/sections/Hero";
import HeroStage from "@/components/effects/HeroStage";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Stack from "@/components/sections/Stack";
import Contact from "@/components/sections/Contact";
import { site } from "@/content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  url: site.url,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  sameAs: [site.github, site.linkedin],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <HeroStage>
        <Hero />
      </HeroStage>
      {/* Reserves the hero's 100vh of scroll (the sticky hero takes no flow space) and gives the nav a target */}
      <div data-nav="home" aria-hidden className="hidden h-screen stage:block" />

      {/* The "sheet" that slides up over the shrinking hero */}
      <div className="relative z-10 bg-bg stage:rounded-t-[28px] stage:shadow-[var(--sheet-shadow)]">
        <About />
        <Projects />
        <Experience />
        <Stack />
        <Contact />
      </div>
    </>
  );
}
