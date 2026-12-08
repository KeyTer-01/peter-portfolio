import SectionLabel from "@/components/layout/SectionLabel";
import { stack } from "@/content/stack";

/** Tailwind needs full class names, so the category colour classes are listed explicitly. */
const catBar = { 1: "bg-cat-1", 2: "bg-cat-2", 3: "bg-cat-3", 4: "bg-cat-4", 5: "bg-cat-5", 6: "bg-cat-6" } as const;
const catText = { 1: "text-cat-1", 2: "text-cat-2", 3: "text-cat-3", 4: "text-cat-4", 5: "text-cat-5", 6: "text-cat-6" } as const;

export default function Stack() {
  return (
    <section id="stack" className="pad-x py-24">
      <SectionLabel n="05">Stack</SectionLabel>
      <div className="mb-12 mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 className="t-h2">
          Tools of the <em className="text-secondary">trade</em>
          <span className="text-accent">.</span>
        </h2>
        <p className="t-body max-w-[34ch] text-muted">
          What I reach for to ship fast, accessible, well-tested interfaces on web and mobile.
        </p>
      </div>

      <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((g, i) => (
          <li key={g.title} className="group/card relative bg-bg p-6 transition-colors hover:bg-surface md:p-7">
            <span aria-hidden className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.18] transition-transform duration-700 ease-out-expo group-hover/card:scale-x-100 ${catBar[g.cat]}`} />
            <p className={`eyebrow ${catText[g.cat]}`}>{String(i + 1).padStart(2, "0")}</p>
            <h3 className="t-title mb-5 mt-4">{g.title}</h3>
            <ul className="flex flex-wrap gap-x-1 gap-y-2">
              {g.items.map((item) => (
                <li key={item} className="t-body text-muted after:ml-1 after:text-line-2 after:content-['/'] last:after:content-none">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
