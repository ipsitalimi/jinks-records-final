import { Link } from "@tanstack/react-router";

export function AboutStatement() {
  return (
    <section id="about" className="relative overflow-hidden border-t border-ivory/10 bg-[#0a0a0a]">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-16 md:grid-cols-[1.1fr_1fr] md:gap-20 md:px-8 md:py-24">
        <div>
          <div className="flex items-center gap-3">
            <span className="meta text-ivory/40">SECTION 04</span>
            <span className="h-px w-10 bg-ivory/20" />
            <span className="meta text-ivory/40">ABOUT</span>
          </div>
          <h2 className="display-xl mt-5 text-[clamp(2.2rem,6vw,4.2rem)] text-ivory">
            Not everything worth keeping is new.
          </h2>
        </div>

        <div className="max-w-[48ch] border-l border-ivory/15 pl-5 md:pl-8">
          <p className="font-body text-[16px] leading-[1.8] text-ivory/65">
            JINKS RECORDS is an independent space for records, print, and the music that refuses to
            disappear.
          </p>
          <p className="mt-4 font-body text-[16px] leading-[1.8] text-ivory/65">
            Rock. Alternative. Progressive. And everything in between.
          </p>
          <p className="mt-6 font-display text-2xl leading-snug text-ivory md:text-3xl">
            Collected, played, remembered.
          </p>
          <div className="mt-7 border-t border-ivory/10 pt-5">
            <Link
              to="/about"
              className="link-underline font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/70 transition-colors hover:text-amber"
            >
              The longer note →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}