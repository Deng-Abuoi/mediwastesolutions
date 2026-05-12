"use client";

import { useState, useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Safe & Compliant",
    description: "Rigorous adherence to national and international standards. Absolute safety in handling and disposal.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Eco-Responsible",
    description: "Pioneering sustainable practices to protect our environment for a pristine tomorrow.",
    image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Complete Management",
    description: "From meticulous collection to advanced treatment and final disposal – we handle the entire lifecycle.",
    image: "https://images.unsplash.com/photo-1574958269340-fa927503f3dd?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Trained Experts",
    description: "An elite team of highly trained professionals, equipped and committed to your facility's safety.",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Reliable Service",
    description: "Unwavering dependability with precision collection schedules you can absolutely count on.",
    image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=1600&auto=format&fit=crop"
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-item", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={containerRef} className="py-32 bg-white relative">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-24">
          <h2 className="text-slate-400 font-medium tracking-[0.3em] uppercase text-xs mb-6">Our Expertise</h2>
          <h3 className="font-heading text-5xl md:text-6xl lg:text-[6vw] font-light text-slate-900 leading-none tracking-tight">
            Precision in <br/>
            <span className="text-brand-teal font-medium">Practice.</span>
          </h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative">
          
          {/* Left: Interactive List */}
          <div className="lg:w-1/2 flex flex-col">
            {services.map((service, index) => {
              const isActive = activeIndex === index;
              return (
                <div 
                  key={index}
                  className="service-item group relative py-10 border-b border-slate-200 cursor-pointer"
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  {/* Hover line indicator */}
                  <div className={cn(
                    "absolute bottom-[-1px] left-0 h-[2px] bg-brand-teal transition-all duration-700 ease-out",
                    isActive ? "w-full" : "w-0"
                  )} />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h4 className={cn(
                      "font-heading text-3xl md:text-4xl lg:text-5xl font-light transition-colors duration-500",
                      isActive ? "text-slate-900" : "text-slate-400 group-hover:text-slate-600"
                    )}>
                      {service.title}
                    </h4>
                    <span className={cn(
                      "text-sm tracking-widest font-mono transition-opacity duration-500",
                      isActive ? "opacity-100 text-brand-teal" : "opacity-0"
                    )}>
                      0{index + 1}
                    </span>
                  </div>
                  
                  {/* Description expands gracefully */}
                  <div className={cn(
                    "grid transition-all duration-500 ease-in-out",
                    isActive ? "grid-rows-[1fr] opacity-100 mt-6" : "grid-rows-[0fr] opacity-0 mt-0"
                  )}>
                    <div className="overflow-hidden">
                      <p className="text-lg text-slate-500 font-light max-w-md leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Image Reveal */}
          <div className="lg:w-1/2 relative min-h-[500px] lg:min-h-[700px]">
            <div className="sticky top-32 w-full h-[60vh] lg:h-[800px] rounded-[2rem] overflow-hidden bg-slate-100">
              {services.map((service, index) => (
                <div 
                  key={index}
                  className={cn(
                    "absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    activeIndex === index 
                      ? "opacity-100 scale-100" 
                      : "opacity-0 scale-105 pointer-events-none"
                  )}
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${service.image})` }}
                  />
                  {/* Very subtle elegant gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent mix-blend-multiply" />
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
