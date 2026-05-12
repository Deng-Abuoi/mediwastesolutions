"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const facilities = [
  "Hospitals & Medical Centers",
  "Private Clinics & Outpatient Care",
  "Diagnostic Laboratories",
  "Dental & Veterinary Practices",
  "Pharmaceutical Companies",
  "Research & Academic Institutions",
];

const differentiators = [
  {
    title: "Certified & Insured",
    body:
      "Fully licensed waste management company operating under all national health and environmental regulations.",
  },
  {
    title: "No Long-Term Lock-In",
    body:
      "Flexible service agreements designed around your facility's actual needs — scale up or down at any time.",
  },
  {
    title: "Transparent Reporting",
    body:
      "Receive full digital manifests and certificates of disposal after every collection for your compliance records.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Image + floating badge */}
          <ScrollReveal direction="left">
            <div className="relative">
              {/* Main image */}
              <div className="aspect-[3/4] rounded-[2rem] overflow-hidden bg-slate-100 shadow-2xl shadow-slate-200/60">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage:
                      'url("https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop")',
                  }}
                />
              </div>

              {/* Floating card: facilities */}
              <div className="absolute -right-8 top-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl shadow-slate-300/40 p-6 w-52 border border-slate-100 hidden md:block">
                <p className="text-xs font-semibold text-slate-400 tracking-widest uppercase mb-4">
                  We Serve
                </p>
                <ul className="space-y-2">
                  {facilities.slice(0, 4).map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={13} className="text-brand-green mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700 text-xs font-light leading-snug">{f}</span>
                    </li>
                  ))}
                  <li className="text-brand-teal text-xs font-medium pt-1">+ more →</li>
                </ul>
              </div>

              {/* Bottom left tag */}
              <div className="absolute -bottom-6 -left-6 bg-brand-teal rounded-2xl px-6 py-4 shadow-xl hidden md:flex items-center gap-3">
                <span className="font-heading text-3xl font-light text-white">10+</span>
                <span className="text-white/80 text-xs font-light leading-tight">
                  Years of<br />Excellence
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Content */}
          <div className="flex flex-col">
            <ScrollReveal direction="right">
              <p className="text-slate-400 font-medium tracking-[0.3em] uppercase text-xs mb-6">
                Why Choose Us
              </p>
              <h2 className="font-heading text-5xl md:text-6xl font-light text-slate-900 leading-none tracking-tight mb-8">
                The trusted <br />
                <span className="text-brand-teal font-medium">standard bearer.</span>
              </h2>
              <p className="text-lg text-slate-500 font-light leading-relaxed mb-10 max-w-md">
                Healthcare facilities across South Sudan choose Medwaste Solutions because we
                combine regulatory expertise with genuine care — for your staff, your patients,
                and the world outside your walls.
              </p>
            </ScrollReveal>

            {/* Differentiators */}
            <div className="space-y-6 mb-10">
              {differentiators.map((item, index) => (
                <ScrollReveal key={index} direction="right" delay={0.1 + index * 0.1}>
                  <div className="flex gap-5 p-5 rounded-xl hover:bg-brand-bg transition-colors duration-300">
                    <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 size={18} className="text-brand-green" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-500 font-light text-sm leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Facilities list - mobile */}
            <ScrollReveal direction="right" delay={0.4}>
              <div className="md:hidden mb-8">
                <p className="text-xs font-semibold text-slate-400 tracking-widest uppercase mb-4">
                  Who We Serve
                </p>
                <ul className="grid grid-cols-2 gap-2">
                  {facilities.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={13} className="text-brand-green mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600 text-sm font-light">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.5}>
              <Link
                href="/about"
                className="group inline-flex items-center gap-4 px-8 py-4 bg-slate-900 hover:bg-brand-teal text-white font-medium rounded-full transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5 w-fit"
              >
                <span>Learn About Us</span>
                <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight size={14} />
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
