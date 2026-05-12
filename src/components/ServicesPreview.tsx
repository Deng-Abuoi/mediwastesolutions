"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Leaf, ClipboardList, Users, Truck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const services = [
  {
    icon: ShieldCheck,
    title: "Safe & Compliant",
    description:
      "Rigorous adherence to national and international standards. Absolute safety in every step of the waste lifecycle.",
    color: "bg-brand-teal",
  },
  {
    icon: Leaf,
    title: "Eco-Responsible",
    description:
      "Pioneering sustainable disposal practices that actively protect our ecosystems for a pristine tomorrow.",
    color: "bg-brand-green",
  },
  {
    icon: ClipboardList,
    title: "Complete Management",
    description:
      "From meticulous collection to advanced treatment and final disposal — we handle the full lifecycle.",
    color: "bg-slate-700",
  },
  {
    icon: Users,
    title: "Trained Experts",
    description:
      "An elite team of highly trained professionals, fully equipped and committed to your facility's safety.",
    color: "bg-brand-teal",
  },
  {
    icon: Truck,
    title: "Reliable Service",
    description:
      "Unwavering dependability with precision collection schedules you can absolutely count on, 24/7.",
    color: "bg-brand-green",
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-[radial-gradient(circle_at_center,rgba(10,92,82,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <ScrollReveal direction="left">
            <div>
              <p className="text-slate-400 font-medium tracking-[0.3em] uppercase text-xs mb-5">
                What We Do
              </p>
              <h2 className="font-heading text-5xl md:text-6xl lg:text-[5.5vw] font-light text-slate-900 leading-none tracking-tight">
                Precision in <br />
                <span className="text-brand-teal font-medium">Practice.</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 text-sm font-medium text-slate-600 hover:text-brand-teal transition-colors shrink-0"
            >
              <span>Explore all services</span>
              <div className="w-8 h-8 rounded-full border border-slate-300 group-hover:border-brand-teal group-hover:bg-brand-teal flex items-center justify-center transition-all duration-300">
                <ArrowRight size={14} className="group-hover:text-white transition-colors" />
              </div>
            </Link>
          </ScrollReveal>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <ScrollReveal
                key={index}
                direction="up"
                delay={index * 0.08}
                className={`group relative p-8 rounded-2xl bg-brand-bg hover:shadow-2xl hover:shadow-slate-200/60 hover:-translate-y-2 transition-all duration-500 border border-transparent hover:border-slate-200 cursor-pointer ${
                  index === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Index number */}
                <span className="absolute top-6 right-8 font-mono text-xs text-slate-300 tracking-widest">
                  0{index + 1}
                </span>

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl ${service.color} text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={24} />
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl font-semibold text-slate-900 mb-3 group-hover:text-brand-teal transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-slate-500 font-light leading-relaxed text-sm">
                  {service.description}
                </p>

                {/* Hover arrow */}
                <div className="mt-6 flex items-center gap-2 text-brand-teal opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs font-medium tracking-wide">Learn more</span>
                  <ArrowRight size={12} />
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
