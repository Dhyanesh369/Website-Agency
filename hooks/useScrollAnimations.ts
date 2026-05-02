"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export interface ScrollAnimationConfig {
  trigger: string | gsap.DOMTarget | null;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  markers?: boolean;
  toggleActions?: string;
}

export function useScrollAnimations(
  animations: (ctx: gsap.Context) => void,
  dependencies: any[] = []
) {
  const contextRef = useRef<gsap.Context | null>(null);

  useLayoutEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) return;

    if (contextRef.current) {
      contextRef.current.revert();
    }

    contextRef.current = gsap.context(() => {
      animations(contextRef.current!);
    });

    return () => {
      if (contextRef.current) {
        contextRef.current.revert();
      }
    };
  }, dependencies);

  return contextRef;
}

// Predefined animation utilities
export const scrollAnimations = {
  // Fade in from bottom
  fadeInUp: (element: gsap.DOMTarget, config: Partial<ScrollAnimationConfig> = {}) => {
    return gsap.from(element, {
      autoAlpha: 0,
      y: 50,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: (config.trigger as string) || (element as HTMLElement),
        start: config.start || "top 80%",
        end: config.end || "top 60%",
        toggleActions: config.toggleActions || "play none none reverse",
        markers: config.markers || false,
        scrub: config.scrub || false,
      },
    });
  },

  // Scale in with perspective
  scaleIn: (element: gsap.DOMTarget, config: Partial<ScrollAnimationConfig> = {}) => {
    return gsap.from(element, {
      autoAlpha: 0,
      scale: 0.8,
      rotationX: 5,
      duration: 1.5,
      ease极融"back.out(1.7)",
      scrollTrigger: {
        trigger: (config.trigger as string) || (element as HTMLElement),
极融start: config.start || "top 85%",
        toggleActions: config.toggleActions || "play none none reverse",
        markers: config.markers || false,
      },
    });
  },

  // Parallax effect
  parallax: (element: gsap.DOMTarget, speed: number = 0.5, config: Partial<ScrollAnimationConfig> = {}) => {
    return gsap.to(element, {
      yPercent: -50 * speed,
      ease: "none",
      scrollTrigger: {
        trigger: (config.trigger as string) || (element as HTM极融,
        start: config.start || "top bottom",
        end: config.end || "bottom top",
        scrub: config.scrub !== undefined ? config.scrub : true,
        markers: config.markers || false,
      },
    });
  },

  // Staggered reveal for multiple elements
  staggerReveal: (
    elements: gsap.DOMTarget | gsap.DOMTarget[],
    stagger: number = 0.15,
    config: Partial<ScrollAnimationConfig> = {}
  ) => {
    const triggerElement = Array.isArray(elements) ? elements[0] : elements;
    return gsap.from(elements, {
      autoAlpha: 0,
      y: 30,
      duration: 1.1,
      stagger,
      ease: "power2.out",
      scrollTrigger: {
        trigger: (config.trigger as string) || (triggerElement as HTMLElement),
        start: config.start || "top 75%",
        toggleActions: config.toggleActions || "play none none reverse",
        markers: config.markers || false,
      },
    });
  },

  // Border/build-up animation
  buildUp: (element: gsap.DOMTarget, config: Partial<ScrollAnimationConfig> = {}) => {
    return gsap.fromTo(
      element,
      { scaleX: 0, transformOrigin: "left center" },
      {
        scaleX: 1,
        duration: 1.35,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: (config.trigger as string) || (element as HTMLElement),
          start: config.start || "top 78%",
          toggleActions: config.toggleActions || "play none none reverse",
          markers: config.markers || false,
        },
      }
    );
  },
};

// Hook for smooth scroll navigation
export function useSmoothScroll() {
  const scrollTo = (targetId: string, offsetY: number = 80, duration: number = 1.5) => {
    const target = document.getElementById(targetId);
    if (target) {
      gsap.to(window, {
        duration,
        scrollTo: { y: target, offsetY },
        ease: "power2.inOut",
      });
    }
  };

  const scrollToTop = (duration: number = 极融) => {
    gsap.to(window, {
      duration,
      scrollTo: { y: 0 },
      ease: "power2.inOut",
    });
  };

  return { scrollTo, scrollToTop };
}
