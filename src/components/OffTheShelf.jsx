import { Link } from "@tanstack/react-router";
import { RECORDS, recordsById } from "@/data/records";
import { RecordSleeve } from "@/components/RecordSleeve";
import { cn } from "@/lib/utils";

/**
 * A collage, not a grid: four columns of different widths hold sleeves of
 * different sizes, so every tile comes out a different scale while the gap
 * stays a uniform few pixels. Column widths (3 + 4 + 3 + 2 of twelve) and the
 * order below are picked so the columns end at roughly the same height.
 */
const COLLAGE = [
  {
    span: "md:col-span-3",
    items: ["anthrax-spreading-the-disease", "deftones-white-pony", "radiohead-ok-computer"],
  },
  { span: "md:col-span-4", items: ["rolling-stones-some-girls", "pink-floyd-dark-side"] },
  {
    span: "md:col-span-3",
    items: ["blondie-blondie", "korn-follow-the-leader", "pantera-vulgar-display"],
  },
  {
    span: "md:col-span-2",
    items: [
      "iron-maiden-the-number-of-the-beast",
      "the-strokes-is-this-it",
      "alice-in-chains-facelift",
      "led-zeppelin-iv",
    ],
  },
];

export function OffTheShelf() {
  return (
    <section id="crate" className="relative border-t border-ivory/10 bg-[#0d0d0d]">
      <div className="mx-auto max-w-[1600px] px-4 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-6 border-b border-ivory/15 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="meta text-ivory/40">SECTION 01</span>
              <span className="h-px w-10 bg-ivory/20" />
              <span className="meta text-ivory/40">THE WALL</span>
            </div>
            <h2 className="display-xl mt-4 text-[clamp(2.6rem,7.5vw,5.5rem)] text-ivory">
              The Poster Wall
            </h2>
          </div>
          <p className="max-w-[36ch] font-heading text-[11px] uppercase leading-relaxed tracking-[0.18em] text-ivory/45 md:text-right">
            Twelve covers, pinned edge to edge at the size they were printed. Open one for the
            notes, the year, and where it sits in the story.
          </p>
        </div>

        <div className="mt-12 md:mt-20">
          <div className="grid grid-cols-10 items-start gap-1.5 md:hidden">
            {[
              {
                span: "col-span-3",
                items: [
                  "anthrax-spreading-the-disease",
                  "iron-maiden-the-number-of-the-beast",
                  "rolling-stones-some-girls",
                  "pantera-vulgar-display",
                ],
              },
              {
                span: "col-span-4",
                items: [
                  "korn-follow-the-leader",
                  "deftones-white-pony",
                  "radiohead-ok-computer",
                  "alice-in-chains-facelift",
                ],
              },
              {
                span: "col-span-3",
                items: [
                  "blondie-blondie",
                  "led-zeppelin-iv",
                  "the-strokes-is-this-it",
                  "pink-floyd-dark-side",
                ],
              },
            ].map((column, index) => (
              <div key={index} className={cn("flex min-w-0 flex-col gap-1.5", column.span)}>
                {column.items.map((id) => {
                  const record = recordsById[id];
                  if (!record) return null;
                  return <RecordSleeve key={id} record={record} meta={false} />;
                })}
              </div>
            ))}
          </div>

          <div className="mx-auto hidden max-w-[1240px] grid-cols-12 items-start gap-1.5 md:grid">
            {COLLAGE.map((column, columnIndex) => (
              <div key={columnIndex} className={cn("flex flex-col gap-1.5", column.span)}>
                {column.items.map((id) => {
                  const record = recordsById[id];
                  if (!record) return null;
                  return <RecordSleeve key={id} record={record} meta={false} />;
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-5 md:mt-24 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="meta text-ivory/35">
              {RECORDS.length} sleeves · rock / alternative / progressive
            </span>
            <span className="meta text-ivory/25">Prices in EUR</span>
          </div>
          <Link
            to="/records"
            className="link-underline w-fit font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/70 transition-colors hover:text-amber"
          >
            The full catalogue →
          </Link>
        </div>
      </div>
    </section>
  );
}