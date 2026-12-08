"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowRight, Download, Mail, CalendarDays } from "lucide-react";
import { personalData } from "@/data/personalData";

export default function Hero() {
  const heroRef = useRef(null);
  const badgeRef = useRef(null);
  const headlineRef = useRef(null);
  const subheadlineRef = useRef(null);
  const buttonsRef = useRef(null);
  const bgGlowRef = useRef(null);
  const bgCirclesRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // MODULE A: Initial Entry Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.2,
        },
      )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.4",
        )
        .fromTo(
          subheadlineRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.6",
        )
        .fromTo(
          buttonsRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 0.5,
          },
          "-=0.6",
        );

      // MODULE D: Background Ambient Motion
      gsap.to(bgGlowRef.current, {
        scale: 1.1,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(bgCirclesRef.current, {
        rotation: 3,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // MODULE E: Scroll Indicator Animation
      gsap.to(scrollIndicatorRef.current, {
        height: "48px",
        opacity: 0.2,
        duration: 1.5,
        repeat: -1,
        ease: "power2.inOut",
      });

      // MODULE F: Parallax Effect (On Scroll)
      gsap.to(heroRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-32 px-6 overflow-hidden bg-black"
    >
      {/* Background Ambience */}
      <div
        ref={bgCirclesRef}
        className="absolute inset-0 concentric-circles pointer-events-none opacity-60"
      ></div>
      <div
        ref={bgGlowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/10 rounded-full blur-[160px] pointer-events-none"
      ></div>

      <section className="relative z-10 max-w-5xl w-full text-center">
        {/* Badge */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
        >
          <p className="font-label text-[18px] tracking-tight text-white/60 font-medium">
            {personalData.fullName} · {personalData.role}
          </p>
        </div>

        {/* Main Headline */}
        <h1
          ref={headlineRef}
          className="font-headline text-4xl sm:text-5xl md:text-7xl lg:text-[80px] font-black tracking-tight leading-[1.05] mb-8 text-white"
        >
          I build software that handles{" "}
          <span className="bg-gradient-to-r from-white via-primary/80 to-primary bg-clip-text text-transparent italic pr-2">
            real traffic.
          </span>
        </h1>

        {/* Sub-headline */}
        <p
          ref={subheadlineRef}
          className="font-body text-base md:text-[17px] text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed tracking-tight"
        >
          {personalData.about.short}
        </p>

        {/* Action Buttons */}
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <a
            href="#work"
            className="group px-8 py-4 bg-primary rounded-full text-on-primary uppercase text-[11px] tracking-widest flex items-center gap-2 hover:shadow-[0_0_30px_rgba(29,185,84,0.4)] transition-all duration-300 active:scale-95 font-bold cursor-pointer"
          >
            View Case Studies
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href={personalData.resume}
            download="Atikul-Islam-Atik-Resume.pdf"
            className="px-8 py-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-full text-white uppercase text-[11px] tracking-widest hover:bg-white/10 transition-all duration-300 active:scale-95 flex items-center gap-2 font-bold cursor-pointer"
          >
            <Download className="w-[18px] h-[18px]" />
            Download Resume
          </a>
          {personalData.calendar && (
            <a
              href={personalData.calendar}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-full text-white uppercase text-[11px] tracking-widest hover:bg-white/10 transition-all duration-300 active:scale-95 flex items-center gap-2 font-bold cursor-pointer"
            >
              <CalendarDays className="w-[18px] h-[18px]" />
              Book a Call
            </a>
          )}
          <a
            href={`mailto:${personalData.email}`}
            className="px-8 py-4 rounded-full text-white/70 uppercase text-[11px] tracking-widest hover:text-primary transition-all duration-300 flex items-center gap-2 font-bold cursor-pointer"
          >
            <Mail className="w-[18px] h-[18px]" />
            Email Me
          </a>
        </div>

        {/* Proof strip */}
        <dl className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {personalData.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-5 backdrop-blur-sm"
            >
              <dt className="font-headline font-black text-2xl md:text-3xl text-primary">
                {m.value}
              </dt>
              <dd className="mt-1 text-[11px] md:text-xs text-white/55 leading-snug">
                {m.label}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40">
        <div
          ref={scrollIndicatorRef}
          className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"
        ></div>
      </div>
    </main>
  );
}
