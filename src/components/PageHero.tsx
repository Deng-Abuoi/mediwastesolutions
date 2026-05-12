"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  image: string;
}

export default function PageHero({ eyebrow, title, titleAccent, subtitle, image }: PageHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on the background image
      gsap.to(bgRef.current, {
        y: "20%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Animate text in
      gsap.from(".page-hero-text > *", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[60vh] md:min-h-[70vh] flex items-end overflow-hidden bg-slate-900"
    >
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-[-20%] w-[140%] h-[140%] bg-cover bg-center opacity-30 mix-blend-luminosity"
        style={{
          backgroundImage: `url("${image}")`,
          filter: "grayscale(60%) contrast(1.1)",
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-slate-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(10,92,82,0.15)_0%,transparent_60%)]" />

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 w-full pb-20 pt-36">
        <div className="page-hero-text flex flex-col">
          <span className="inline-flex items-center gap-3 text-brand-green-light text-xs font-medium tracking-[0.3em] uppercase mb-6">
            <span className="w-8 h-[1px] bg-brand-green-light" />
            {eyebrow}
          </span>
          <h1 className="font-heading text-6xl md:text-7xl lg:text-[8vw] font-light text-white leading-[0.95] tracking-tighter mb-8">
            {title}{" "}
            <span className="text-brand-teal font-medium italic">{titleAccent}</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 font-light max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

    </section>

  );
}
