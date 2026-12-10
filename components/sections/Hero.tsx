import Image from "next/image";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import portrait from "@/assets/images/portrait.jpg";
import cutout from "@/assets/images/portrait-cutout.png";
import Typewriter from "@/components/ui/Typewriter";
import { site } from "@/content/site";

const social = [
  { label: "GitHub", href: site.github, Icon: Github, external: true },
  { label: "LinkedIn", href: site.linkedin, Icon: Linkedin, external: true },
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail, external: false },
];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** A line that rises out of its own mask. Slight vertical padding keeps ascenders/descenders unclipped. */
function Line({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="-my-[0.08em] block overflow-hidden py-[0.08em]">
      <span className={`rv rv-free rv-rise block ${className}`} style={d(delay)}>
        {children}
      </span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pad-x pb-16 pt-[84px] md:py-16">
      <div className="hero-content relative z-10 grid w-full items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="rv rv-fade eyebrow mb-6 flex items-center gap-3 text-fg" style={d(100)}>
            <span aria-hidden className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for opportunities
          </p>

          <h1 className="t-display">
            <span className="sr-only">{site.name}</span>
            <span aria-hidden>
              <Line delay={200}>{site.first}</Line>
              <Line delay={330} className="text-secondary">
                {site.last}
                <span className="text-accent">.</span>
              </Line>
            </span>
          </h1>

          <p className="rv rv-fade eyebrow mb-6 mt-6 text-main" style={d(520)}>
            <Typewriter words={site.roles} />
          </p>

          <p className="rv rv-fade t-lead mb-10 max-w-[500px] text-muted" style={d(620)}>
            {site.lede}
          </p>

          <div className="rv rv-fade flex flex-wrap items-center gap-3" style={d(720)}>
            <a
              href={site.resume}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 rounded-full bg-main px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-on-main transition-transform hover:-translate-y-0.5"
            >
              Resume <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <div className="flex items-center">
              {social.map(({ label, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="grid h-10 w-10 place-items-center text-muted transition-colors hover:text-main"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Layout is picked by <html data-hero="box|arch|circle|split">, see "Hero image layouts" in globals.css. */}
        <div className="hero-portrait flex justify-center md:justify-start">
          <div className="portrait-box relative w-[220px] shrink-0 sm:w-[240px] md:w-[260px]">
            {/* Expanding reveal. The <img> always paints at full size (stable LCP); a cover layer opens from the centre on top of it. */}
            <div className="relative overflow-hidden">
              <div className="rv rv-free rv-zoom" style={d(0)}>
                <Image
                  src={portrait}
                  alt={`Portrait of ${site.name}`}
                  placeholder="blur"
                  sizes="(max-width: 768px) 240px, 260px"
                  className="block h-[260px] w-full object-cover object-top contrast-110 grayscale-[30%] md:h-[300px]"
                />
              </div>
              <div aria-hidden className="rv rv-free rv-cover pointer-events-none absolute inset-0 z-[1] bg-bg" style={d(0)} />
            </div>
            <div aria-hidden className="rv rv-fade pointer-events-none absolute -bottom-2 -right-2 h-full w-full border border-accent opacity-50" style={d(1000)} />
          </div>

          {/* The default layout, so this is the LCP image: load it eagerly and animate position only (never from opacity 0). */}
          <div className="portrait-cut rv rv-free rv-rise" style={d(100)}>
            <span aria-hidden className="portrait-shape" />
            <Image src={cutout} alt={`Portrait of ${site.name}`} loading="eager" fetchPriority="high" sizes="(max-width: 768px) 300px, 50vw" className="relative block h-auto w-full" />
          </div>
        </div>
      </div>

      <div className="rv rv-fade absolute bottom-8 left-6 hidden items-center gap-2 md:left-10 md:flex" style={d(1200)}>
        <span className="eyebrow text-subtle">Scroll</span>
        <span className="h-px w-10 bg-line-2" />
        <ArrowDown size={12} className="animate-bounce text-subtle" />
      </div>
    </section>
  );
}
