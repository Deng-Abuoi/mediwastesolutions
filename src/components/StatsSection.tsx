"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";

const stats = [
  {
    value: "500+",
    label: "Healthcare Facilities",
    description: "hospitals, clinics & labs served",
  },
  {
    value: "99.9%",
    label: "Compliance Rate",
    description: "zero regulatory violations on record",
  },
  {
    value: "24/7",
    label: "Always Available",
    description: "emergency response around the clock",
  },
  {
    value: "10+",
    label: "Years Experience",
    description: "in medical waste management",
  },
];

export default function StatsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stat-card", {
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-slate-900 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(10,92,82,0.3)_0%,transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(58,170,53,0.15)_0%,transparent_50%)] pointer-events-none" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Eyebrow */}
        <div className="text-center mb-16">
          <p className="text-brand-green-light font-medium tracking-[0.3em] uppercase text-xs inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-brand-green-light/50" />
            By The Numbers
            <span className="w-8 h-[1px] bg-brand-green-light/50" />
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`stat-card flex flex-col items-center text-center p-10 ${
                index < stats.length - 1
                  ? "lg:border-r border-white/10"
                  : ""
              }`}
            >
              <span className="font-heading text-6xl md:text-7xl font-light text-white mb-2 tracking-tighter">
                {stat.value}
              </span>
              <span className="text-brand-green-light font-semibold text-sm tracking-widest uppercase mb-2">
                {stat.label}
              </span>
              <span className="text-slate-500 text-sm font-light">{stat.description}</span>
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <div className="mt-16 text-center">
          <p className="text-slate-400 text-lg font-light italic max-w-xl mx-auto">
            &ldquo;Protecting health, people, and our environment — one collection at a time.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
