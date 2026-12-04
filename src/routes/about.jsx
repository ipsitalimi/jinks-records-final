import { createFileRoute, Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { ASSETS } from "@/data/assets";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — JINKS RECORDS" },
      {
        name: "description",
        content:
          "JINKS RECORDS is an independent space for records, print and the music that refuses to disappear. Düsseldorf, DE.",
      },
    ],
  }),
  component: AboutPage,
});

const FACTS = [
  { label: "Location", value: "DÜSSELDORF · DE" },
  { label: "Focus", value: "VINYL · PRINT · MUSIC CULTURE" },
  { label: "Shelves", value: "ROCK · ALTERNATIVE · PROGRESSIVE" },
  { label: "Status", value: "A NEW VENTURE, TAKING SHAPE" },
];

function AboutPage() {
  return (
    <div className="bg-[#0d0d0d] pb-16 pt-24 md:pb-24 md:pt-28">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="flex items-center gap-3">
          <span className="meta text-ivory/40">About</span>
          <span className="h-px w-10 bg-ivory/20" />
          <span className="meta text-ivory/40">Düsseldorf · DE</span>
        </div>

        <h1 className="display-xl mt-5 max-w-[18ch] text-[clamp(2.4rem,8vw,6rem)] text-ivory">
          Not everything worth keeping is new.
        </h1>

        <div className="mt-12 grid gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <div className="max-w-[58ch]">
            <p className="font-body text-[17px] leading-[1.85] text-ivory/70">
              JINKS RECORDS is an independent space for records, print, and the music that refuses
              to disappear.
            </p>
            <p className="mt-5 font-body text-[17px] leading-[1.85] text-ivory/70">
              Rock. Alternative. Progressive. And everything in between.
            </p>
            <p className="mt-8 font-display text-[clamp(1.6rem,4vw,2.4rem)] leading-tight text-ivory">
              Collected, played, remembered.
            </p>

            <div className="mt-10 border-t border-ivory/15 pt-6">
              <p className="font-body text-[15px] leading-[1.8] text-ivory/55">
                The archive is the other half of the shop: artists, albums, genres, scenes, labels,
                and the paper that carried them. It is being built in public. Some shelves are
                full, some are still waiting for a sleeve — which is the honest state of any
                collection worth starting.
              </p>
            </div>
          </div>

          <div>
            <div className="relative aspect-[4/5] w-full overflow-hidden ring-1 ring-ivory/10 md:aspect-[4/3]">
              <Image
                src={ASSETS.heroMobile}
                originWidth={941}
                originHeight={1672}
                fittingType="fill"
                focalPointX={0.45}
                focalPointY={0.5}
                alt="A basement venue in Düsseldorf: red stage light, a crowd, and the JINKS RECORDS sign on the brick wall"
                className="h-full w-full"
              />
            </div>
            <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-ivory/30">
              Basement room, Düsseldorf — where the listening nights happen.
            </p>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ivory/15 pt-8 md:grid-cols-4">
          {FACTS.map((fact) => (
            <div key={fact.label}>
              <dt className="meta text-ivory/30">{fact.label}</dt>
              <dd className="mt-2 font-heading text-[12px] uppercase leading-relaxed tracking-[0.18em] text-ivory/70">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ivory/25">
            Catalogue and archive are an illustrative prototype. No live checkout.
          </p>
          <div className="flex gap-6">
            <Link
              to="/records"
              className="link-underline font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/70 transition-colors hover:text-amber"
            >
              Records →
            </Link>
            <Link
              to="/archive"
              className="link-underline font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/70 transition-colors hover:text-amber"
            >
              Archive →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}