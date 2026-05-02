"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

interface CinematicDividerProps {
  className?: string;
  speed?: number;
  variant?: "gold" | "subtle" | "bold";
}

export function CinematicDivider({ 
  className = "", 
  speed = 0.3, 
  variant = "gold" 
}: CinematicDividerProps) {
  const dividerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const divider = dividerRef.current;
    if (!divider) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) return;

    const ctx = gsap.context(() => {
      // Parallax effect
      gsap.to(divider, {
        yPercent: -50 * speed,
        ease: "none",
        scrollTrigger: {
          trigger: divider.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      // Scale animation on scroll
      gsap.fromTo(
        divider,
        { scaleX: 0.8, opacity: 0.6 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: divider,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

    }, divider);

    return () => ctx.revert();
  }, [speed]);

  const getVariantStyles = () => {
    switch (variant) {
      case "gold":
        return "bg-gradient-to-r from-transparent via-gold/40 to-transparent gold-shimmer";
      case "bold":
        return "bg-gradient-to-r from-transparent via-foreground/20 to-transparent";
      case "subtle":
      default:
        return "bg-gradient-to-r from-transparent via-border to-transparent";
    }
  };

  return (
    <div
      ref={dividerRef}
      className={`h-px w-full ${getVariantStyles()} ${className}`}
      aria-hidden
    />
  );
}

// Full-width cinematic section divider with enhanced effects
export function CinematicSectionDivider() {
  const dividerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const divider = dividerRef.current;
    if (!divider) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) return;

    const ctx = gsap.context(() => {
      // Complex parallax and scale animation
      gsap.to(divider, {
        scaleX: 1.2,
        opacity: 0.8,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: divider,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Background elements animation
      gsap.fromTo(
        "[data-divider-element]",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 0.3,
          duration: 1.5,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: divider,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

    }, divider);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={dividerRef}
      className="relative py-20 overflow-hidden"
      aria-hidden
    >
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent gold-shimmer" />
      
      {/* Decorative elements */}
      <div className="absolute inset-0 flex items-center justify-center">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            data-divider-element
            className="absolute w-2 h-2 rounded-full bg-gold/30 backdrop-blur-sm"
            style={{
              left: `${25 * i}%`,
              transform: `rotate(${i * 45}deg)`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
