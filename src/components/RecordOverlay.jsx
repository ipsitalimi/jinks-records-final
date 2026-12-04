import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { RECORDS } from "@/data/records";
import { formatPrice, useSite } from "@/lib/store";

export function RecordOverlay() {
  const { activeRecord, closeRecord, openRecord, add, openBag, bag } = useSite();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setAdded(false);
  }, [activeRecord?.id]);

  useEffect(() => {
    if (!activeRecord) return;
    const onKey = (event) => {
      if (event.key === "Escape") closeRecord();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeRecord, closeRecord]);

  if (!activeRecord) return null;

  const line = bag.find((item) => item.id === activeRecord.id);
  const related = RECORDS.filter(
    (record) =>
      record.id !== activeRecord.id &&
      (record.genre === activeRecord.genre || record.artist === activeRecord.artist)
  ).slice(0, 3);
  const fallback = RECORDS.filter((record) => record.id !== activeRecord.id).slice(0, 3);
  const alsoInCrate = related.length ? related : fallback;

  const handleAdd = () => {
    add(activeRecord.id);
    setAdded(true);
  };

  return (
    <div className="fixed inset-0 z-[88]">
      <div
        className="absolute inset-0 bg-black/75 animate-[jinks-fade_250ms_ease-out]"
        onClick={closeRecord}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`${activeRecord.artist} — ${activeRecord.title}`}
        className="absolute inset-y-0 right-0 flex w-full max-w-[620px] flex-col border-l border-ivory/15 bg-[#0b0b0b] animate-[jinks-in-right_420ms_cubic-bezier(.2,.7,.2,1)]"
      >
        <div className="flex items-center justify-between border-b border-ivory/15 px-5 py-4">
          <span className="meta text-ivory/40">Archive drawer · {activeRecord.cat}</span>
          <button
            type="button"
            onClick={closeRecord}
            aria-label="Close"
            className="flex items-center gap-2 border border-ivory/20 px-2 py-1.5 text-ivory/70 transition-colors hover:border-ivory/40 hover:text-ivory"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.4} />
            <span className="font-heading text-[9px] uppercase tracking-[0.24em]">Close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="bg-[#080808] px-6 py-7 md:px-10 md:py-9">
            <div
              className="mx-auto w-full max-w-[300px] ring-1 ring-ivory/10"
              style={{ aspectRatio: String(activeRecord.ratio) }}
            >
              {activeRecord.image ? (
                <Image
                  src={activeRecord.image}
                  alt={`${activeRecord.artist} — ${activeRecord.title}`}
                  fittingType="fit"
                  className="h-full w-full"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between bg-[#121110] p-4">
                  <span className="meta text-ivory/30">{activeRecord.cat}</span>
                  <span className="block">
                    <span className="block font-heading text-[9px] uppercase tracking-[0.28em] text-oxide-bright/80">
                      Awaiting scan
                    </span>
                    <span className="mt-2 block font-display text-2xl leading-none text-ivory/85">
                      {activeRecord.title}
                    </span>
                  </span>
                  <span className="meta text-ivory/25">Sleeve pending</span>
                </div>
              )}
            </div>
          </div>

          <div className="px-5 py-6 md:px-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-[clamp(1.9rem,5vw,2.6rem)] leading-none text-ivory">
                  {activeRecord.title}
                </h2>
                <p className="mt-2 font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/50">
                  {activeRecord.artist}
                </p>
              </div>
              <span className="whitespace-nowrap font-display text-2xl text-ivory/70">
                {formatPrice(activeRecord.price)}
              </span>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-ivory/10 py-4">
              <div>
                <dt className="meta text-ivory/30">Released</dt>
                <dd className="mt-1 font-heading text-[12px] uppercase tracking-[0.18em] text-ivory/75">
                  {activeRecord.year}
                </dd>
              </div>
              <div>
                <dt className="meta text-ivory/30">Genre</dt>
                <dd className="mt-1 font-heading text-[12px] uppercase tracking-[0.18em] text-ivory/75">
                  {activeRecord.genre}
                </dd>
              </div>
              <div>
                <dt className="meta text-ivory/30">Format</dt>
                <dd className="mt-1 font-heading text-[12px] uppercase tracking-[0.18em] text-ivory/75">
                  {activeRecord.format}
                </dd>
              </div>
              <div>
                <dt className="meta text-ivory/30">Condition</dt>
                <dd className="mt-1 font-heading text-[12px] uppercase tracking-[0.18em] text-ivory/75">
                  {activeRecord.condition}
                </dd>
              </div>
            </dl>

            <p className="mt-5 font-body text-[15px] leading-[1.75] text-ivory/70">
              {activeRecord.note}
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={handleAdd}
                className="w-full bg-oxide px-5 py-4 font-heading text-[11px] uppercase tracking-[0.3em] text-ivory transition-colors hover:bg-oxide-bright"
              >
                {added ? "Added to bag" : line ? `Add another · ${line.qty} in bag` : "Add to bag"}
              </button>
              <button
                type="button"
                onClick={() => {
                  closeRecord();
                  openBag();
                }}
                className="mt-3 w-full border border-ivory/20 px-5 py-3 font-heading text-[10px] uppercase tracking-[0.3em] text-ivory/60 transition-colors hover:border-ivory/40 hover:text-ivory"
              >
                View bag
              </button>
              <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-ivory/25">
                Prototype catalogue — no live checkout
              </p>
            </div>

            <div className="mt-8 border-t border-ivory/10 pt-5">
              <h3 className="meta text-ivory/30">Also in this crate</h3>
              <ul className="mt-3">
                {alsoInCrate.map((record) => (
                  <li key={record.id}>
                    <button
                      type="button"
                      onClick={() => openRecord(record.id)}
                      className="group flex w-full items-baseline justify-between gap-4 border-b border-ivory/10 py-3 text-left"
                    >
                      <span>
                        <span className="block font-heading text-[9px] uppercase tracking-[0.24em] text-ivory/35">
                          {record.artist}
                        </span>
                        <span className="mt-0.5 block font-display text-lg leading-none text-ivory/80 transition-colors group-hover:text-amber">
                          {record.title}
                        </span>
                      </span>
                      <span className="meta text-ivory/30">{formatPrice(record.price)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}