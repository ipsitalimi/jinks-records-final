import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { OffTheShelf } from "@/components/OffTheShelf";
import { FeaturedAlbums } from "@/components/FeaturedAlbums";
import { ArchiveIndex } from "@/components/ArchiveIndex";
import { AboutStatement } from "@/components/AboutStatement";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JINKS RECORDS — Independent Record Culture, Düsseldorf" },
      {
        name: "description",
        content:
          "An independent record store and music culture archive in Düsseldorf. Vinyl, print, and the records that refuse to disappear.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <OffTheShelf />
      <FeaturedAlbums />
      <ArchiveIndex />
      <AboutStatement />
    </>
  );
}