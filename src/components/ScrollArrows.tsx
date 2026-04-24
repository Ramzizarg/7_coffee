"use client";

import { CoffeeCupIcon } from "@/components/NavIcons";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

const RING = { size: 72, stroke: 3, r: 30 };
const { size, stroke, r } = RING;
const c = 2 * Math.PI * r;

export default function ScrollArrows() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [homeScrubReady, setHomeScrubReady] = useState(!isHome);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    if (!isHome) {
      setHomeScrubReady(true);
      return;
    }
    setHomeScrubReady(false);
    const w = window as Window & { __coffeeScrubReady?: boolean };
    if (w.__coffeeScrubReady) {
      setHomeScrubReady(true);
    }
    const onReady = () => setHomeScrubReady(true);
    window.addEventListener("coffee-scrub-ready", onReady);
    return () => window.removeEventListener("coffee-scrub-ready", onReady);
  }, [isHome]);

  const update = useCallback(() => {
    const el = document.documentElement;
    const scrollTop = el.scrollTop || document.body.scrollTop;
    const max = el.scrollHeight - el.clientHeight;
    const t = max <= 0 ? 0 : Math.min(1, Math.max(0, scrollTop / max));
    setScrollPercent(Math.round(t * 100));
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    ro?.observe(document.documentElement);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      ro?.disconnect();
    };
  }, [update]);

  const smooth = useCallback(
    () =>
      (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth") as ScrollBehavior,
    []
  );

  const progress = scrollPercent / 100;
  const offset = c * (1 - progress);

  const handleClick = useCallback(() => {
    const el = document.documentElement;
    const scrollTop = el.scrollTop || document.body.scrollTop;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 0) return;
    if (scrollTop < max * 0.1) {
      window.scrollTo({ top: el.scrollHeight, behavior: smooth() });
    } else {
      window.scrollTo({ top: 0, behavior: smooth() });
    }
  }, [smooth]);

  if (isHome && !homeScrubReady) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed right-0 bottom-0 z-[200] p-2 min-[400px]:p-3 sm:p-4"
      style={{
        paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
        paddingRight: "max(0.5rem, env(safe-area-inset-right))",
      }}
      role="navigation"
      aria-label="Parcours de la page"
    >
      <button
        type="button"
        onClick={handleClick}
        className="pointer-events-auto flex min-h-11 min-w-11 touch-manipulation flex-col items-center justify-center rounded-full border-0 bg-transparent p-0 shadow-none transition [filter:drop-shadow(0_2px_8px_rgba(0,0,0,0.35))] hover:[filter:drop-shadow(0_3px_12px_rgba(0,0,0,0.4))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 active:scale-[0.97]"
        title="Clic : bas de page depuis le haut, sinon haut de page"
        aria-label={`Page parcourue : ${scrollPercent} sur 100. ${scrollPercent < 10 ? "Clic pour aller en bas." : "Clic pour revenir en haut."}`}
      >
        <span className="relative flex items-center justify-center" style={{ width: size, height: size }}>
          <svg
            className="absolute left-0 top-0 -rotate-90"
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            aria-hidden
          >
            {/* Fond café à l’intérieur de l’anneau */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r - stroke / 2}
              fill="#342218"
              stroke="none"
            />
            <circle
              className="text-white/15"
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth={stroke}
            />
            <circle
              className="text-white transition-[stroke-dashoffset] duration-150 ease-out"
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={offset}
            />
          </svg>
          <span className="relative z-[1] flex w-[64%] flex-col items-center justify-center gap-0.5 text-white/90">
            <CoffeeCupIcon className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" />
            <span className="font-sans text-[0.65rem] font-bold tabular-nums leading-none tracking-tight text-[#d6b497] min-[400px]:text-xs">
              {scrollPercent}%
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}
