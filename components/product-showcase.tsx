"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    name: "Nocturne I",
    ref: "CH-N1",
    spec: "40mm · Black ceramic · 72h reserve",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900&q=80",
  },
  {
    name: "Aube Royale",
    ref: "CH-AR8",
    spec: "38mm · 5N rose gold · Moon phase",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=900&q=80",
  },
  {
    name: "Calibre Ø",
    ref: "CH-C0",
    spec: "42mm · Titanium · Chronometer",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=900&q=80",
  },
];

export function ProductShowcase() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-product-card]", { clearProps: "all", opacity: 1, y: 0 });
        return;
      }

      gsap.from("[data-product-header]", {
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
        autoAlpha: 0,
        y: 18,
        duration: 1.1,
        ease: "power2.out",
      });

      gsap.utils.toArray<HTMLElement>("[data-product-card]").forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
          autoAlpha: 0,
          y: 24,
          duration: 1.15,
          delay: i * 0.03,
          ease: "power2.out",
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="collection"
      className="px-4 py-20 sm:px-5 sm:py-24 md:px-8 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div data-product-header className="mb-14 md:mb-18 lg:mb-20">
          <p className="text-[10px] font-medium tracking-[0.4em] text-gold uppercase">
            Collection
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light tracking-tight text-foreground md:text-5xl">
            Instruments for evening.
          </h2>
          <p className="mt-4 max-w-xl text-sm text-muted md:text-base">
            Three signatures. One philosophy: depth over decoration.
          </p>
        </div>

        <div className="grid gap-7 sm:gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
          {products.map((p) => (
            <article
              key={p.ref}
              data-product-card
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/40 transition-colors hover:border-gold/25"
            >
              <a
                href={p.href}
                className="relative block aspect-[4/5] overflow-hidden"
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </a>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <p className="text-[10px] tracking-[0.25em] text-gold-dim uppercase">
                  {p.ref}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-light text-foreground">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm text-muted">{p.spec}</p>
                <a
                  href={p.href}
                  className="mt-7 inline-flex w-fit items-center text-[10px] font-semibold tracking-[0.22em] text-foreground uppercase underline-offset-8 transition-colors group-hover:text-gold"
                >
                  Configure
                  <span className="ml-2 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

