import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ARCHIVE, archiveById } from "@/data/archive";
import { ArchiveIntro } from "@/components/archive/ArchiveIntro";
import { ArchiveCategories } from "@/components/archive/ArchiveCategories";
import { ArchiveBrowser } from "@/components/archive/ArchiveBrowser";
import { ArchiveClosing } from "@/components/archive/ArchiveClosing";

export const Route = createFileRoute("/archive")({
  validateSearch: (search) => ({
    entry: typeof search.entry === "string" ? search.entry : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Archive — JINKS RECORDS" },
      {
        name: "description",
        content:
          "The JINKS index: artists, albums, genres, scenes, labels and music history from the archive in Düsseldorf.",
      },
    ],
  }),
  component: ArchivePage,
});

function ArchivePage() {
  const { entry } = Route.useSearch();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(entry || ARCHIVE[0].id);
  const listingRef = useRef(null);

  useEffect(() => {
    if (entry) setSelectedId(entry);
  }, [entry]);

  const term = query.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      ARCHIVE.filter((item) => {
        const inCategory = category === "All" || item.category === category;
        const inTerm =
          term.length === 0 ||
          `${item.title} ${item.category} ${item.meta} ${item.note}`.toLowerCase().includes(term);
        return inCategory && inTerm;
      }),
    [category, term]
  );

  const selected = archiveById[selectedId] || filtered[0] || ARCHIVE[0];

  const toggleCategory = (name) =>
    setCategory((current) => (current === name ? "All" : name));

  const chooseCategory = (name) => {
    toggleCategory(name);
    listingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const reset = () => {
    setCategory("All");
    setQuery("");
  };

  return (
    <div className="bg-[#0d0d0d] pt-24 md:pt-28">
      <ArchiveIntro />
      <ArchiveCategories category={category} onSelect={chooseCategory} />
      <ArchiveBrowser
        listingRef={listingRef}
        category={category}
        onCategory={toggleCategory}
        query={query}
        onQuery={setQuery}
        filtered={filtered}
        selected={selected}
        onSelect={setSelectedId}
        onReset={reset}
        hasFilters={category !== "All" || term.length > 0}
      />
      <ArchiveClosing />
    </div>
  );
}