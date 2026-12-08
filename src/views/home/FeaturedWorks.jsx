"use client";

import Link from "next/link";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, moreProjects } from "@/data/projects";
import { TextRepel } from "@/components/ui/text-repel";
import ProjectVisual from "@/components/portfolio/ProjectVisual";

export default function FeaturedWorks() {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: headerRef.current, start: "top 85%" },
        },
      );
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 85%" },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative py-24 px-6 md:py-32 overflow-hidden bg-black"
    >
      <div className="absolute inset-0 pointer-events-none -z-10 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-primary/20"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/15"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mx-auto transition-all hover:border-primary/40">
            <Star className="w-3 h-3 text-primary fill-primary" />
            <p className="text-[10px] uppercase tracking-widest font-bold text-white/60 font-headline">
              Case Studies
            </p>
          </div>
          <h2 className="text-4xl md:text-7xl font-headline font-black text-white tracking-tighter leading-tight">
            <TextRepel text="Selected" />
            <span className="text-primary italic ps-3">
              <TextRepel text="Work" />
            </span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Live products with real users. Each case study covers the problem,
            my role, the engineering decisions and the outcome.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {projects.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group relative flex flex-col bg-white/5 border border-white/10 rounded-[32px] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-[0_20px_50px_rgba(29,185,84,0.1)] backdrop-blur-sm"
            >
              <div className="aspect-[16/10] relative overflow-hidden bg-white/5 mx-5 mt-5 rounded-[22px]">
                <ProjectVisual
                  project={project}
                  priority={idx < 2}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-7 md:p-8 flex flex-col flex-grow relative z-10">
                <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-2">
                  {project.kind}
                </p>
                <h3 className="text-2xl font-headline font-black text-white mb-3 tracking-tight group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/55 mb-6 leading-relaxed text-sm">
                  {project.tagline}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.metrics.slice(0, 3).map((m) => (
                    <span
                      key={m.label}
                      className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold"
                    >
                      {m.value} <span className="font-normal text-primary/70">{m.label}</span>
                    </span>
                  ))}
                </div>
                <span className="mt-auto inline-flex items-center gap-2 text-primary font-bold text-sm">
                  Read case study
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 md:p-10">
          <h3 className="font-headline font-black text-2xl text-white mb-6 tracking-tight">
            More work
          </h3>
          <ul className="grid md:grid-cols-2 gap-x-10 gap-y-6">
            {moreProjects.map((p) => (
              <li key={p.title} className="flex gap-3">
                <ArrowUpRight className="w-4 h-4 text-primary mt-1 shrink-0" />
                <div>
                  <p className="text-white font-semibold">{p.title}</p>
                  <p className="text-[11px] uppercase tracking-wider text-white/35 mb-1">
                    {p.meta}
                  </p>
                  <p className="text-white/55 text-sm leading-relaxed">{p.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
