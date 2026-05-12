"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";
import ScrollReveal from "./ScrollReveal";
import { ShieldCheck, Leaf, Users, Award, Clock } from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    description:
      "Every process, every protocol — engineered around one unwavering priority: the absolute safety of your staff, patients, and community.",
  },
  {
    icon: Leaf,
    title: "Eco-Responsible",
    description:
      "Our sustainable disposal methods minimize environmental impact, protecting ecosystems today and for generations to come.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description:
      "Our highly trained professionals bring deep expertise and genuine commitment to every collection and treatment cycle.",
  },
  {
    icon: Award,
    title: "Fully Certified",
    description:
      "Operating under full national and international compliance — so your facility never has to worry about regulatory exposure.",
  },
  {
    icon: Clock,
    title: "Always Available",
    description:
      "24/7 support and dependable collection schedules mean you can count on us whenever your facility needs us most.",
  },
];

const stats = [
  { value: "500+", label: "Healthcare Facilities Served" },
  { value: "99.9%", label: "Compliance Rate" },
  { value: "24/7", label: "Emergency Response" },
  { value: "10+", label: "Years of Experience" },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stat-item", {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 70%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-brand-bg">
      {/* Mission Statement */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <ScrollReveal direction="left">
              <div>
                <p className="text-slate-400 font-medium tracking-[0.3em] uppercase text-xs mb-6">
                  Our Mission
                </p>
                <h2 className="font-heading text-5xl md:text-6xl font-light text-slate-900 leading-none tracking-tight mb-8">
                  Protecting what <br />
                  <span className="text-brand-teal font-medium">matters most.</span>
                </h2>
                <div className="space-y-6 text-slate-500 font-light leading-relaxed text-lg">
                  <p>
                    Medwaste Solutions was founded on a simple but powerful belief: healthcare
                    facilities deserve a waste management partner that takes safety as seriously as
                    they do.
                  </p>
                  <p>
                    From the moment waste leaves your facility to its final, compliant disposal —
                    every step is handled with precision, care, and full regulatory adherence.
                  </p>
                  <p>
                    We work with hospitals, clinics, laboratories, and all healthcare facilities
                    across South Sudan, building long-term partnerships built on trust, reliability,
                    and results.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="relative">
                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-slate-100">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{
                      backgroundImage:
                        'url("https://images.unsplash.com/photo-1574958269340-fa927503f3dd?q=80&w=1600&auto=format&fit=crop")',
                    }}
                  />
                </div>
                {/* Floating accent */}
                <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-[1.5rem] overflow-hidden bg-brand-teal shadow-2xl border-4 border-white">
                  <div
                    className="w-full h-full bg-cover bg-center opacity-80"
                    style={{
                      backgroundImage:
                        'url("https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=600&auto=format&fit=crop")',
                    }}
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-slate-900 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="stats-grid grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item text-center">
                <p className="font-heading text-5xl md:text-6xl font-light text-brand-green-light mb-3 tracking-tight">
                  {stat.value}
                </p>
                <p className="text-slate-400 text-sm tracking-wide uppercase font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <ScrollReveal direction="up" className="mb-20">
            <p className="text-slate-400 font-medium tracking-[0.3em] uppercase text-xs mb-6">
              What Drives Us
            </p>
            <h2 className="font-heading text-5xl md:text-6xl font-light text-slate-900 leading-none tracking-tight">
              Our core <span className="text-brand-teal font-medium">values.</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <ScrollReveal
                  key={index}
                  direction="up"
                  delay={index * 0.1}
                  className="group p-8 rounded-2xl bg-brand-bg hover:bg-white border border-transparent hover:border-slate-200 hover:shadow-xl transition-all duration-500"
                >
                  <div className="w-14 h-14 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-all duration-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-slate-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-slate-500 font-light leading-relaxed">{value.description}</p>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
