import SectionLabel from "@/components/layout/SectionLabel";
import { site } from "@/content/site";

export default function About() {
  return (
    <section id="about" className="pad-x py-24">
      <SectionLabel n="02">About</SectionLabel>

      <h2 className="t-h2 mt-12">
        Obsessed with the <em className="text-secondary">last 10%</em>
        <span className="text-accent">.</span>
      </h2>

      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8 lg:gap-16">
        <p className="t-title font-sans! text-fg md:col-span-7">{site.about.lead}</p>
        <div className="space-y-5 md:col-span-5 md:pt-3">
          {site.about.body.map((p) => (
            <p key={p} className="t-body text-muted">
              {p}
            </p>
          ))}
          <p className="eyebrow border-t border-line pt-5 text-subtle">
            {site.education.degree} · {site.education.school} · {site.education.period}
          </p>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 border-t border-line md:mt-20 md:grid-cols-4">
        {site.stats.map((s, i) => (
          <div key={s.label} className={`border-line py-7 pr-4 md:py-8 lg:pr-8 ${i > 0 ? "md:border-l md:pl-5 lg:pl-8" : ""} ${i % 2 === 1 ? "max-md:border-l max-md:pl-5" : ""}`}>
            <dd className="t-stat text-fg">{s.value}</dd>
            <dt className="t-small mt-4 max-w-[22ch] text-muted">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
