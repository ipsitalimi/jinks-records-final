import { FEATURED } from "@/data/featured";
import { FeaturedAlbumRow } from "@/components/FeaturedAlbumRow";

export function FeaturedAlbums() {
  return (
    <section id="posters" className="relative border-t border-ivory/10 bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1600px] px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-6 pb-6 md:flex-row md:items-end md:justify-between">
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
            Five records that never leave the counter. Sleeve, pressing and the reason it stays.
          </p>
        </div>

        <div className="mt-4 md:mt-8">
          {FEATURED.map((album) => (
            <FeaturedAlbumRow key={album.id} album={album} />
          ))}
        </div>
      </div>
    </section>
  );
}