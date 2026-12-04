import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { ASSETS } from "@/data/assets";
import { useSite } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "RECORDS", to: "/records", index: "01" },
  { label: "POSTERS", to: "/posters", index: "02" },
  { label: "ARCHIVE", to: "/archive", index: "03" },
  { label: "ABOUT", to: "/about", index: "04" },
];

export function SiteHeader() {
  const { count, openBag, openSearch } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const paddedCount = String(count).padStart(2, "0");

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-colors duration-500",
          scrolled || menuOpen
            ? "bg-ink/95 supports-[backdrop-filter]:bg-ink/85 supports-[backdrop-filter]:backdrop-blur-sm"
            : "bg-gradient-to-b from-black/70 via-black/25 to-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-6 px-4 md:h-[76px] md:px-8">
          <Link to="/" className="shrink-0" aria-label="JINKS RECORDS — home">
            <span className="block h-12 w-[72px] opacity-90 transition-opacity duration-300 hover:opacity-100 md:h-[54px] md:w-[81px]">
              <Image
                src={ASSETS.wordmark}
                originWidth={1536}
                originHeight={1024}
                fittingType="fit"
                alt="JINKS RECORDS"
                className="h-full w-full"
              />
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "link-underline pb-1 font-heading text-[11px] uppercase tracking-[0.3em] transition-colors",
                  pathname === item.to ? "text-ivory" : "text-ivory/60 hover:text-ivory"
                )}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={openSearch}
              className="link-underline pb-1 font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/60 transition-colors hover:text-ivory"
            >
              SEARCH
            </button>
            <button
              type="button"
              onClick={openBag}
              className="group flex items-baseline gap-1.5 font-heading text-[11px] uppercase tracking-[0.3em] text-ivory transition-colors hover:text-amber"
            >
              BAG
              <span className="font-mono text-[10px] tracking-[0.1em] text-ivory/50 group-hover:text-amber/80">
                ({paddedCount})
              </span>
            </button>
          </nav>

          <div className="flex items-center gap-4 md:hidden">
            <button
              type="button"
              onClick={openBag}
              className="flex items-baseline gap-1 font-heading text-[10px] uppercase tracking-[0.26em] text-ivory"
            >
              BAG
              <span className="font-mono text-[9px] tracking-[0.1em] text-ivory/50">({paddedCount})</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex items-center gap-2 border border-ivory/20 px-2.5 py-2 text-ivory/80 transition-colors hover:border-ivory/40 hover:text-ivory"
            >
              <Menu className="h-4 w-4" strokeWidth={1.4} />
              <span className="font-heading text-[10px] uppercase tracking-[0.26em]">MENU</span>
            </button>
          </div>
        </div>
        <div className="h-px w-full bg-ivory/15" />
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[85] flex flex-col bg-[#0b0b0b] transition-[opacity,transform] duration-500 md:hidden",
          menuOpen
            ? "visible pointer-events-auto opacity-100"
            : "invisible pointer-events-none translate-y-2 opacity-0"
        )}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-16 items-center justify-between px-4">
          <span className="block h-12 w-[72px]">
            <Image
              src={ASSETS.wordmark}
              originWidth={1536}
              originHeight={1024}
              fittingType="fit"
              alt="JINKS RECORDS"
              className="h-full w-full"
            />
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="flex items-center gap-2 border border-ivory/20 px-2.5 py-2 text-ivory/80"
          >
            <X className="h-4 w-4" strokeWidth={1.4} />
            <span className="font-heading text-[10px] uppercase tracking-[0.26em]">CLOSE</span>
          </button>
        </div>
        <div className="h-px w-full bg-ivory/15" />

        <nav className="flex flex-1 flex-col justify-center px-4" aria-label="Mobile">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="group flex items-baseline gap-4 border-b border-ivory/10 py-4"
            >
              <span className="meta w-6 shrink-0 text-ivory/35">{item.index}</span>
              <span className="display-xl text-[13vw] text-ivory transition-colors group-hover:text-amber">
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className="border-t border-ivory/15 px-4 py-5">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openSearch();
              }}
              className="font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/70"
            >
              SEARCH
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openBag();
              }}
              className="font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/70"
            >
              BAG ({paddedCount})
            </button>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="meta text-ivory/30">DÜSSELDORF · DE</span>
            <span className="meta text-ivory/30">EST. 2026</span>
          </div>
        </div>
      </div>
    </>
  );
}