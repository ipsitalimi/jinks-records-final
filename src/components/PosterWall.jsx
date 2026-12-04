import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { POSTERS } from "@/data/posters";
import { useSite } from "@/lib/store";
import { cn } from "@/lib/utils";

const LAYOUT = {
  "p-anthrax-86": "col-span-2 md:col-span-3",
  "p-blondie-80": "col-span-1 md:col-span-3",
  "p-jinks-night-04": "col-span-1 md:col-span-2",
  "p-deftones-00": "col-span-1 md:col-span-3",
  "p-iron-maiden-82": "col-span-2 md:col-span-3",
  "p-archive-print-07": "col-span-1 md:col-span-2",
  "p-korn-98": "col-span-2 md:col-span-3",
  "p-led-zeppelin-71": "col-span-2 md:col-span-3",
};

export function PosterWall({ withHeader = true }) {
  const { openPoster } = useSite();

  return (
    <section id="posters" className="relative border-t border-ivory/10 bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1600px] px-4 py-16 md:px-8 md:py-24">
        {withHeader ? (
          <div className="flex flex-col gap-6 border-b border-ivory/15 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="meta text-ivory/40">SECTION 02</span>
                <span className="h-px w-10 bg-ivory/20" />
                <span className="meta text-ivory/40">PRINT ROOM</span>
              </div>
              <h2 className="display-xl mt-4 text-[clamp(2.6rem,7.5vw,5.5rem)] text-ivory">
                Off the Shelf
              </h2>
            </div>
            <p className="max-w-[36ch] font-heading text-[11px] uppercase leading-relaxed tracking-[0.18em] text-ivory/45 md:text-right">
              Decades of stapled paper, rebuilt in the order it came off the wall. Some of these
              sheets were recovered; the two house designs were printed for this archive.
            </p>
          </div>
        ) : null}

        <div className="mt-8 grid grid-cols-4 items-start gap-x-2 gap-y-5 sm:gap-x-3 sm:gap-y-6 md:mt-16 md:grid-cols-12 md:gap-x-4 md:gap-y-8">
          {POSTERS.map((poster) => (
            <PosterPiece
              key={poster.id}
              poster={poster}
              className={LAYOUT[poster.id] || "col-span-1 md:col-span-3"}
              onOpen={() => openPoster(poster.id)}
            />
          ))}
        </div>

        {withHeader ? (
          <div className="mt-12 flex flex-col gap-4 border-t border-ivory/10 pt-5 md:flex-row md:items-center md:justify-between">
            <span className="meta text-ivory/30">
              Recovered sheets + house designs · Düsseldorf print room
            </span>
            <Link
              to="/posters"
              className="link-underline w-fit font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/70 transition-colors hover:text-amber"
            >
              Every poster →
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function PosterPiece({ poster, className, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn("group relative block min-w-0 text-left", className)}
      aria-label={`${poster.title} — ${poster.artist}`}
    >
      <span className="block overflow-hidden ring-1 ring-ivory/10 transition-transform duration-500 ease-out group-hover:-translate-y-1 shadow-[0_18px_42px_-28px_rgba(0,0,0,0.9)]">
        <span className="block w-full" style={{ aspectRatio: String(poster.ratio) }}>
          {poster.image ? (
            <Image
              src={poster.image}
              alt={`${poster.title} — ${poster.artist}`}
              fittingType="fit"
              className="h-full w-full"
            />
          ) : (
            <DesignedPoster poster={poster} />
          )}
        </span>
      </span>
      <span className="mt-1.5 flex min-w-0 items-baseline justify-between gap-1 font-mono text-[7px] uppercase tracking-[0.1em] text-ivory/35 sm:mt-2 sm:text-[8px] sm:tracking-[0.14em] md:text-[9px]">
        <span className="truncate">{poster.edition}</span>
        <span className="shrink-0">{poster.date}</span>
      </span>
    </button>
  );
}

function DesignedPoster({ poster }) {
  if (poster.tone === "paper") {
    return (
      <span className="paper-sheet torn-edge flex h-full w-full flex-col justify-between p-2 sm:p-3 md:p-5">
        <span className="flex items-start justify-between font-mono text-[6px] uppercase tracking-[0.15em] sm:text-[7px] md:text-[8px] md:tracking-[0.2em]">
          <span>JINKS / NIGHT SERIES</span>
          <span>04</span>
        </span>
        <span className="display-xl block text-[clamp(1.1rem,4.2vw,2.6rem)] leading-[0.82]">
          JINKS
          <br />
          NIGHT
          <br />
          04
        </span>
        <span className="block">
          <span className="block h-px w-8 bg-[#17130f]/40" />
          <span className="mt-2 block font-heading text-[6px] uppercase leading-relaxed tracking-[0.12em] sm:text-[7px] md:text-[9px] md:tracking-[0.2em]">
            14 FEB 2026 · BASEMENT
            <br />
            BILKER STRASSE · DÜSSELDORF
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-oxide p-2 text-ivory sm:p-3 md:p-5">
      <span className="absolute inset-2 border border-ivory/25 sm:inset-3" />
      <span className="relative font-mono text-[6px] uppercase tracking-[0.15em] sm:text-[7px] md:text-[8px] md:tracking-[0.2em]">
        PRINT ROOM / No. 7
      </span>
      <span className="relative display-xl block text-[clamp(1rem,4vw,2.3rem)] leading-[0.85]">
        PRO
        <br />
        GRES
        <br />
        SIVE
      </span>
      <span className="relative block font-heading text-[6px] uppercase leading-relaxed tracking-[0.12em] sm:text-[7px] md:text-[9px] md:tracking-[0.2em]">
        SIDE LENGTHS · TRACK COUNTS · YEARS
        <br />
        JINKS RECORDS · DÜSSELDORF
      </span>
    </span>
  );
}
