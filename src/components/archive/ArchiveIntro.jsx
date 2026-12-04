import { ARCHIVE } from "@/data/archive";

export function ArchiveIntro() {
  return (
    <header className="mx-auto max-w-[1600px] px-4 md:px-8">
      <div className="flex items-center gap-3">
        <span className="meta text-ivory/40">THE JINKS INDEX / VOL. 01</span>
        <span className="h-px w-10 bg-ivory/20" />
        <span className="meta text-ivory/25">{ARCHIVE.length} entries</span>
      </div>

      <div className="mt-5 grid gap-10 border-b border-ivory/20 pb-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:items-end md:gap-16 md:pb-14">
        <h1 className="display-xl text-[clamp(3rem,9vw,7rem)] text-ivory">The Archive</h1>

        <div className="md:pb-2">
          <p className="max-w-[28ch] font-display text-[clamp(1.35rem,2.6vw,2rem)] leading-[1.15] text-ivory/85">
            A record of the records, the people, and everything in between.
          </p>
          <div className="mt-6 max-w-[58ch] space-y-4 font-body text-[13.5px] leading-[1.8] text-ivory/55">
            <p>
              Music rarely exists in isolation. An album belongs to a time, a place, a scene, a
              label, a particular feeling. One record leads to another; one artist opens the door
              to an entire world.
            </p>
            <p>
              The JINKS Archive is an ongoing index of the music and culture that shaped the sound
              around us. From the foundations of heavy metal to the quieter edges of alternative
              rock, from independent labels to the artwork and scenes that gave records their
              identity.
            </p>
            <p className="text-ivory/70">
              Not an attempt to document everything. Just a collection worth getting lost in.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}