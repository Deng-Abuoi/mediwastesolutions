"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";
import Scene3D from "./Scene3D";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-char", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.02,
        ease: "power4.out",
        delay: 0.2,
      });

      gsap.from(".hero-fade", {
        opacity: 0,
        duration: 1.5,
        ease: "power2.out",
        delay: 1,
      });

      gsap.to(textRef.current, {
        y: "-30%",
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const renderText = (text: string) => {
    return text.split("").map((char, index) => (
      <span key={index} className="hero-char inline-block">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section 
      id="home"
      ref={containerRef} 
      className="relative min-h-[100vh] flex flex-col justify-center pt-24 bg-white overflow-hidden"
    >
      <Scene3D />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10 pointer-events-none flex-grow flex flex-col justify-center">
        <div ref={textRef} className="w-full">
          
          <div className="overflow-hidden mb-8">
            <div className="hero-fade inline-flex items-center gap-3 text-slate-400 text-sm tracking-[0.2em] uppercase font-medium">
              <span className="w-8 h-[1px] bg-brand-green" />
              Medwaste Solutions
            </div>
          </div>
          
          <h1 className="font-heading text-[12vw] sm:text-[10vw] lg:text-[8vw] font-light text-slate-900 leading-[0.9] tracking-tighter mb-12">
            <div className="overflow-hidden">
              {renderText("Beyond")}
            </div>
            <div className="overflow-hidden text-brand-teal ml-[10vw]">
              {renderText("Disposal.")}
            </div>
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end hero-fade pointer-events-auto">
            <div className="md:col-span-6 lg:col-span-5">
              <p className="text-lg md:text-xl text-slate-500 font-light leading-relaxed">
                Elevating the standard of medical waste management with pristine compliance, sustainability, and absolute safety.
              </p>
            </div>
            <div className="md:col-span-6 lg:col-span-7 flex md:justify-end">
              <Link
                href="/services"
                className="group flex items-center gap-6 pb-2 border-b border-slate-300 hover:border-brand-teal transition-colors"
              >
                <span className="text-slate-900 font-medium tracking-wide uppercase text-sm group-hover:text-brand-teal transition-colors">
                  Discover Expertise
                </span>
                <ArrowRight size={16} className="text-brand-teal transform transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
