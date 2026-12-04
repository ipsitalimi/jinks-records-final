import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { ASSETS } from "@/data/assets";

const INDEX_LINKS = [
  { label: "Records", to: "/records" },
  { label: "Posters", to: "/posters" },
  { label: "Archive", to: "/archive" },
  { label: "About", to: "/about" },
];

const ELSEWHERE = [
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "Discogs", href: "https://www.discogs.com" },
  { label: "Bandcamp", href: "https://bandcamp.com" },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-ivory/15 bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 border-b border-ivory/10 py-7 md:grid-cols-[1.6fr_1fr_1fr] md:gap-16 md:py-20">
          <div className="col-span-2 flex items-center gap-4 md:col-span-1 md:block">
            <div className="h-16 w-[92px] shrink-0 md:h-28 md:w-[168px]">
              <Image
                src={ASSETS.wordmark}
                originWidth={1536}
                originHeight={1024}
                fittingType="fit"
                alt="JINKS RECORDS"
                className="h-full w-full opacity-90"
              />
            </div>
            <p className="max-w-[28ch] font-heading text-[9px] uppercase leading-[1.65] tracking-[0.13em] text-ivory/45 md:mt-6 md:text-sm md:leading-relaxed md:tracking-[0.16em]">
              An independent space for records, print, and the music that refuses to disappear.
            </p>
          </div>

          <div>
            <h2 className="meta text-ivory/30">Index</h2>
            <ul className="mt-2.5 space-y-1.5 md:mt-4 md:space-y-2.5">
              {INDEX_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="link-underline font-heading text-[10px] uppercase tracking-[0.2em] text-ivory/65 transition-colors hover:text-amber md:text-[12px] md:tracking-[0.24em]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="meta text-ivory/30">Elsewhere</h2>
            <ul className="mt-4 space-y-2.5">
              {ELSEWHERE.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-underline font-heading text-[12px] uppercase tracking-[0.24em] text-ivory/65 transition-colors hover:text-amber"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-ivory/35 md:mt-6 md:text-[10px] md:tracking-[0.18em]">
              DÜSSELDORF · DE
              <br />
              51.2277° N, 6.7735° E
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 py-4 font-mono text-[8px] uppercase tracking-[0.12em] text-ivory/30 md:flex-row md:items-center md:justify-between md:gap-2 md:py-5 md:text-[10px] md:tracking-[0.18em]">
          <span>© 2026 JINKS RECORDS</span>
          <span>Catalogue prototype — no live checkout</span>
          <span>A new venture, taking shape</span>
        </div>
      </div>
    </footer>
  );
}