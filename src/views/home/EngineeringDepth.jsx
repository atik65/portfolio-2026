"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Star, Network, Database, CreditCard, Bot } from "lucide-react";
import { personalData } from "@/data/personalData";
import { TextRepel } from "@/components/ui/text-repel";

const icons = { Network, Database, CreditCard, Bot };

export default function EngineeringDepth() {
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
      id="depth"
      ref={containerRef}
      className="relative py-24 px-6 md:py-32 bg-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mx-auto">
            <Star className="w-3 h-3 text-primary fill-primary" />
            <p className="text-[10px] uppercase tracking-widest font-bold text-white/60 font-headline">
              What I'm good at
            </p>
          </div>
          <h2 className="text-4xl md:text-7xl font-headline font-black text-white tracking-tighter leading-tight">
            <TextRepel text="Engineering" />
            <span className="text-primary italic ps-3">
              <TextRepel text="Depth" />
            </span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Beyond screens: the hard parts that make a product trustworthy
            when real people and real money are involved.
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 gap-6">
          {personalData.depth.map((d) => {
            const Icon = icons[d.icon] || Network;
            return (
              <article
                key={d.title}
                className="group rounded-[32px] bg-white/[0.04] border border-white/10 p-8 md:p-10 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/30"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-headline font-black text-white mb-2 tracking-tight group-hover:text-primary transition-colors">
                  {d.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5">
                  {d.summary}
                </p>
                <ul className="space-y-2.5">
                  {d.proof.map((p) => (
                    <li
                      key={p}
                      className="flex gap-3 text-sm text-white/75 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
