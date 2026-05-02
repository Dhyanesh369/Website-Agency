import Link from "next/link";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-border bg-surface/30 px-4 py-14 sm:px-5 sm:py-16 md:px-8 md:py-18 lg:py-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-2xl tracking-[0.3em] text-foreground">
            CUBHOY
          </p>
          <p className="mt-3 max-w-sm text-sm text-muted">
            Private appointments in Geneva, New York, and Tokyo. By request
            only.
          </p>
        </div>
        <div className="flex flex-col gap-6 text-sm text-muted md:flex-row md:items-center md:gap-12">
          <Link
            href="mailto:atelier@cubhoy.com"
            className="transition-colors hover:text-foreground"
          >
            atelier@cubhoy.com
          </Link>
          <span className="hidden md:inline text-border">|</span>
          <p className="text-xs tracking-[0.2em] uppercase">
            © {new Date().getFullYear()} CUBHOY SA
          </p>
        </div>
      </div>
    </footer>
  );
}

