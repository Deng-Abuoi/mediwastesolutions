"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { gsap, ScrollTrigger, useIsomorphicLayoutEffect } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Background blur/solid transition on scroll
      const scrollClasses = ["bg-white/90", "backdrop-blur-md", "shadow-sm"];
      ScrollTrigger.create({
        start: "top -50",
        end: 99999,
        onToggle: (self) => {
          if (headerRef.current) {
            if (self.isActive) {
              headerRef.current.classList.add(...scrollClasses);
            } else {
              headerRef.current.classList.remove(...scrollClasses);
            }
          }
        },
      });

      // Reading progress bar
      gsap.to(progressBarRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          scrub: 0.3,
        },
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-teal rounded flex items-center justify-center relative overflow-hidden">
              <div className="absolute w-full h-2 bg-white" />
              <div className="absolute w-2 h-full bg-white" />
              <div className="absolute top-1 right-1 w-3 h-3 bg-brand-green-light rounded-full shadow-md" />
            </div>
            <div className="font-heading font-bold text-xl leading-tight">
              <span className="text-brand-teal">Medwaste</span>
              <br />
              <span className="text-brand-green">Solutions</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative text-sm font-medium transition-colors group",
                    isActive ? "text-brand-teal" : "text-slate-600 hover:text-brand-teal"
                  )}
                >
                  {link.name}
                  {/* Active / hover underline */}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-[2px] bg-brand-teal transition-all duration-300",
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="px-6 py-2.5 bg-brand-green hover:bg-brand-teal text-white text-sm font-semibold rounded-full transition-all hover:shadow-lg hover:shadow-brand-green/20"
            >
              Get a Quote
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-brand-teal focus:outline-none"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-[2px] w-full bg-transparent origin-left">
        <div
          ref={progressBarRef}
          className="h-full bg-brand-green-light w-full scale-x-0 origin-left"
        />
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-slate-100">
          <nav aria-label="Mobile navigation" className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "block px-3 py-3 text-base font-medium rounded-md transition-colors",
                    isActive
                      ? "text-brand-teal bg-brand-bg"
                      : "text-slate-700 hover:text-brand-teal hover:bg-brand-bg"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4">
              <Link
                href="/contact"
                className="block w-full text-center px-6 py-3 bg-brand-green text-white font-semibold rounded-md hover:bg-brand-teal transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
