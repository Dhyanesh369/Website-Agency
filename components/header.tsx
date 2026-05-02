import Link from "next/link";

const links = [
  { href: "#collection", label: "Collection" },
  { href: "#craft", label: "Craft" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="fixed top-0 right-0 left-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4 md:flex-nowrap md:gap-0 md:px-8">
        <Link
          href="/"
          className="font-serif text-lg font-medium tracking-[0.32em] text-foreground sm:text-xl md:text-2xl"
        >
          CUBHOY
        </Link>
        <nav
          className="order-3 flex w-full items-center justify-center gap-5 overflow-x-auto pb-1 text-[10px] font-medium tracking-[0.2em] text-muted uppercase [scrollbar-width:none] md:order-none md:w-auto md:justify-start md:gap-10 md:pb-0 md:text-xs"
          aria-label="Primary"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="shrink-0 transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="#collection"
          className="rounded-full border border-border bg-white/[0.03] px-3.5 py-2 text-[10px] font-medium tracking-[0.18em] text-foreground uppercase backdrop-blur-sm transition-colors hover:border-gold/40 hover:text-gold sm:px-4 md:px-5"
        >
          Discover
        </Link>
      </div>
    </header>
  );
}

