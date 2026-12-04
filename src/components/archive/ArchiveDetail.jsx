import { archiveById } from "@/data/archive";

export function ArchiveDetail({ entry, onSelect }) {
  const related = entry.related.map((id) => archiveById[id]).filter(Boolean);

  return (
    <div className="mt-3">
      <span className="meta text-ivory/30">{entry.category}</span>
      <h2 className="mt-2 font-display text-[clamp(1.7rem,4vw,2.4rem)] leading-none text-ivory">
        {entry.title}
      </h2>
      <p className="mt-2 font-heading text-[10px] uppercase tracking-[0.24em] text-ivory/40">
        {entry.meta}
      </p>
      <p className="mt-4 font-body text-[15px] leading-[1.75] text-ivory/65">{entry.note}</p>

      {related.length > 0 ? (
        <div className="mt-6 border-t border-ivory/10 pt-4">
          <h3 className="meta text-ivory/30">Related entries</h3>
          <ul className="mt-2">
            {related.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelect(item.id)}
                  className="group flex w-full items-baseline justify-between gap-3 border-b border-ivory/10 py-2.5 text-left"
                >
                  <span className="font-display text-lg leading-none text-ivory/80 transition-colors group-hover:text-amber">
                    {item.title}
                  </span>
                  <span className="meta text-ivory/25">{item.category}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}