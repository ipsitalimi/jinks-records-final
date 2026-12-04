import { useEffect } from "react";
import { X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { formatPrice, useSite } from "@/lib/store";

export function PosterOverlay() {
  const { activePoster, closePoster } = useSite();

  useEffect(() => {
    if (!activePoster) return;
    const onKey = (event) => {
      if (event.key === "Escape") closePoster();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [activePoster, closePoster]);

  if (!activePoster) return null;

  return (
    <div className="fixed inset-0 z-[88] overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/80 animate-[jinks-fade_250ms_ease-out]"
        onClick={closePoster}
      />
      <div className="relative mx-auto my-5 w-[calc(100%-2rem)] max-w-[980px] border border-ivory/15 bg-[#0b0b0b] animate-[jinks-in-up_420ms_cubic-bezier(.2,.7,.2,1)] md:my-12">
        <div className="flex items-center justify-between border-b border-ivory/15 px-4 py-3 md:px-6">
          <span className="meta text-ivory/40">{activePoster.edition}</span>
          <button
            type="button"
            onClick={closePoster}
            aria-label="Close poster"
            className="flex items-center gap-2 border border-ivory/20 px-2 py-1.5 text-ivory/70 transition-colors hover:border-ivory/40 hover:text-ivory"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.4} />
            <span className="font-heading text-[9px] uppercase tracking-[0.24em]">Close</span>
          </button>
        </div>

        <div className="grid md:grid-cols-[1.05fr_1fr]">
          <div className="bg-[#070707] p-5 md:p-8">
            <div
              className="mx-auto w-full max-w-[360px] ring-1 ring-ivory/10"
              style={{ aspectRatio: String(activePoster.ratio) }}
            >
              {activePoster.image ? (
                <Image
                  src={activePoster.image}
                  alt={`${activePoster.title} — ${activePoster.artist}`}
                  fittingType="fit"
                  className="h-full w-full"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between bg-oxide p-5 text-ivory">
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ivory/70">
                    JINKS / HOUSE DESIGN
                  </span>
                  <span className="display-xl block text-[clamp(2rem,6vw,3rem)]">
                    {activePoster.title}
                  </span>
                  <span className="font-heading text-[10px] uppercase tracking-[0.24em] text-ivory/80">
                    {activePoster.date} · {activePoster.city}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="px-5 py-6 md:px-8 md:py-8">
            <span className="meta text-ivory/35">{activePoster.artist}</span>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,5vw,2.7rem)] leading-[0.95] text-ivory">
              {activePoster.title}
            </h2>

            <dl className="mt-6 space-y-3 border-y border-ivory/10 py-4">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="meta text-ivory/30">Date</dt>
                <dd className="font-heading text-[12px] uppercase tracking-[0.18em] text-ivory/75">
                  {activePoster.date}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="meta text-ivory/30">Venue</dt>
                <dd className="text-right font-heading text-[12px] uppercase tracking-[0.18em] text-ivory/75">
                  {activePoster.venue}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="meta text-ivory/30">City</dt>
                <dd className="font-heading text-[12px] uppercase tracking-[0.18em] text-ivory/75">
                  {activePoster.city}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="meta text-ivory/30">Size</dt>
                <dd className="font-heading text-[12px] uppercase tracking-[0.18em] text-ivory/75">
                  {activePoster.size}
                </dd>
              </div>
            </dl>

            <p className="mt-5 font-body text-[15px] leading-[1.75] text-ivory/70">
              {activePoster.note}
            </p>

            <div className="mt-6 flex items-baseline justify-between border-t border-ivory/10 pt-5">
              <span className="meta text-ivory/30">Print · illustrative price</span>
              <span className="font-display text-2xl text-ivory/80">
                {formatPrice(activePoster.price)}
              </span>
            </div>
            <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-ivory/25">
              Prints are not sold through this prototype. Enquire in the shop.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}