import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import SectionLabel from "@/components/layout/SectionLabel";
import SilkLayer from "@/components/effects/SilkLayer";
import { site } from "@/content/site";

const links = [
  { label: "GitHub", href: site.github, Icon: Github },
  { label: "LinkedIn", href: site.linkedin, Icon: Linkedin },
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden pad-x py-24">
      <SilkLayer />

      <div className="relative z-10">
        <SectionLabel n="06">Contact</SectionLabel>

        <h2 className="t-h1 mt-12">
          Let&rsquo;s work
          <br />
          <em className="text-secondary">together</em>
          <span className="text-accent">.</span>
        </h2>

        <p className="t-lead mt-8 max-w-[44ch] text-muted">
          Open to frontend and mobile engineering roles. Remote-friendly, based in Lagos.
        </p>

        <a
          href={`mailto:${site.email}`}
          className="u-link t-title font-sans! mt-8 inline-block break-all pb-2 text-main"
        >
          {site.email}
        </a>

        <dl className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-3 md:mt-16">
          <div>
            <dt className="eyebrow text-subtle">Phone</dt>
            <dd className="mt-2">
              <a href={site.phoneHref} className="t-body text-fg transition-colors hover:text-main">{site.phone}</a>
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-subtle">Location</dt>
            <dd className="t-body mt-2 text-fg">{site.location}</dd>
          </div>
          <div>
            <dt className="eyebrow text-subtle">Elsewhere</dt>
            <dd className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
              {links.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="t-body flex items-center gap-2 text-fg transition-colors hover:text-main">
                  <Icon size={16} aria-hidden /> {label} <ArrowUpRight size={13} aria-hidden className="text-subtle" />
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
