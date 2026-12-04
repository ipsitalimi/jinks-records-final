import { FEATURED } from "@/data/featured";
import { FeaturedAlbumRow } from "@/components/FeaturedAlbumRow";

export function FeaturedAlbums() {
  return (
    <section id="posters" className="relative border-t border-ivory/10 bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1600px] px-4 py-12 md:px-8 md:py-16">
        <div className="flex flex-col gap-4 pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="meta text-ivory/40">SECTION 02</span>
              <span className="h-px w-10 bg-ivory/20" />
              <span className="meta text-ivory/40">FEATURED ALBUMS</span>
            </div>
            <h2 className="display-xl mt-4 text-[clamp(2.6rem,7.5vw,5.5rem)] text-ivory">
              Off the Shelf
            </h2>
          </div>
          <p className="max-w-[36ch] font-heading text-[11px] uppercase leading-relaxed tracking-[0.18em] text-ivory/45 md:text-right">
            Our top 5 records that never leave the counter.
          </p>
        </div>

        <div className="mt-4 md:mt-8">
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
            {FEATURED.map((album) => (
              <div key={album.id} className="w-[88vw] flex-none snap-start">
                <FeaturedAlbumRow album={album} />
              </div>
            ))}
          </div>
          <div className="hidden md:block">
            {FEATURED.map((album) => (
              <FeaturedAlbumRow key={album.id} album={album} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}