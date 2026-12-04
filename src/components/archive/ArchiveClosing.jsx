export function ArchiveClosing() {
  return (
    <section className="mt-20 border-t border-ivory/15 md:mt-28">
      <div className="mx-auto max-w-[1600px] px-4 py-16 md:px-8 md:py-24">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-end md:gap-16">
          <p className="max-w-[44ch] font-display text-[clamp(1.25rem,2.3vw,1.75rem)] leading-[1.35] text-ivory/80">
            Follow an artist. Find the record that started it all. Look into the label that
            released it. Trace a genre back to its roots.
          </p>
          <p className="max-w-[34ch] font-body text-[13px] leading-relaxed text-ivory/45 md:justify-self-end md:pb-1 md:text-right">
            There is no correct order. That’s rather the point.
          </p>
        </div>

        <div className="mt-12 flex items-center gap-4 border-t border-ivory/10 pt-6 md:mt-16">
          <span className="h-1 w-1 shrink-0 bg-oxide-bright" />
          <p className="font-heading text-[clamp(0.75rem,1.5vw,0.95rem)] uppercase tracking-[0.42em] text-ivory/60">
            One record leads to another.
          </p>
        </div>
      </div>
    </section>
  );
}