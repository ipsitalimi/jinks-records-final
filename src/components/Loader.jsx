import { useEffect, useState } from "react";
import { ASSETS } from "@/data/assets";
import { cn } from "@/lib/utils";

const SEEN_KEY = "jinks.loaded.v1";

export function Loader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) {
      setVisible(false);
      return;
    }
    const fadeTimer = window.setTimeout(() => setFading(true), 1700);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* nothing to remember */
      }
    }, 2500);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "fixed inset-0 z-[95] flex flex-col items-center justify-center bg-black transition-opacity duration-700",
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      )}
    >
      <div className="relative h-[min(46vmin,380px)] w-[min(46vmin,380px)] overflow-hidden rounded-full animate-[spin_7s_linear_infinite] motion-reduce:animate-none">
        <img
          src={ASSETS.vinyl}
          alt=""
          width={1536}
          height={1024}
          fetchPriority="high"
          decoding="async"
          className="absolute left-1/2 top-1/2 h-auto w-[152%] max-w-none -translate-x-1/2 -translate-y-1/2"
        />
      </div>
      <div className="absolute inset-x-0 bottom-8 flex justify-center">
        <span className="meta text-ivory/40">JINKS RECORDS · DÜSSELDORF</span>
      </div>
    </div>
  );
}