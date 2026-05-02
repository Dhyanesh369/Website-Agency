"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function CraftSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-craft-reveal]", { clearProps: "all", opacity: 1, y: 0 });
        return;
      }

      gsap.from("[data-craft-reveal]", {
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "top 55%",
          toggleActions: "play none none reverse",
        },
        autoAlpha: 0,
        y: 18,
        duration: 1.1,
        stagger: 0.09,
        ease: "power2.out",
      });

      gsap.from("[data-craft-line]", {
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.35,
        ease: "power1.inOut",
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="craft"
      className="border-y border-border bg-surface/50 px-4 py-20 sm:px-5 sm:py-24 md:px-8 md:py-36"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center md:gap-16 lg:gap-20">
        <div>
          <div
            data-craft-line
            className="mb-7 h-px w-16 bg-gradient-to-r from-gold to-transparent"
          />
          <p
            data-craft-reveal
            className="text-[10px] font-medium tracking-[0.4em] text-gold uppercase"
          >
            Craft
          </p>
          <h2
            data-craft-reveal
            className="mt-4 font-serif text-4xl leading-[1.05] font-light tracking-tight text-foreground md:text-5xl"
          >
            Precision without
            <span className="block text-white/80">performance.</span>
          </h2>
        </div>
        <div className="space-y-5 text-sm leading-relaxed text-muted md:text-base">
          <p data-craft-reveal>
            We polish bridges until they disappear under cuff light. We tune
            escapements until the tick is felt, not heard. CUBHOY is not
            jewelry—it is restraint made mechanical.
          </p>
          <p data-craft-reveal>
            Every case is ceramic-coated steel or 5N rose gold, sealed against
            the elements. Every dial is matte ceramic, laser-etched at
            microscopic depth so time reads clean at a glance—never loud.
          </p>
        </div>
      </div>
    </section>
  );
}

