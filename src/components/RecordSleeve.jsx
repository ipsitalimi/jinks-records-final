import { Image } from "@/components/ui/image";
import { useSite } from "@/lib/store";
import { cn } from "@/lib/utils";

export function RecordSleeve({ record, className, onSelect, meta = true }) {
  const { openRecord } = useSite();

  const handleSelect = () => {
    if (onSelect) onSelect(record);
    else openRecord(record.id);
  };

  return (
    <button
      type="button"
      onClick={handleSelect}
      className={cn(
        "group block w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-amber",
        className
      )}
      aria-label={`${record.artist} — ${record.title}`}
    >
      <span
        className="relative block w-full overflow-hidden bg-[#0b0b0b] ring-1 ring-ivory/10 transition-all duration-500 group-hover:-translate-y-1 group-hover:ring-ivory/25"
        style={{ aspectRatio: String(record.ratio) }}
      >
        {record.image ? (
          <Image
            src={record.image}
            alt={`${record.artist} — ${record.title}`}
            fittingType="fit"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        ) : (
          <PendingSleeve record={record} />
        )}

        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1.5 p-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="block font-heading text-[9px] uppercase tracking-[0.24em] text-ivory/70">
            {record.artist}
          </span>
          <span className="block font-display text-[15px] leading-tight text-ivory">
            {record.title}
          </span>
        </span>
      </span>

      {meta ? (
        <span className="mt-1.5 flex items-baseline justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-ivory/35">
          <span>{record.cat}</span>
          <span>{record.year}</span>
        </span>
      ) : null}
    </button>
  );
}

function PendingSleeve({ record }) {
  return (
    <span className="relative flex h-full w-full flex-col justify-between bg-[#121110] p-2.5">
      <span className="absolute inset-2 border border-ivory/10" />
      <span className="relative flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.18em] text-ivory/30">
        <span>{record.cat}</span>
        <span>{record.year}</span>
      </span>
      <span className="relative block">
        <span className="block font-heading text-[8px] uppercase tracking-[0.28em] text-oxide-bright/80">
          Awaiting scan
        </span>
        <span className="mt-1 block font-display text-lg leading-none text-ivory/85">
          {record.title}
        </span>
        <span className="mt-1 block font-heading text-[9px] uppercase tracking-[0.22em] text-ivory/45">
          {record.artist}
        </span>
      </span>
      <span className="relative block font-mono text-[7px] uppercase tracking-[0.16em] text-ivory/25">
        Sleeve pending
      </span>
    </span>
  );
}