import { useEffect, useRef, useState } from "react";
import { FEATURED } from "@/data/featured";
import { FeaturedAlbumRow } from "@/components/FeaturedAlbumRow";

const AUTOPLAY_MS = 4500;
const SLIDE_STEP = "calc(72vw + 12px)";

export function FeaturedAlbums() {
  const [active, setActive] = useState(1);
  const [animate, setAnimate] = useState(true);
  const touchStart = useRef(null);
  const slides = [FEATURED[FEATURED.length - 1], ...FEATURED, FEATURED[0]];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAnimate(true);
      setActive((current) => current + 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, []);

  const handleTransitionEnd = () => {
    if (active === slides.length - 1) {
      setAnimate(false);
      setActive(1);
    } else if (active === 0) {
      setAnimate(false);
      setActive(FEATURED.length);
    }
  };

  useEffect(() => {
    if (!animate) {
      const frame = window.requestAnimationFrame(() => setAnimate(true));
      return () => window.cancelAnimationFrame(frame);
    }
  }, [animate]);

  const move = (direction) => {
    setAnimate(true);
    setActive((current) => Math.max(0, Math.min(slides.length - 1, current + direction)));
  };

  const handleTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 35) move(distance < 0 ? 1 : -1);
    touchStart.current = null;
  };

  return (
    <section id="posters" className="relative border-t border-ivory/10 bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1600px] px-4 py-12 md:px-8 md:py-16">
        <div className="flex flex-col gap-4 pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="meta text-ivory/40">SECTION 02</span>
              <span className="h-px w-10 bg-ivory/20" />
              <span className="meta text-ivory/40">FEATURED ALBUMS</span>
            </div>
            <h2 className="display-xl mt-4 text-[clamp(2.6rem,7.5vw,5.5rem)] text-ivory">
              Off the Shelf
            </h2>
          </div>
          <p className="max-w-[36ch] font-heading text-[11px] uppercase leading-relaxed tracking-[0.18em] text-ivory/45 md:text-right">
            Our top 5 records that never leave the counter.
          </p>
        </div>

        <div className="mt-4 md:mt-8">
          <div
            className="relative -mx-4 w-screen overflow-hidden py-2 md:hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex items-start gap-3"
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translateX(calc((100vw - 72vw) / 2 - ${active} * (72vw + 12px)))`,
                transition: animate ? "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)" : "none",
              }}
            >
              {slides.map((album, index) => {
                const distance = Math.abs(index - active);
                return (
                  <div
                    key={`${album.id}-${index}`}
                    className="w-[72vw] flex-none origin-center"
                    style={{
                      transform: distance === 0 ? "scale(1)" : "scale(0.82)",
                      opacity: distance > 1 ? 0 : distance === 0 ? 1 : 0.58,
                      transition: "transform 700ms ease, opacity 700ms ease",
                      pointerEvents: distance === 0 ? "auto" : "none",
                    }}
                    aria-hidden={distance !== 0}
                  >
                    <FeaturedAlbumRow album={album} />
                  </div>
                );
              })}
            </div>
          </div>
          <div className="hidden md:block">
            {FEATURED.map((album) => (
              <FeaturedAlbumRow key={album.id} album={album} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
