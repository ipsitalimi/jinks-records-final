import { Image } from "@/components/ui/image";
import { ASSETS } from "@/data/assets";

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] w-full overflow-hidden bg-black">
      <div className="absolute inset-0">
        <Image
          src={ASSETS.heroMobile}
          originWidth={941}
          originHeight={1672}
          fittingType="fill"
          focalPointX={0.5}
          focalPointY={0.45}
          alt="A dimly lit basement venue in Düsseldorf, red stage light cutting through smoke above a crowd"
          className="absolute inset-0 h-full w-full md:hidden"
        />
        <Image
          src={ASSETS.heroDesktop}
          originWidth={1586}
          originHeight={992}
          fittingType="fill"
          focalPointX={0.55}
          focalPointY={0.5}
          alt="A dimly lit basement venue in Düsseldorf, red stage light cutting through smoke above a crowd"
          className="absolute inset-0 hidden h-full w-full md:block"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/10 to-black/85" />
      <div className="pointer-events-none absolute inset-0 vignette opacity-70" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-between px-4 pb-5 pt-24 md:px-8 md:pb-8 md:pt-28">
        <div className="flex items-start justify-between gap-6">
          <div className="rise eyebrow text-ivory/75">
            <div className="flex items-center gap-2">
              <span className="inline-block h-1 w-1 bg-oxide-bright" />
              DÜSSELDORF · DE
            </div>
            <div className="mt-2 text-ivory/40">INDEPENDENT RECORD CULTURE</div>
          </div>
          <div className="rise hidden text-right sm:block" style={{ animationDelay: "120ms" }}>
            <div className="eyebrow text-ivory/60">VINYL / PRINT / MUSIC CULTURE</div>
            <div className="meta mt-2 text-ivory/35">SIDE A — EST. 2026</div>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center py-8 md:py-2">
          <div className="rise-slow w-[88vw] max-w-[400px] sm:max-w-[520px] md:w-[56vw] md:max-w-[720px]">
            <Image
              src={ASSETS.wordmark}
              originWidth={1536}
              originHeight={1024}
              fittingType="fit"
              alt="JINKS RECORDS"
              className="h-auto w-full drop-shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
            />
          </div>
        </div>

        <div className="border-t border-ivory/20 pt-4">
          <div className="grid grid-cols-2 items-end gap-x-4 gap-y-3 md:grid-cols-3">
            <div className="eyebrow text-ivory/70">ROCK · ALTERNATIVE · PROGRESSIVE</div>
            <div className="order-last col-span-2 font-display text-[clamp(1.15rem,4.4vw,1.6rem)] leading-none text-ivory/90 md:order-none md:col-span-1 md:text-center">
              RECORDS &amp; OTHER OBSESSIONS
            </div>
            <a
              href="#crate"
              className="eyebrow justify-self-end text-right text-ivory/45 transition-colors hover:text-ivory md:text-right"
            >
              SCROLL — THE CRATE ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}