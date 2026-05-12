"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
  delay?: number;
  duration?: number;
  distance?: number;
  stagger?: number;
}

export default function ScrollReveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.8,
  distance = 50,
  stagger = 0,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray(
        ".reveal-item"
      ) as HTMLElement[];

      if (elements.length === 0 && containerRef.current) {
        elements.push(containerRef.current);
      }

      elements.forEach((el, index) => {
        const x =
          direction === "left" ? distance : direction === "right" ? -distance : 0;
        const y =
          direction === "up" ? distance : direction === "down" ? -distance : 0;

        gsap.fromTo(
          el,
          {
            opacity: 0,
            x,
            y,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration,
            delay: delay + index * stagger,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [direction, delay, duration, distance, stagger]);

  return (
    <div ref={containerRef} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
