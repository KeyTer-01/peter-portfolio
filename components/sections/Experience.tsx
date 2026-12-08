import SectionLabel from "@/components/layout/SectionLabel";
import Tag from "@/components/ui/Tag";
import { experience } from "@/content/experience";
import { cn } from "@/lib/cn";

export default function Experience() {
  return (
    <section id="experience" className="pad-x py-24">
      <SectionLabel n="04">Experience</SectionLabel>
      <h2 className="t-h2 mb-12 mt-12 md:mb-16">
        Where I&rsquo;ve <em className="text-secondary">shipped</em>
        <span className="text-accent">.</span>
      </h2>

      <ol className="border-t border-line">
        {experience.map((exp, i) => {
          const now = i === 0;
          return (
            <li key={exp.company} className="group/row grid gap-6 border-b border-line py-8 md:grid-cols-12 md:gap-10 md:py-10">
              <div className="md:col-span-3">
                <p className="eyebrow text-muted">{exp.period}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "eyebrow rounded-full border px-2.5 py-1 text-[10px]",
                      now ? "border-main bg-main text-on-main" : "border-line-2 text-muted",
                    )}
                  >
                    {now ? "Now" : exp.type}
                  </span>
                  {now && <span className="eyebrow text-[10px] text-subtle">{exp.type}</span>}
                </div>
                <p className="t-small mt-3 text-subtle">{exp.location}</p>
              </div>

              <div className="md:col-span-9">
                <h3 className="t-title transition-colors group-hover/row:text-main">{exp.company}</h3>
                <p className="eyebrow mt-3 text-secondary">{exp.title}</p>
                <p className="t-body mt-6 max-w-[62ch] text-fg">{exp.summary}</p>
                <ul className="mt-6 max-w-[68ch] space-y-3">
                  {exp.highlights.map((h) => (
                    <li key={h} className="t-body flex gap-4 text-muted">
                      <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {exp.technologies.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
