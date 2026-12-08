"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  ArrowRight,
  Sparkles,
  Code,
  Globe,
  Zap,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { personalData } from "@/data/personalData";
import { TextRepel } from "@/components/ui/text-repel";

export default function About() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const imageWrapperRef = useRef(null);
  const floatingCardRef = useRef(null);
  const contentRef = useRef(null);
  const statsRef = useRef(null);
  const bgDecorRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Minimal Entry Animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      });

      // 1. Image Reveal (Restored as requested)
      tl.fromTo(
        imageWrapperRef.current,
        {
          clipPath: "inset(0 100% 0 0)",
          scale: 0.9,
        },
        {
          clipPath: "inset(0 0% 0 0)",
          scale: 1,
          duration: 1.2,
          ease: "expo.out",
        },
      );

      // 1.5 Stats Container Fade-up
      tl.fromTo(
        statsRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.8",
      );

      // 2. XP Card Pop (Subtle)
      tl.fromTo(
        floatingCardRef.current,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.4)",
        },
        "-=0.4",
      );

      // 3. Content Reveal
      tl.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.6",
      );

      // Counter animation
      const valElements = containerRef.current.querySelectorAll(".stat-value");
      valElements.forEach((el) => {
        const targetValue = el.getAttribute("data-target");
        const target = parseFloat(targetValue);
        tl.fromTo(
          el,
          { innerHTML: 0 },
          {
            innerHTML: target,
            duration: 1.2,
            snap: { innerHTML: target % 1 === 0 ? 1 : 0.01 },
            ease: "power2.out",
            onUpdate: function () {
              if (target % 1 !== 0) {
                el.innerHTML = parseFloat(el.innerHTML).toFixed(2);
              }
            },
          },
          "-=0.8",
        );
      });

      // Subtle Background Motion (Simplified)
      gsap.to(bgDecorRef.current, {
        opacity: 0.6,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      // MODULE I: Subtle Parallax Layering
      gsap.to(imageRef.current, {
        yPercent: -5,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { label: "Years Experience", value: "3+", icon: Sparkles },
    { label: "Products Shipped", value: "20+", icon: Code },
    { label: "Languages Shipped (EN/BN/FR/AR)", value: "4", icon: Globe },
    { label: "Academic CGPA", value: "3.94 / 4.00", icon: GraduationCap },
  ];

  const personalInfo = [
    { label: "Name", value: personalData.fullName },
    { label: "Role", value: `${personalData.role} (Full-stack)` },
    { label: "Based in", value: personalData.location },
    { label: "Availability", value: personalData.availability },
    { label: "Email", value: personalData.email },
    { label: "Experience", value: "3+ Years" },
    { label: "Education", value: "BSc CSE, University of Asia Pacific" },
    { label: "Languages", value: "Bangla, English" },
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-16 px-6 md:py-32 overflow-hidden bg-black"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 lg:gap-16 lg:items-stretch">
        {/* Left Side: Visual/Image & Stats */}
        <div className="flex flex-col gap-16 lg:gap-24 order-2 lg:order-1 relative z-10">
          <div
            ref={imageRef}
            className="relative z-20 group max-w-[500px] mx-auto lg:mx-0 w-full px-4 lg:px-0 [perspective:1000px]"
          >
            <div
              ref={imageWrapperRef}
              className="relative z-10 aspect-square overflow-hidden rounded-[32px] md:rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-3xl shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="w-full h-full flex items-center justify-center p-8 md:p-12">
                <div className="relative w-full h-full border-4 border-dashed border-white/5 rounded-[24px] md:rounded-[30px] flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
                  <div className="z-10 w-full h-full relative">
                    <Image
                      src="/images/my_avatar.webp"
                      alt={personalData.fullName}
                      fill
                      className="object-cover object-top group-hover:scale-110 transition-transform duration-700"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Experience Card Design */}
            <div
              ref={floatingCardRef}
              className="absolute -bottom-6 right-2 lg:-bottom-8 lg:-right-8 z-20 bg-primary p-5 md:p-8 rounded-[24px] md:rounded-[32px] shadow-[0_20px_50px_rgba(29,185,84,0.3)] hover:scale-105 transition-transform duration-500 cursor-pointer"
            >
              <p className="text-black font-headline font-black text-2xl md:text-4xl italic leading-none">
                3+<br />
                <span className="text-[10px] md:text-sm font-bold uppercase tracking-widest opacity-60">
                  Years XP
                </span>
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div
            ref={statsRef}
            className="grid grid-cols-2 gap-3 md:gap-4 lg:max-w-[500px] relative z-10"
          >
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/5 hover:border-primary/20 p-5 md:p-8 rounded-[24px] md:rounded-[32px] group transition-all duration-300 backdrop-blur-sm hover:-translate-y-2"
              >
                <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-primary mb-3 md:mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform" />
                <h4 className="text-xl md:text-3xl font-black text-white flex items-end gap-1">
                  <span
                    className="stat-value"
                    data-target={stat.value.replace("+", "")}
                  >
                    0
                  </span>
                  {stat.value.includes("+") && (
                    <span className="text-primary text-xl">+</span>
                  )}
                </h4>
                <p className="text-[10px] uppercase tracking-wider font-bold text-white/30 group-hover:text-white/60 transition-colors">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col justify-center h-full order-1 lg:order-2">
          <div ref={contentRef} className="space-y-6 lg:space-y-8">
            <div className="space-y-3 md:space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                <p className="text-[10px] uppercase tracking-widest font-bold text-white/60">
                  Who Am I
                </p>
              </div>

              <h2 className="text-3xl md:text-5xl lg:text-7xl font-headline font-black text-white tracking-tighter leading-[1.1]">
                <TextRepel text="Reliable" />{" "}
                <span className="text-primary italic">
                  <TextRepel text="Software," />
                </span>{" "}
                <br className="hidden lg:block" />
                <TextRepel text="Real Impact" />
              </h2>

              <div className="space-y-4 max-w-xl mx-auto lg:mx-0">
                {personalData.about.long.map((para, i) => (
                  <p
                    key={i}
                    className="text-white/50 text-base md:text-lg leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Personal Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 md:gap-y-6 gap-x-8 md:gap-x-12 py-6 md:py-8 border-y border-white/5">
              {personalInfo.map((info, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-0.5 translate-y-0 lg:hover:-translate-y-1 transition-transform duration-300 px-4 md:px-0 group/info"
                >
                  <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold group-hover/info:text-primary transition-colors">
                    {info.label}
                  </span>
                  <span className="text-sm md:text-base text-white/90 font-medium tracking-tight">
                    {info.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {personalData.about.highlights.map((h) => (
                <span
                  key={h}
                  className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Background Decor */}
      <div
        ref={bgDecorRef}
        className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"
      ></div>
    </section>
  );
}
