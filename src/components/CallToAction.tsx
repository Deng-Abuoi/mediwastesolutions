"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function CallToAction() {
  return (
    <section id="signup" className="py-40 bg-slate-50 overflow-hidden relative">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 text-center relative z-10">
        <ScrollReveal direction="up" distance={60}>
          <div className="inline-flex items-center gap-4 mb-10">
            <span className="w-12 h-[1px] bg-brand-teal" />
            <span className="text-slate-400 font-medium tracking-[0.2em] uppercase text-xs">
              Initiate Partnership
            </span>
            <span className="w-12 h-[1px] bg-brand-teal" />
          </div>
          
          <h2 className="font-heading text-5xl md:text-7xl lg:text-[7vw] font-light text-slate-900 mb-12 leading-[1.05] tracking-tight text-balance mx-auto">
            Ready to <span className="font-medium text-brand-teal">Elevate</span> <br />
            Your Standards?
          </h2>
          
          <p className="text-xl md:text-2xl text-slate-500 font-light mb-16 max-w-2xl mx-auto leading-relaxed">
            Experience absolute compliance and uncompromising safety.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/contact" className="group relative flex items-center justify-center gap-4 px-10 py-5 bg-slate-900 hover:bg-brand-teal text-white font-medium rounded-full transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 overflow-hidden w-full sm:w-auto">
              <span className="relative z-10 tracking-wide">Contact Our Experts</span>
              <div className="relative z-10 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-2">
                <ArrowRight size={14} />
              </div>
            </Link>
            
            <a href="mailto:contact@medwastesolutions.com" className="group flex items-center gap-2 text-slate-600 hover:text-brand-teal transition-colors py-4 px-6 font-medium tracking-wide">
              <span>contact@medwastesolutions.com</span>
              <div className="w-0 h-[1px] bg-brand-teal transition-all duration-500 group-hover:w-8" />
            </a>
          </div>
        </ScrollReveal>
      </div>

      {/* Very subtle elegant background elements */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-[radial-gradient(circle_at_center,rgba(58,170,53,0.03)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-[radial-gradient(circle_at_center,rgba(10,92,82,0.03)_0%,transparent_70%)] pointer-events-none" />
    </section>
  );
}
