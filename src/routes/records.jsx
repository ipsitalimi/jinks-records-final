import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { RECORDS } from "@/data/records";
import { formatPrice, useSite } from "@/lib/store";

export const Route = createFileRoute("/records")({
  head: () => ({
    meta: [
      { title: "Records — JINKS RECORDS" },
      {
        name: "description",
        content:
          "The JINKS RECORDS catalogue: rock, alternative and progressive sleeves from the crate, listed with notes and years.",
      },
    ],
  }),
  component: RecordsPage,
});

function RecordsPage() {
  const { openRecord, add, openSearch } = useSite();

  return (
    <div className="relative isolate min-h-screen bg-[#0d0d0d] pb-16 pt-24 md:pb-24 md:pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-center bg-no-repeat [background-size:auto_100vh] md:[background-size:cover]"
        style={{ backgroundImage: "url('/images/records-plaid-bg.webp')" }}
      />
      <div className="relative z-10 mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="flex flex-col gap-6 border-b border-ivory/20 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="meta text-ivory/40">Catalogue</span>
              <span className="h-px w-10 bg-ivory/20" />
              <span className="meta text-ivory/40">{RECORDS.length} sleeves</span>
            </div>
            <h1 className="display-xl mt-4 text-[clamp(2.6rem,8vw,5.5rem)] text-ivory">Records</h1>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="max-w-[42ch] font-heading text-[11px] uppercase leading-relaxed tracking-[0.18em] text-ivory/45 md:text-right">
              The shop floor, listed. Open a title for the notes and where it sits in the story.
              Prices are illustrative — nothing is charged in this prototype.
            </p>
            <button
              type="button"
              onClick={openSearch}
              className="border border-ivory/20 px-4 py-2 font-heading text-[10px] uppercase tracking-[0.24em] text-ivory/60 transition-colors hover:border-ivory/40 hover:text-ivory"
            >
              Search the catalogue
            </button>
          </div>
        </div>

        <ul className="mt-2">
          {RECORDS.map((record) => (
            <li key={record.id} className="group border-b border-ivory/10">
              <div className="grid grid-cols-[54px_1fr_auto] items-center gap-4 py-4 md:grid-cols-[76px_1fr_170px_120px_180px] md:gap-6">
                <button
                  type="button"
                  onClick={() => openRecord(record.id)}
                  aria-label={`Open ${record.title}`}
                  className="h-[72px] w-[54px] overflow-hidden bg-[#111] ring-1 ring-ivory/10 md:h-[100px] md:w-[76px]"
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

                <button
                  type="button"
                  onClick={() => openRecord(record.id)}
                  className="min-w-0 text-left"
                >
                  <span className="block font-heading text-[9px] uppercase tracking-[0.26em] text-ivory/35">
                    {record.cat} · {record.artist}
                  </span>
                  <span className="mt-1 block truncate font-display text-[clamp(1.35rem,3.4vw,2rem)] leading-none text-ivory/90 transition-colors group-hover:text-amber">
                    {record.title}
                  </span>
                  <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.14em] text-ivory/30 md:hidden">
                    {record.year} · {record.genre}
                  </span>
                </button>

                <span className="hidden meta text-ivory/35 md:block">
                  {record.year} · {record.genre}
                </span>
                <span className="hidden meta text-ivory/25 md:block">{record.condition}</span>

                <div className="flex items-center justify-end gap-3 md:gap-4">
                  <span className="font-display text-lg text-ivory/75 md:text-xl">
                    {formatPrice(record.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => add(record.id)}
                    className="border border-ivory/25 px-2.5 py-1.5 font-heading text-[9px] uppercase tracking-[0.2em] text-ivory/70 transition-colors hover:border-oxide-bright hover:bg-oxide hover:text-ivory"
                  >
                    Add
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}