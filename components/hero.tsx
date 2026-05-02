"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const floatingElementsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    const floatingEl = floatingElementsRef.current;
    if (!el || !floatingEl) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(
          [
            "[data-hero-line]",
            "[data-hero-sub]",
            "[data-hero-cta]",
            "[data-hero-mark]",
          ],
          { clearProps: "all", opacity: 1, y: 0 },
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      tl.from("[data-hero-mark]", { autoAlpha: 0, y: 10, duration: 1.05 })
        .from(
          "[data-hero-line]",
          { autoAlpha: 0, y: 34, duration: 1.15, stagger: 0.09 },
          "-=0.7",
        )
        .from(
          "[data-hero-sub]",
          { autoAlpha: 0, y: 16, duration: 1.05 },
          "-=0.85",
        )
        .from(
          "[data-hero-meta]",
          { autoAlpha: 0, y: 12, duration: 0.95, stagger: 0.06 },
          "-=0.9",
        )
        .from(
          "[data-hero-cta]",
          { autoAlpha: 0, y: 12, duration: 0.95 },
          "-=0.8",
        )
        .from(
          "[data-hero-visual]",
          { autoAlpha: 0, y: 16, duration: 1.2 },
          "-=1.05",
        );

      gsap.to("[data-hero-inner]", {
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 1.6,
        },
        y: -70,
        scale: 0.985,
        opacity: 0.38,
        ease: "none",
      });

      gsap.to("[data-hero-sweep]", {
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.35,
        },
        xPercent: 18,
        yPercent: -5,
        rotate: 3,
        ease: "none",
      });

      // Floating elements animation
      gsap.to("[data-floating-element]", {
        y: (i) => (i % 2 === 0 ? -15 : 10),
        rotation: (i) => (i % 2 === 0 ? -2 : 3),
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5,
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative flex min-h-[calc(100dvh-5.5rem)] items-center justify-center overflow-hidden px-4 pb-14 sm:px-5 sm:pb-16 md:px-8 md:pb-20"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(196,165,116,0.14),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.04),transparent_45%)]"
        aria-hidden
      />
      <div
        data-hero-sweep
        className="pointer-events-none absolute -left-1/3 top-0 h-[140%] w-[70%] -translate-y-[18%] bg-[linear-gradient(115deg,transparent_18%,rgba(255,255,255,0.04)_32%,rgba(196,165,116,0.07)_40%,transparent_58%)] blur-2xl"
        aria-hidden
      />

      <div
        data-hero-inner
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 text-center md:grid-cols-12 md:gap-12 md:text-left"
      >
        <div className="md:col-span-7 lg:col-span-7">
          <p
            data-hero-mark
            className="mb-6 inline-flex items-center gap-3 text-[10px] font-medium tracking-[0.45em] text-gold uppercase md:text-xs"
          >
            <span className="h-px w-8 bg-gradient-to-r from-gold/80 to-transparent" />
            Geneva · Since 1987
          </p>

          <h1 className="font-serif text-[clamp(2.6rem,10.5vw,6.6rem)] leading-[0.92] font-light tracking-[-0.02em] text-foreground">
            <span className="block" data-hero-line>
              Silence
            </span>
            <span className="block text-white/90" data-hero-line>
              in motion.
            </span>
          </h1>

          <p
            data-hero-sub
            className="mt-7 max-w-xl text-sm leading-relaxed text-muted md:text-base"
          >
            A nocturnal calibre, finished by hand—built to disappear under the
            cuff and reveal itself only when you choose.
          </p>

          <div className="mt-8 flex flex-col gap-3 text-[11px] tracking-[0.26em] text-muted uppercase md:flex-row md:items-center md:gap-6">
            <span data-hero-meta className="inline-flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold/70" />
              72h reserve
            </span>
            <span data-hero-meta className="inline-flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold/70" />
              Ceramic dial
            </span>
            <span data-hero-meta className="inline-flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold/70" />
              Chronometer
            </span>
          </div>

          <div
            data-hero-cta
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:justify-start"
          >
            <a
              href="#collection"
              className="group inline-flex items-center justify-center rounded-full bg-foreground px-8 py-3.5 text-xs font-semibold tracking-[0.22em] text-background uppercase transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              View collection
              <span className="ml-3 inline-block h-px w-6 bg-background/70 transition-all group-hover:w-10" />
            </a>
            <a
              href="#craft"
              className="text-xs font-medium tracking-[0.22em] text-muted uppercase underline-offset-8 transition-colors hover:text-foreground"
            >
              Our philosophy
            </a>
          </div>
        </div>

        <div className="md:col-span-5 lg:col-span-5">
          <div
            data-hero-visual
            className="relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-3xl border border-border bg-surface/40 p-5 text-left sm:max-w-[420px] sm:p-6 md:ml-auto md:max-w-none"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(196,165,116,0.18),transparent_55%)]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -right-20 -bottom-24 h-64 w-64 rounded-full bg-white/5 blur-3xl"
              aria-hidden
            />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <p className="text-[10px] tracking-[0.3em] text-muted uppercase">
                  Signature piece
                </p>
                <p className="text-[10px] tracking-[0.3em] text-gold uppercase">
                  CH–N1
                </p>
              </div>

              <div className="mt-6 grid place-items-center">
                <div className="relative h-[210px] w-[210px] sm:h-[240px] sm:w-[240px] md:h-[280px] md:w-[280px]">
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.12),transparent_55%)]" />
                  <div className="absolute inset-3 rounded-full border border-white/10" />
                  <div className="absolute inset-0 rounded-full border border-gold/25" />
                  <div className="absolute left-1/2 top-1/2 h-24 w-1 -translate-x-1/2 -translate-y-[85%] rounded-full bg-foreground/90" />
                  <div className="absolute left-1/2 top-1/2 h-1 w-24 -translate-x-[5%] -translate-y-1/2 rounded-full bg-gold/80" />
                  <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground shadow-[0_0_0_6px_rgba(255,255,255,0.06)]" />
                </div>
              </div>

              <div className="mt-6 flex items-end justify-between gap-6">
                <div>
                  <p className="font-serif text-2xl font-light tracking-tight text-foreground">
                    Nocturne I
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    Black ceramic. Low-gloss steel.
                  </p>
                </div>
                <a
                  href="#collection"
                  className="shrink-0 rounded-full border border-border bg-white/[0.03] px-4 py-2 text-[10px] font-semibold tracking-[0.22em] text-foreground uppercase transition-colors hover:border-gold/25 hover:text-gold"
                >
                  Explore
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.35em] text-muted uppercase"
        aria-hidden
      >
        <span className="opacity-60">Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-gold/50 to-transparent" />
      </div>

      {/* Floating decorative elements */}
      <div ref={floatingElementsRef} className="pointer-events-none absolute inset-0" aria-hidden>
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            data-floating-element
            className={`absolute rounded-full bg-gold/5 backdrop-blur-sm ${
              i % 2 === 0 
                ? 'w-16 h-16 top-1/4 left-1/4' 
                : 'w-24 h-24 bottom-1/4 right-1/4'
            }`}
            style={{
              transform: `rotate(${i * 45}deg)`,
              animationDelay: `${i * 0.5}s`
            }}
          />
        ))}
        {[1, 2].map((i) => (
          <div
            key={`line-${i}`}
            data-floating-element
            className={`absolute h-px bg-gradient-to-r from-gold/10 to-transparent ${
              i === 1 ? 'w-32 top-1/3 right-1/4 rotate-45' : 'w-24 bottom-1/3 left-1/4 -rotate-45'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

