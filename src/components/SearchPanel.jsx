import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { X } from "lucide-react";
import { RECORDS } from "@/data/records";
import { POSTERS } from "@/data/posters";
import { ARCHIVE } from "@/data/archive";
import { formatPrice, useSite } from "@/lib/store";

export function SearchPanel() {
  const { searchOpen, closeSearch, openRecord, openPoster } = useSite();
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!searchOpen) return;
    setQuery("");
    const onKey = (event) => {
      if (event.key === "Escape") closeSearch();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
    };
  }, [searchOpen, closeSearch]);

  const term = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (term.length < 2) return { records: [], posters: [], archive: [] };
    const match = (...values) => values.some((value) => String(value).toLowerCase().includes(term));
    return {
      records: RECORDS.filter((record) =>
        match(record.artist, record.title, record.year, record.genre, record.cat)
      ).slice(0, 6),
      posters: POSTERS.filter((poster) =>
        match(poster.title, poster.artist, poster.city, poster.date, poster.venue)
      ).slice(0, 4),
      archive: ARCHIVE.filter((entry) =>
        match(entry.title, entry.category, entry.meta, entry.note)
      ).slice(0, 6),
    };
  }, [term]);

  if (!searchOpen) return null;

  const total = results.records.length + results.posters.length + results.archive.length;

  return (
    <div className="fixed inset-0 z-[89]">
      <div
        className="absolute inset-0 bg-black/85 animate-[jinks-fade_200ms_ease-out]"
        onClick={closeSearch}
      />
      <div className="relative max-h-[92vh] overflow-y-auto border-b border-ivory/15 bg-[#0b0b0b] animate-[jinks-in-up_320ms_cubic-bezier(.2,.7,.2,1)]">
        <div className="mx-auto max-w-[1100px] px-4 py-5 md:px-8 md:py-8">
          <div className="flex items-center justify-between">
            <span className="meta text-ivory/40">Search the archive</span>
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="flex items-center gap-2 border border-ivory/20 px-2 py-1.5 text-ivory/70 transition-colors hover:border-ivory/40 hover:text-ivory"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.4} />
              <span className="font-heading text-[9px] uppercase tracking-[0.24em]">Close</span>
            </button>
          </div>

          <div className="mt-6 border-b border-ivory/25 pb-3">
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Artist, album, year, scene…"
              aria-label="Search records, posters and archive entries"
              className="w-full bg-transparent font-display text-[clamp(1.7rem,6vw,3rem)] leading-none text-ivory placeholder:text-ivory/20 focus:outline-none"
            />
          </div>

          <div className="mt-6">
            {term.length < 2 ? (
              <p className="font-heading text-[11px] uppercase leading-relaxed tracking-[0.2em] text-ivory/30">
                Try a name, a year, or a genre — “1985”, “progressive”, “Düsseldorf”.
              </p>
            ) : total === 0 ? (
              <p className="font-display text-2xl text-ivory/50">
                Nothing filed under “{query}”.
              </p>
            ) : (
              <div className="space-y-8">
                {results.records.length > 0 ? (
                  <div>
                    <h3 className="meta text-ivory/30">Records · {results.records.length}</h3>
                    <ul className="mt-2">
                      {results.records.map((record) => (
                        <li key={record.id}>
                          <button
                            type="button"
                            onClick={() => openRecord(record.id)}
                            className="group flex w-full items-baseline justify-between gap-4 border-b border-ivory/10 py-3 text-left"
                          >
                            <span className="min-w-0">
                              <span className="block font-heading text-[9px] uppercase tracking-[0.24em] text-ivory/35">
                                {record.artist} · {record.year}
                              </span>
                              <span className="mt-0.5 block truncate font-display text-xl text-ivory/85 transition-colors group-hover:text-amber">
                                {record.title}
                              </span>
                            </span>
                            <span className="meta shrink-0 text-ivory/30">
                              {formatPrice(record.price)}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {results.posters.length > 0 ? (
                  <div>
                    <h3 className="meta text-ivory/30">Posters · {results.posters.length}</h3>
                    <ul className="mt-2">
                      {results.posters.map((poster) => (
                        <li key={poster.id}>
                          <button
                            type="button"
                            onClick={() => {
                              closeSearch();
                              openPoster(poster.id);
                            }}
                            className="group flex w-full items-baseline justify-between gap-4 border-b border-ivory/10 py-3 text-left"
                          >
                            <span className="min-w-0">
                              <span className="block font-heading text-[9px] uppercase tracking-[0.24em] text-ivory/35">
                                {poster.date} · {poster.city}
                              </span>
                              <span className="mt-0.5 block truncate font-display text-xl text-ivory/85 transition-colors group-hover:text-amber">
                                {poster.title}
                              </span>
                            </span>
                            <span className="meta shrink-0 text-ivory/30">Print</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {results.archive.length > 0 ? (
                  <div>
                    <h3 className="meta text-ivory/30">Archive · {results.archive.length}</h3>
                    <ul className="mt-2">
                      {results.archive.map((entry) => (
                        <li key={entry.id}>
                          <button
                            type="button"
                            onClick={() => {
                              closeSearch();
                              navigate({ to: "/archive", search: { entry: entry.id } });
                            }}
                            className="group flex w-full items-baseline justify-between gap-4 border-b border-ivory/10 py-3 text-left"
                          >
                            <span className="min-w-0">
                              <span className="block font-heading text-[9px] uppercase tracking-[0.24em] text-ivory/35">
                                {entry.category}
                              </span>
                              <span className="mt-0.5 block truncate font-display text-xl text-ivory/85 transition-colors group-hover:text-amber">
                                {entry.title}
                              </span>
                            </span>
                            <span className="meta shrink-0 text-ivory/30">{entry.meta}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}