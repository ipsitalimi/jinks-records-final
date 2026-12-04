import { createFileRoute } from "@tanstack/react-router";
import { PosterWall } from "@/components/PosterWall";

export const Route = createFileRoute("/posters")({
  head: () => ({
    meta: [
      { title: "Posters — JINKS RECORDS" },
      {
        name: "description",
        content:
          "Underground gig posters and print culture from the JINKS RECORDS wall: recovered sheets and house designs.",
      },
    ],
  }),
  component: PostersPage,
});

function PostersPage() {
  return (
    <div className="bg-[#0a0a0a] pt-24 md:pt-28">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="flex flex-col gap-6 border-b border-ivory/20 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="meta text-ivory/40">Print room</span>
              <span className="h-px w-10 bg-ivory/20" />
              <span className="meta text-ivory/40">Recovered + house designs</span>
            </div>
            <h1 className="display-xl mt-4 text-[clamp(2.6rem,8vw,5.5rem)] text-ivory">
              Posters
            </h1>
          </div>
          <p className="max-w-[42ch] font-heading text-[11px] uppercase leading-relaxed tracking-[0.18em] text-ivory/45 md:text-right">
            Paper is the other half of the archive. Open a sheet for the venue, the date and the
            print details.
          </p>
        </div>
      </div>
      <PosterWall withHeader={false} />
    </div>
  );
}