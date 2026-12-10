import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Tag from "@/components/ui/Tag";
import SilkLayer from "@/components/effects/SilkLayer";
import { getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <article className="pad-x pb-24 pt-24 md:pt-16">
      <Link href="/#projects" className="eyebrow mb-12 inline-flex items-center gap-2 text-muted transition-colors hover:text-main">
        <ArrowLeft size={13} /> All projects
      </Link>
      <header className="relative mb-12 overflow-hidden py-10 md:py-16">
        <SilkLayer />
        <div className="relative z-10">
          <p className="eyebrow mb-6 text-secondary">{project.kind}</p>
          <h1 className="t-display">
            {project.title}
            <span className="text-accent">.</span>
          </h1>
          <p className="t-lead mt-6 max-w-[44ch] text-muted">{project.headline}</p>
        </div>
      </header>

      <div className="relative mb-16 aspect-[4/3] w-full max-w-6xl overflow-hidden rounded-[4px] border border-line md:aspect-[16/9]">
        <Image src={project.image} alt={`${project.title} preview`} fill priority placeholder="blur" sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" />
      </div>

      <div className="grid max-w-6xl gap-14 md:grid-cols-[1fr_320px] md:gap-20">
        <div>
          <p className="t-title font-sans! text-fg">{project.summary}</p>
          <ul className="mt-10 space-y-4">
            {project.highlights.map((h) => (
              <li key={h} className="t-body flex gap-4 text-muted">
                <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-main" />
                {h}
              </li>
            ))}
          </ul>
        </div>
        <dl className="space-y-8 md:border-l md:border-line md:pl-10">
          <div>
            <dt className="eyebrow mb-3 text-subtle">Stack</dt>
            <dd className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </dd>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-main px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-on-main transition-transform hover:-translate-y-0.5"
            >
              Live site <ArrowUpRight size={13} aria-hidden />
            </a>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-line-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg transition-colors hover:border-main hover:text-main"
              >
                <Github size={13} aria-hidden /> Source
              </a>
            )}
          </div>
        </dl>
      </div>
    </article>
  );
}
