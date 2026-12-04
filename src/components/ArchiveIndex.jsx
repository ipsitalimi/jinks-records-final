import { Link } from "@tanstack/react-router";

export function ArchiveIndex() {
  return (
    <section id="archive" className="border-t border-ivory/10 bg-[#0d0d0d]">
      <div className="mx-auto max-w-[1600px] px-4 py-14 md:px-8 md:py-20">
        <div className="flex items-center gap-3">
          <span className="meta text-ivory/40">THE JINKS INDEX / VOL. 01</span>
          <span className="h-px w-10 bg-ivory/20" />
          <span className="meta text-ivory/25">SECTION 03</span>
        </div>

        <div className="mt-6 grid gap-8 md:grid-cols-[1.15fr_1fr] md:items-end md:gap-16">
          <h2 className="display-xl text-[clamp(2.6rem,7.5vw,5.5rem)] text-ivory">The Archive</h2>
          <div className="md:pb-2">
            <p className="max-w-[34ch] font-display text-[clamp(1.2rem,2.1vw,1.6rem)] leading-[1.2] text-ivory/85">
              A living index of the music that stays with us.
            </p>
            <p className="mt-3 max-w-[46ch] font-body text-[13px] leading-relaxed text-ivory/45">
              Artists, records, genres, scenes and the stories behind them. An ever-growing
              collection of sounds, histories and things worth looking back on.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-ivory/15 pt-5 md:mt-14 md:flex-row md:items-center md:justify-between">
          <p className="meta text-ivory/35">
            ARTISTS · ALBUMS · GENRES · SCENES · LABELS · MUSIC HISTORY
          </p>
          <Link
            to="/archive"
            className="link-underline w-fit font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/70 transition-colors hover:text-amber"
          >
            EXPLORE THE ARCHIVE →
          </Link>
        </div>
      </div>
    </section>
  );
}