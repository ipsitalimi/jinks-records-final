import { ARCHIVE_CATEGORIES } from "@/data/archive";
import { ArchiveDetail } from "@/components/archive/ArchiveDetail";
import { cn } from "@/lib/utils";

export function ArchiveBrowser({
  listingRef,
  category,
  onCategory,
  query,
  onQuery,
  filtered,
  selected,
  onSelect,
  onReset,
  hasFilters,
}) {
  return (
    <section
      ref={listingRef}
      className="mx-auto max-w-[1600px] scroll-mt-24 px-4 pt-16 md:px-8 md:pt-24"
    >
      <div className="border-t border-ivory/20 pt-6">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-end md:gap-16">
          <div>
            <h2 className="font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/40">
              Browse by subject
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              {["All", ...ARCHIVE_CATEGORIES].map((option) => {
                const active = category === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onCategory(option)}
                    className={cn(
                      "border-b pb-1 font-heading text-[10px] uppercase tracking-[0.22em] transition-colors",
                      active
                        ? "border-amber text-amber"
                        : "border-transparent text-ivory/45 hover:text-ivory"
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="archive-search" className="meta text-ivory/30">
              Search the index
            </label>
            <input
              id="archive-search"
              value={query}
              onChange={(event) => onQuery(event.target.value)}
              placeholder="Find an artist, record, label or sound…"
              className="mt-2 w-full border-b border-ivory/25 bg-transparent pb-2 font-display text-[clamp(1.05rem,2.4vw,1.5rem)] text-ivory transition-colors placeholder:text-ivory/25 focus:border-ivory/55 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-baseline justify-between gap-6">
        <h2 className="font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/40">
          Recently filed
        </h2>
        <div className="flex items-center gap-5">
          <span className="meta text-ivory/25">
            {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
          </span>
          {hasFilters ? (
            <button
              type="button"
              onClick={onReset}
              className="font-heading text-[10px] uppercase tracking-[0.22em] text-oxide-bright underline decoration-oxide-bright/40 underline-offset-4 transition-colors hover:text-amber"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-4 grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
        <div>
          <ul className="border-t border-ivory/15">
            {filtered.map((item) => {
              const active = selected?.id === item.id;
              return (
                <li key={item.id} className="border-b border-ivory/10">
                  <button
                    type="button"
                    onClick={() => onSelect(item.id)}
                    aria-expanded={active}
                    className="group flex w-full flex-col gap-1 py-4 text-left md:grid md:grid-cols-[120px_1fr_auto] md:items-baseline md:gap-4"
                  >
                    <span className="meta text-ivory/30">{item.category}</span>
                    <span
                      className={cn(
                        "font-display text-xl leading-none transition-colors md:text-[1.7rem]",
                        active ? "text-amber" : "text-ivory/85 group-hover:text-amber"
                      )}
                    >
                      {item.title}
                    </span>
                    <span className="hidden meta text-ivory/25 md:block">{item.meta}</span>
                  </button>
                  {active ? (
                    <div className="pb-6 lg:hidden">
                      <ArchiveDetail entry={item} onSelect={onSelect} />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>

          {filtered.length === 0 ? (
            <p className="mt-6 max-w-[40ch] font-display text-2xl leading-snug text-ivory/50">
              Nothing filed under that yet. Try another name, or clear the filters.
            </p>
          ) : null}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-28 border-t border-ivory/25 pt-5">
            <span className="meta text-ivory/30">Entry</span>
            {selected ? <ArchiveDetail entry={selected} onSelect={onSelect} /> : null}
          </div>
        </aside>
      </div>
    </section>
  );
}