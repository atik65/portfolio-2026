"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Star } from "lucide-react";
import { personalData } from "@/data/personalData";
import { TextRepel } from "@/components/ui/text-repel";
import { GithubCalendar } from "@/components/ui/github-calendar";

export default function Skills({ contributions }) {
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
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 85%" },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const groups = Object.entries(personalData.skills);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative py-24 px-6 md:py-32 bg-black overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/20 rounded-full blur-[2px]"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 mx-auto transition-all hover:border-primary/40">
            <Star className="w-3 h-3 text-primary fill-primary" />
            <span className="font-headline font-bold text-[10px] tracking-[0.2em] text-white/80">
              SKILLS & TECHNOLOGIES
            </span>
          </div>
          <h2 className="font-headline text-5xl md:text-7xl font-black tracking-tighter text-white mb-6">
            <TextRepel text="Technical" />
            <span className="text-primary italic ps-3">
              <TextRepel text="Toolkit" />
            </span>
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            What I use in production, grouped by where it shows up in my work.
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 gap-5">
          {groups.map(([group, items]) => (
            <div
              key={group}
              className="rounded-[28px] bg-white/[0.04] border border-white/10 p-6 md:p-7 backdrop-blur-sm hover:border-primary/30 transition-colors"
            >
              <h3 className="font-headline font-bold text-sm uppercase tracking-widest text-primary mb-4">
                {group}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-white/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <GithubCalendar variant="minimal" username="atik65" data={contributions} />
        </div>
      </div>
    </section>
  );
}
