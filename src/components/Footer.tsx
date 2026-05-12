"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="flex flex-col md:flex-row justify-between items-center gap-10 mb-16">

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-teal rounded flex items-center justify-center relative overflow-hidden">
                <div className="absolute w-full h-[1.5px] bg-white" />
                <div className="absolute w-[1.5px] h-full bg-white" />
                <div className="absolute top-1 right-1 w-2 h-2 bg-brand-green-light rounded-full" />
              </div>
              <span className="font-heading font-bold text-xl text-slate-800">
                Medwaste Solutions
              </span>
            </Link>
            <p className="text-slate-500 italic max-w-xs">
              Let&apos;s work together for a safer, healthier tomorrow.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer navigation" className="flex flex-col sm:flex-row gap-8 text-sm font-medium text-slate-600">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold text-slate-400 tracking-widest uppercase mb-1">Pages</p>
              <Link href="/" className="hover:text-brand-teal transition-colors">Home</Link>
              <Link href="/services" className="hover:text-brand-teal transition-colors">Services</Link>
              <Link href="/about" className="hover:text-brand-teal transition-colors">About</Link>
              <Link href="/contact" className="hover:text-brand-teal transition-colors">Contact</Link>
            </div>
            <div className="flex items-center gap-4 bg-brand-bg px-6 py-4 rounded-2xl">
              <div className="w-12 h-12 bg-brand-green text-white rounded-full flex items-center justify-center shadow-lg shadow-brand-green/20">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium mb-1">Call Us 24/7</p>
                <div className="font-bold text-lg leading-tight hover:text-brand-teal transition-colors">
                  <a href="tel:+211927252571" className="block">+211 927 252 571</a>
                  <a href="tel:+211987252571" className="block text-brand-green">+211 987 252 571</a>
                </div>
              </div>
            </div>
          </nav>

        </ScrollReveal>

        <div className="w-full h-px bg-slate-200 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Medwaste Solutions. All rights reserved.</p>

          <div className="flex gap-4 font-medium">
            <a href="#" className="hover:text-brand-teal transition-colors">Facebook</a>
            <a href="#" className="hover:text-brand-teal transition-colors">Instagram</a>
            <a href="#" className="hover:text-brand-teal transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
