"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

interface ScrollStorytellingProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export function ScrollStorytelling({ children, id, className = "" }: ScrollStorytellingProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-scroll-reveal]", { clearProps: "all", opacity: 1, y: 0 });
        return;
      }

      // Section entrance animation
      gsap.fromTo(
        section,
        { autoAlpha: 0, y: 80 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "top 60%",
            toggleActions: "play none none reverse",
            markers: false,
          },
        }
      );

      // Content reveal animation
      gsap.from("[data-scroll-reveal]", {
        autoAlpha: 0,
        y: 30,
        duration: 1.2,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      // Border reveal animation for sections
      if (section.classList.contains("border-border")) {
        gsap.fromTo(
          section,
          { borderColor: "rgba(255,255,255,0)" },
          {
            borderColor: "rgba(255,255,255,0.08)",
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              end: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative overflow-hidden ${className}`}
      data-scroll-section
    >
      {children}
    </section>
  );
}

// Smooth scroll navigation component
export function SmoothScrollNav() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      gsap.to(window, {
        duration: 1.5,
        scrollTo: { y: target, offsetY: 80 },
        ease: "power2.inOut",
      });
    }
  };

  return (
    <div className="fixed top-1/2 right-8 z-50 -translate-y-1/2 hidden lg:flex flex-col gap-4">
      {["hero", "craft", "collection"].map((section) => (
        <a
          key={section}
          href={`#${section}`}
          onClick={(e) => handleSmoothScroll(e, section)}
          className="group relative flex items-center justify-center w-3 h-3"
          aria-label={`Scroll to ${section}`}
        >
          <span className="absolute w-3 h-3 rounded-full border border-gold/30 transition-all duration-300 group-hover:scale-150 group-hover:border-gold/60" />
          <span className="w-1 h-1 rounded-full bg-gold/40 transition-all duration-300 group-hover:bg-gold group-hover:scale-150" />
        </a>
      ))}
    </div>
  );
}

// Parallax background component
export function ParallaxBackground({ children, speed = 0.5 }: { children: React.ReactNode; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) return;

    gsap.to(element, {
      yPercent: -50 * speed,
      ease: "none",
      scrollTrigger: {
        trigger: element.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  }, [speed]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {children}
    </div>
  );
}
