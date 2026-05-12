"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";

export default function TrustBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Cinematic slow parallax
      gsap.to(bgRef.current, {
        y: "25%",
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });

      const words = gsap.utils.toArray(".trust-word");
      
      gsap.from(words, {
        opacity: 0,
        y: 40,
        rotationX: -20,
        duration: 1.2,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse"
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const text = "A trusted partner in protecting health, people, and our environment.";
  
  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen overflow-hidden flex items-center justify-center bg-slate-900"
      style={{ perspective: "1000px" }}
    >
      {/* Full-bleed Parallax Background Image */}
      <div 
        ref={bgRef}
        className="absolute inset-[-20%] w-[140%] h-[140%] bg-cover bg-center opacity-40 mix-blend-luminosity"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop")',
          filter: 'grayscale(100%) contrast(1.2)'
        }}
      />
      
      {/* Gradient Vignette for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(15,23,42,0.8)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-slate-900/90" />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10 flex flex-col items-center justify-center">
        <h2 
          ref={textRef}
          className="font-heading text-5xl md:text-7xl lg:text-[7vw] font-light text-white text-center leading-[1.1] tracking-tight max-w-[90vw]"
        >
          {text.split(" ").map((word, i) => {
            const isHighlight = ["health,", "people,", "environment."].includes(word);
            return (
               <span 
                key={i} 
                className={`trust-word inline-block mr-[2vw] mb-4 ${isHighlight ? 'font-medium text-brand-green-light' : ''}`}
                style={{ transformStyle: "preserve-3d" }}
              >
                {word}
              </span>
            );
          })}
        </h2>
      </div>
    </section>
  );
}
