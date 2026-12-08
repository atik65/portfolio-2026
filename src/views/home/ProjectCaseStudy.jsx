import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectVisual from "@/components/portfolio/ProjectVisual";
import FlowDiagram from "@/components/portfolio/FlowDiagram";

function SectionTitle({ eyebrow, children }) {
  return (
    <div className="mb-8">
      <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-2">
        {eyebrow}
      </p>
      <h2 className="font-headline font-black text-3xl md:text-4xl text-white tracking-tight">
        {children}
      </h2>
    </div>
  );
}

export default function ProjectCaseStudy({ project }) {
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="bg-black text-white pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-primary transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" /> All work
        </Link>

        {/* Header */}
        <header className="mb-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-primary font-bold mb-3">
            {project.kind}
          </p>
          <h1 className="font-headline font-black text-4xl md:text-7xl tracking-tighter leading-[1.05] mb-6">
            {project.title}
          </h1>
          <p className="text-white/60 text-lg md:text-xl max-w-3xl leading-relaxed">
            {project.tagline}
          </p>

          <dl className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            {[
              ["Period", project.period],
              ["Company", project.employer],
              ["My role", project.role],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[10px] uppercase tracking-widest text-white/35 mb-1">{k}</dt>
                <dd className="text-white/85">{v}</dd>
              </div>
            ))}
            <div>
              <dt className="text-[10px] uppercase tracking-widest text-white/35 mb-1">Links</dt>
              <dd className="flex flex-col gap-1">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary font-semibold hover:underline"
                  >
                    Live site <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : null}
                {project.privateRepo && (
                  <span className="inline-flex items-center gap-1 text-white/50">
                    <Lock className="w-3.5 h-3.5" /> Private repo. Walkthrough on request.
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </header>

        {/* Hero visual */}
        {project.video ? (
          <div className="rounded-[28px] overflow-hidden border border-white/10 bg-white/5 mb-4">
            <video
              src={project.video}
              poster={project.videoPoster}
              className="w-full aspect-video object-cover"
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              aria-label={`${project.title} demo`}
            />
          </div>
        ) : (
          <div className="relative aspect-[16/9] rounded-[28px] overflow-hidden border border-white/10 bg-white/5 mb-4">
            <ProjectVisual project={project} priority sizes="(min-width: 1152px) 1100px, 100vw" />
          </div>
        )}
        {project.videoCaption && (
          <p className="text-xs text-white/40 mb-12">{project.videoCaption}</p>
        )}
        {!project.videoCaption && <div className="mb-12" />}

        {/* Metrics */}
        <section aria-label="Key numbers" className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="font-headline font-black text-3xl text-primary">{m.value}</p>
              <p className="text-white/55 text-xs mt-1 leading-snug">{m.label}</p>
            </div>
          ))}
        </section>

        {project.analytics && (
          <figure className="mb-20 flex flex-col sm:flex-row items-center gap-8 rounded-[28px] border border-white/10 bg-white/[0.03] p-6 md:p-8">
            <Image
              src={project.analytics.src}
              alt={project.analytics.alt}
              width={443}
              height={516}
              sizes="320px"
              className="w-full max-w-[320px] rounded-2xl border border-white/10"
            />
            <figcaption>
              <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-2">
                Traffic proof
              </p>
              <p className="text-white/70 leading-relaxed max-w-md">
                {project.analytics.caption}
              </p>
            </figcaption>
          </figure>
        )}

        {/* Context + ownership */}
        <section className="grid md:grid-cols-2 gap-10 mb-20">
          <div>
            <SectionTitle eyebrow="The problem">Context</SectionTitle>
            <p className="text-white/65 leading-relaxed">{project.context}</p>
          </div>
          <div>
            <SectionTitle eyebrow="Ownership">What I did</SectionTitle>
            <p className="text-white/65 leading-relaxed">{project.ownership}</p>
          </div>
        </section>

        {/* Decisions */}
        <section className="mb-20">
          <SectionTitle eyebrow="Engineering">Key decisions</SectionTitle>
          <div className="grid gap-5">
            {project.decisions.map((d, i) => (
              <div key={d.title} className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 md:p-8">
                <h3 className="font-headline font-bold text-xl text-white mb-5">
                  <span className="text-primary mr-3">{String(i + 1).padStart(2, "0")}</span>
                  {d.title}
                </h3>
                <dl className="grid md:grid-cols-3 gap-6 text-sm leading-relaxed">
                  {[
                    ["Problem", d.problem],
                    ["Decision", d.decision],
                    ["Result", d.result],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[10px] uppercase tracking-widest text-primary/80 font-bold mb-1">{k}</dt>
                      <dd className="text-white/65">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        {project.diagram && (
          <section className="mb-20">
            <FlowDiagram diagram={project.diagram} />
          </section>
        )}

        {/* Gallery */}
        {project.gallery.length > 0 && (
          <section className="mb-20">
            <SectionTitle eyebrow="Screens">Gallery</SectionTitle>
            <div className="grid md:grid-cols-2 gap-5">
              {project.gallery.map((g) => (
                <figure key={g.src} className="rounded-[24px] overflow-hidden border border-white/10 bg-white/5">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={g.src}
                      alt={g.caption}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="px-5 py-3 text-xs text-white/50">{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
        {project.note && project.gallery.length === 0 && (
          <p className="mb-20 text-sm text-white/40 italic">{project.note}</p>
        )}

        {/* Stack */}
        <section className="mb-20">
          <SectionTitle eyebrow="Tooling">Stack</SectionTitle>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <li key={t} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/80">
                {t}
              </li>
            ))}
          </ul>
        </section>

        {/* Next */}
        <Link
          href={`/projects/${next.slug}`}
          className="group flex items-center justify-between rounded-[28px] border border-white/10 bg-white/[0.04] p-6 md:p-8 hover:border-primary/40 transition-colors"
        >
          <div>
            <p className="text-[10px] uppercase tracking-widest text-white/35 mb-1">Next case study</p>
            <p className="font-headline font-black text-2xl md:text-3xl group-hover:text-primary transition-colors">
              {next.title}
            </p>
          </div>
          <ArrowRight className="w-6 h-6 text-primary group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  );
}
