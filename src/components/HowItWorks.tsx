"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";
import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    number: "01",
    title: "Initial Assessment",
    description:
      "Our compliance specialists visit your facility to assess waste volume, types, and regulatory requirements — building a tailored management plan just for you.",
    image:
      "https://images.unsplash.com/photo-1581093196867-ca7f2b622f08?q=80&w=1200&auto=format&fit=crop",
  },
  {
    number: "02",
    title: "Scheduled Collection",
    description:
      "Certified containers are placed in your facility. Our trained team collects on a precise schedule — zero disruption, full traceability.",
    image:
      "https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=1200&auto=format&fit=crop",
  },
  {
    number: "03",
    title: "Safe Treatment",
    description:
      "Waste is transported under strict biosafety protocols to our treatment facilities, where it is processed using certified, environmentally responsible methods.",
    image:
      "https://images.unsplash.com/photo-1574958269340-fa927503f3dd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    number: "04",
    title: "Certified Disposal",
    description:
      "Final disposal is carried out in full compliance with national and international standards. You receive a certificate of destruction for your records.",
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the connecting line
      gsap.from(".process-line", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".process-line",
          start: "top 80%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-brand-bg overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <ScrollReveal direction="up" className="text-center mb-24">
          <p className="text-slate-400 font-medium tracking-[0.3em] uppercase text-xs mb-5 inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-slate-300" />
            Our Process
            <span className="w-8 h-[1px] bg-slate-300" />
          </p>
          <h2 className="font-heading text-5xl md:text-6xl lg:text-[5.5vw] font-light text-slate-900 leading-none tracking-tight">
            How It <span className="text-brand-teal font-medium">Works.</span>
          </h2>
        </ScrollReveal>

        {/* Desktop: horizontal step timeline */}
        <div className="hidden lg:block relative mb-16">
          {/* Connecting line */}
          <div className="process-line absolute top-8 left-[8%] right-[8%] h-[1px] bg-gradient-to-r from-brand-teal via-brand-green to-brand-teal" />

          <div className="grid grid-cols-4 gap-4">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center px-4">
                {/* Step circle */}
                <div className="w-16 h-16 rounded-full bg-white border-2 border-brand-teal text-brand-teal font-mono text-sm font-bold flex items-center justify-center mb-8 relative z-10 shadow-lg shadow-brand-teal/10">
                  {step.number}
                </div>
                <h3 className="font-heading text-xl font-semibold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-500 font-light text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical cards with image */}
        <div className="lg:hidden space-y-8">
          {steps.map((step, index) => (
            <ScrollReveal key={index} direction="up" delay={index * 0.1}>
              <div className="flex gap-6 items-start">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-white border-2 border-brand-teal text-brand-teal font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 shadow-md">
                    {step.number}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-[1px] h-16 bg-gradient-to-b from-brand-teal to-transparent mt-2" />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <h3 className="font-heading text-lg font-semibold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 font-light text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Visual image strip — desktop only */}
        <div className="hidden lg:grid grid-cols-4 gap-4 mt-12">
          {steps.map((step, index) => (
            <ScrollReveal key={index} direction="up" delay={index * 0.1}>
              <div className="aspect-[4/3] rounded-xl overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: `url("${step.image}")` }}
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
