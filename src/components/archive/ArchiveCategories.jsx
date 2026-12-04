import { ARCHIVE, ARCHIVE_SUBJECTS } from "@/data/archive";
import { cn } from "@/lib/utils";

export function ArchiveCategories({ category, onSelect }) {
  return (
    <section className="mx-auto max-w-[1600px] px-4 pt-14 md:px-8 md:pt-20">
      <div className="flex items-baseline justify-between gap-6">
        <h2 className="font-heading text-[11px] uppercase tracking-[0.3em] text-ivory/40">
          Browse the collection
        </h2>
        <span className="meta text-ivory/25">Six subjects</span>
      </div>

      <div className="mt-6 grid gap-x-16 md:grid-cols-2">
        {ARCHIVE_SUBJECTS.map((subject, index) => {
          const total = ARCHIVE.filter((entry) => entry.category === subject.name).length;
          const active = category === subject.name;

          return (
            <button
              key={subject.name}
              type="button"
              onClick={() => onSelect(subject.name)}
              aria-pressed={active}
              className={cn(
                "group grid grid-cols-[auto_1fr] gap-x-5 border-t py-6 text-left transition-colors",
                active ? "border-ivory/40" : "border-ivory/15"
              )}
            >
              <span className={cn("meta pt-1", active ? "text-oxide-bright" : "text-ivory/25")}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="flex items-baseline justify-between gap-4">
                  <span
                    className={cn(
                      "font-display text-[clamp(1.5rem,3vw,2.1rem)] leading-none transition-colors",
                      active ? "text-amber" : "text-ivory/85 group-hover:text-amber"
                    )}
                  >
                    {subject.name}
                  </span>
                  <span className="meta text-ivory/25">{String(total).padStart(2, "0")}</span>
                </span>
                <span className="mt-2 block max-w-[46ch] font-body text-[13px] leading-relaxed text-ivory/45">
                  {subject.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}