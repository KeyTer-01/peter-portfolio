import { ArrowUpRight } from "lucide-react";
import SectionLabel from "@/components/layout/SectionLabel";
import ImageAccordion from "@/components/projects/ImageAccordion";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function Projects() {
  return (
    <section id="projects" className="pad-x py-24">
      <SectionLabel n="03">Projects</SectionLabel>
      <div className="mb-12 mt-12 flex flex-wrap items-end justify-between gap-6">
        <h2 className="t-h2">
          Selected <em className="text-secondary">work</em>
          <span className="text-accent">.</span>
        </h2>
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer"
          className="eyebrow u-link flex items-center gap-1 pb-1 text-muted transition-colors hover:text-main"
        >
          More on GitHub <ArrowUpRight size={13} />
        </a>
      </div>
      <ImageAccordion projects={projects} />
    </section>
  );
}
