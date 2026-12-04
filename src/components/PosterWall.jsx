import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { POSTERS } from "@/data/posters";
import { useSite } from "@/lib/store";
import { cn } from "@/lib/utils";

const ROWS = [
  ["p-anthrax-86", "p-blondie-80", "p-jinks-night-04"],
  ["p-deftones-00", "p-iron-maiden-82", "p-archive-print-07"],
  ["p-korn-98", "p-led-zeppelin-71"],
];

const ROW_OFFSET = ["md:pl-[3%]", "md:pr-[4%]", "md:pl-[10%]"];

const LAYOUT = {
  "p-anthrax-86": "z-20 md:w-[30%] md:-rotate-[1.5deg]",
  "p-blondie-80": "z-30 md:w-[26%] md:-ml-[4%] md:mt-[3%] md:rotate-[1deg]",
  "p-jinks-night-04": "z-10 md:w-[24%] md:-ml-[3%] md:mt-[1%] md:-rotate-[0.7deg]",
  "p-deftones-00": "z-10 md:w-[24%] md:rotate-[0.8deg]",
  "p-iron-maiden-82": "z-30 md:w-[30%] md:-ml-[3%] md:mt-[2%] md:-rotate-[0.9deg]",
  "p-archive-print-07": "z-20 md:w-[25%] md:-ml-[4%] md:rotate-[1.1deg]",
  "p-korn-98": "z-20 md:w-[26%] md:-rotate-[0.6deg]",
  "p-led-zeppelin-71": "z-30 md:w-[22%] md:-ml-[3%] md:mt-[5%] md:rotate-[0.9deg]",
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

        <div className="mt-10 space-y-6 md:mt-16 md:space-y-4">
          {ROWS.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className={cn(
                "flex flex-wrap items-start justify-center gap-3 md:flex-nowrap md:gap-0",
                ROW_OFFSET[rowIndex]
              )}
            >
              {row.map((id) => {
                const poster = POSTERS.find((item) => item.id === id);
                if (!poster) return null;
                return (
                  <PosterPiece
                    key={poster.id}
                    poster={poster}
                    className={LAYOUT[poster.id]}
                    onOpen={() => openPoster(poster.id)}
                  />
                );
              })}
            </div>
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
      className={cn("group relative block w-[47%] text-left sm:w-[31%]", className)}
      aria-label={`${poster.title} — ${poster.artist}`}
    >
      <span className="block overflow-hidden shadow-[0_26px_60px_-30px_rgba(0,0,0,0.95)] ring-1 ring-ivory/10 transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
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
      <span className="mt-2 flex items-baseline justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-ivory/35 md:text-[9px]">
        <span className="truncate">{poster.edition}</span>
        <span className="shrink-0">{poster.date}</span>
      </span>
    </button>
  );
}

function DesignedPoster({ poster }) {
  if (poster.tone === "paper") {
    return (
      <span className="paper-sheet torn-edge flex h-full w-full flex-col justify-between p-3 md:p-5">
        <span className="flex items-start justify-between font-mono text-[7px] uppercase tracking-[0.2em] md:text-[8px]">
          <span>JINKS / NIGHT SERIES</span>
          <span>04</span>
        </span>
        <span className="display-xl block text-[clamp(1.5rem,4.2vw,2.6rem)] leading-[0.82]">
          JINKS
          <br />
          NIGHT
          <br />
          04
        </span>
        <span className="block">
          <span className="block h-px w-8 bg-[#17130f]/40" />
          <span className="mt-2 block font-heading text-[7px] uppercase leading-relaxed tracking-[0.2em] md:text-[9px]">
            14 FEB 2026 · BASEMENT
            <br />
            BILKER STRASSE · DÜSSELDORF
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-oxide p-3 text-ivory md:p-5">
      <span className="absolute inset-3 border border-ivory/25" />
      <span className="relative font-mono text-[7px] uppercase tracking-[0.2em] md:text-[8px]">
        PRINT ROOM / No. 7
      </span>
      <span className="relative display-xl block text-[clamp(1.4rem,4vw,2.3rem)] leading-[0.85]">
        PRO
        <br />
        GRES
        <br />
        SIVE
      </span>
      <span className="relative block font-heading text-[7px] uppercase leading-relaxed tracking-[0.2em] md:text-[9px]">
        SIDE LENGTHS · TRACK COUNTS · YEARS
        <br />
        JINKS RECORDS · DÜSSELDORF
      </span>
    </span>
  );
}