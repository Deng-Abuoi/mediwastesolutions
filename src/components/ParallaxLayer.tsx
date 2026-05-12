"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // 1 is normal, <1 is slower (background), >1 is faster (foreground)
}

export default function ParallaxLayer({
  children,
  className,
  speed = 0.5,
}: ParallaxLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    // We want the element to move at a different rate than the scroll
    // A speed of 0.5 means it moves half as fast as the user scrolls
    const yPercent = (1 - speed) * 100;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: `${yPercent}%`,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, layerRef);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={layerRef} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
