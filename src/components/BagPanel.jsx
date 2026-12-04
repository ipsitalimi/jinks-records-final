import { useEffect } from "react";
import { Minus, Plus, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { recordsById } from "@/data/records";
import { FEATURED } from "@/data/featured";

const featuredById = Object.fromEntries(FEATURED.map((record) => [record.id, record]));
const productById = (id) => recordsById[id] ?? featuredById[id];
import { formatPrice, useSite } from "@/lib/store";

export function BagPanel() {
  const { bagOpen, closeBag, bag, setQty, remove, subtotal, count, openRecord } = useSite();

  useEffect(() => {
    if (!bagOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") closeBag();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [bagOpen, closeBag]);

  if (!bagOpen) return null;

  return (
    <div className="fixed inset-0 z-[89]">
      <div
        className="absolute inset-0 bg-black/75 animate-[jinks-fade_250ms_ease-out]"
        onClick={closeBag}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Bag"
        className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-ivory/15 bg-[#0b0b0b] animate-[jinks-in-right_400ms_cubic-bezier(.2,.7,.2,1)]"
      >
        <div className="flex items-center justify-between border-b border-ivory/15 px-5 py-4">
          <div className="flex items-baseline gap-3">
            <h2 className="font-display text-2xl leading-none text-ivory">Bag</h2>
            <span className="meta text-ivory/35">
              {count} {count === 1 ? "item" : "items"}
            </span>
          </div>
          <button
            type="button"
            onClick={closeBag}
            aria-label="Close bag"
            className="flex items-center gap-2 border border-ivory/20 px-2 py-1.5 text-ivory/70 transition-colors hover:border-ivory/40 hover:text-ivory"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.4} />
            <span className="font-heading text-[9px] uppercase tracking-[0.24em]">Close</span>
          </button>
        </div>

        {bag.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="h-20 w-20 rounded-full border border-ivory/15" />
            <p className="mt-6 font-display text-2xl text-ivory/80">Nothing in the bag yet.</p>
            <p className="mt-2 font-heading text-[11px] uppercase leading-relaxed tracking-[0.18em] text-ivory/40">
              The crate is open. Start with a sleeve.
            </p>
            <button
              type="button"
              onClick={closeBag}
              className="mt-7 border border-ivory/25 px-5 py-3 font-heading text-[10px] uppercase tracking-[0.28em] text-ivory/75 transition-colors hover:border-ivory/50 hover:text-ivory"
            >
              Continue browsing
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5">
              <ul>
                {bag.map((line) => {
                  const record = productById(line.id);
                  if (!record) return null;
                  return (
                    <li key={line.id} className="flex gap-4 border-b border-ivory/10 py-4">
                      <button
                        type="button"
                        onClick={() => {
                          if (!recordsById[record.id]) return;
                          closeBag();
                          openRecord(record.id);
                        }}
                        disabled={!recordsById[record.id]}
                        className="h-[86px] w-[62px] shrink-0 overflow-hidden bg-[#111] ring-1 ring-ivory/10 disabled:cursor-default"
                        style={{ aspectRatio: "auto" }}
                        aria-label={`Open ${record.title}`}
                      >
                        {record.image ? (
                          <Image
                            src={record.image}
                            alt={record.title}
                            fittingType="fit"
                            className="h-full w-full"
                          />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center bg-[#141210] px-1 text-center font-mono text-[7px] uppercase leading-tight tracking-[0.1em] text-ivory/35">
                            {record.title}
                          </span>
                        )}
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-heading text-[9px] uppercase tracking-[0.24em] text-ivory/35">
                              {record.artist}
                            </p>
                            <p className="mt-0.5 truncate font-display text-lg leading-tight text-ivory/90">
                              {record.title}
                            </p>
                            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ivory/25">
                              {record.cat} · {record.format}
                            </p>
                          </div>
                          <span className="whitespace-nowrap font-display text-base text-ivory/70">
                            {formatPrice(record.price * line.qty)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center border border-ivory/20">
                            <button
                              type="button"
                              onClick={() => setQty(record.id, line.qty - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center text-ivory/60 transition-colors hover:bg-ivory/10 hover:text-ivory"
                            >
                              <Minus className="h-3 w-3" strokeWidth={1.6} />
                            </button>
                            <span className="w-7 text-center font-mono text-[11px] text-ivory/80">
                              {line.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQty(record.id, line.qty + 1)}
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center text-ivory/60 transition-colors hover:bg-ivory/10 hover:text-ivory"
                            >
                              <Plus className="h-3 w-3" strokeWidth={1.6} />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(record.id)}
                            className="font-heading text-[9px] uppercase tracking-[0.24em] text-ivory/30 transition-colors hover:text-oxide-bright"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-ivory/15 px-5 py-5">
              <div className="flex items-baseline justify-between">
                <span className="meta text-ivory/40">Subtotal</span>
                <span className="font-display text-3xl text-ivory">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ivory/25">
                Shipping and tax calculated in the shop
              </p>
              <div className="mt-4 bg-oxide px-5 py-4 text-center font-heading text-[11px] uppercase tracking-[0.3em] text-ivory">
                Checkout not enabled in this prototype
              </div>
              <button
                type="button"
                onClick={closeBag}
                className="mt-3 w-full border border-ivory/20 px-5 py-3 font-heading text-[10px] uppercase tracking-[0.28em] text-ivory/60 transition-colors hover:border-ivory/40 hover:text-ivory"
              >
                Continue browsing
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}