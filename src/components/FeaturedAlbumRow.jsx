import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";
import { useSite, formatPrice } from "@/lib/store";

export function FeaturedAlbumRow({ album }) {
  const { add, openBag } = useSite();
  const handleAdd = () => {
    add(album.id);
    openBag();
  };

  return (
    <article
      className={cn(
        "group grid items-center gap-8 border-t border-ivory/10 py-14 md:gap-16 md:py-24",
        album.columns
      )}
    >
      <div
        className="mx-auto w-full max-w-[420px] overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.015] md:mx-0 md:max-w-none"
        style={{ aspectRatio: String(album.crop) }}
      >
        <Image
          src={album.image}
          alt={`${album.artist} — ${album.title}`}
          fittingType="fill"
          loading="lazy"
          className="h-full w-full object-cover object-left"
        />
      </div>

      <div className="min-w-0">
        <p className="meta text-ivory/35">{album.label}</p>
        <h3 className="mt-4 flex flex-wrap items-baseline gap-x-3">
          <span className="display-xl text-[clamp(2.1rem,5.2vw,3.9rem)] text-ivory/90 transition-colors duration-500 group-hover:text-amber">
            {album.title}
          </span>
          <span className="font-display text-[clamp(1rem,2vw,1.5rem)] leading-none text-ivory/40">
            ({album.year})
          </span>
        </h3>

        <div className="mt-5 h-px w-full bg-ivory/15" />

        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
          <div>
            <dt className="meta text-ivory/30">Artist</dt>
            <dd className="mt-1 font-heading text-[12px] uppercase leading-snug tracking-[0.22em] text-ivory/80">
              {album.artist}
            </dd>
          </div>
          <div>
            <dt className="meta text-ivory/30">Genre</dt>
            <dd className="mt-1 font-heading text-[12px] uppercase leading-snug tracking-[0.22em] text-ivory/80">
              {album.genre}
            </dd>
          </div>
        </dl>

        <p className="mt-6 max-w-[48ch] font-body text-[13px] leading-relaxed text-ivory/45 md:text-[14px]">
          {album.note}
        </p>
        <div className="mt-7 flex items-center gap-5">
          <button type="button" onClick={handleAdd} className="border border-ivory/35 px-5 py-3 font-heading text-[10px] uppercase tracking-[0.28em] text-ivory/85 transition-colors hover:border-amber hover:text-amber">
            Add to bag
          </button>
          <span className="font-display text-lg text-ivory/65">{formatPrice(album.price)}</span>
        </div>
      </div>
    </article>
  );
}