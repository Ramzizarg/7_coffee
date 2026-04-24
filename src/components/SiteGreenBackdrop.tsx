"use client";

import type { CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { BeanIcon, CoffeeCupIcon, LeafIcon, LocationIcon } from "@/components/NavIcons";

const SCROLL_LINKED_PREFIXES = ["/menu", "/location"];

function pathUsesScrollBackdrop(pathname: string | null): boolean {
  if (!pathname) return false;
  return SCROLL_LINKED_PREFIXES.some(
    (p) => pathname === p || (pathname.length > p.length && pathname.startsWith(`${p}/`))
  );
}

type BackdropIconConfig = {
  id: string;
  Icon: typeof BeanIcon;
  /** CSS class for drift keyframe (a / b / c) */
  drift: "site-backdrop-drift-a" | "site-backdrop-drift-b" | "site-backdrop-drift-c";
  size: string;
  style: CSSProperties;
};

/** Icônes : cycles longs + amplitude modérée = dérive lente et douce */
const BACKDROP_ICONS: BackdropIconConfig[] = [
  { id: "1", Icon: BeanIcon, drift: "site-backdrop-drift-a", size: "h-7 w-7 sm:h-9 sm:w-9", style: { left: "1%", top: "5%", animationDuration: "18s", animationDelay: "-2s" } },
  { id: "2", Icon: LeafIcon, drift: "site-backdrop-drift-b", size: "h-7 w-7 sm:h-8 sm:w-8", style: { right: "3%", top: "3%", animationDuration: "22s", animationDelay: "-8s" } },
  { id: "3", Icon: CoffeeCupIcon, drift: "site-backdrop-drift-c", size: "h-9 w-9 sm:h-11 sm:w-11", style: { left: "8%", top: "22%", animationDuration: "24s", animationDelay: "-1s" } },
  { id: "4", Icon: LocationIcon, drift: "site-backdrop-drift-a", size: "h-6 w-6 sm:h-8 sm:w-8", style: { right: "6%", top: "20%", animationDuration: "16s", animationDelay: "-7s" } },
  { id: "5", Icon: BeanIcon, drift: "site-backdrop-drift-b", size: "h-8 w-8 sm:h-9 sm:w-9", style: { left: "3%", top: "38%", animationDuration: "20s", animationDelay: "-5s" } },
  { id: "6", Icon: LeafIcon, drift: "site-backdrop-drift-c", size: "h-8 w-8", style: { right: "1%", top: "42%", animationDuration: "26s", animationDelay: "-11s" } },
  { id: "7", Icon: CoffeeCupIcon, drift: "site-backdrop-drift-a", size: "h-8 w-8 sm:h-10 sm:w-10", style: { left: "44%", top: "0%", animationDuration: "19s", animationDelay: "-12s" } },
  { id: "8", Icon: LocationIcon, drift: "site-backdrop-drift-b", size: "h-6 w-6 sm:h-7 sm:w-7", style: { left: "18%", top: "12%", animationDuration: "17s", animationDelay: "-9s" } },
  { id: "9", Icon: BeanIcon, drift: "site-backdrop-drift-c", size: "h-6 w-6", style: { right: "20%", top: "10%", animationDuration: "21s", animationDelay: "-2s" } },
  { id: "10", Icon: LeafIcon, drift: "site-backdrop-drift-a", size: "h-7 w-7", style: { left: "6%", top: "58%", animationDuration: "18s", animationDelay: "-6s" } },
  { id: "11", Icon: CoffeeCupIcon, drift: "site-backdrop-drift-b", size: "h-7 w-7 sm:h-9 sm:w-9", style: { right: "12%", top: "55%", animationDuration: "17s", animationDelay: "-10s" } },
  { id: "12", Icon: LocationIcon, drift: "site-backdrop-drift-c", size: "h-6 w-6", style: { left: "24%", top: "48%", animationDuration: "28s", animationDelay: "-4s" } },
  { id: "13", Icon: BeanIcon, drift: "site-backdrop-drift-b", size: "h-7 w-7 sm:h-8 sm:w-8", style: { right: "28%", top: "35%", animationDuration: "16s", animationDelay: "-9s" } },
  { id: "14", Icon: LeafIcon, drift: "site-backdrop-drift-a", size: "h-8 w-8", style: { left: "14%", bottom: "8%", animationDuration: "20s", animationDelay: "-3s" } },
  { id: "15", Icon: CoffeeCupIcon, drift: "site-backdrop-drift-c", size: "h-8 w-8 sm:h-9 sm:w-9", style: { right: "8%", bottom: "4%", animationDuration: "22s", animationDelay: "-8s" } },
  { id: "16", Icon: LocationIcon, drift: "site-backdrop-drift-a", size: "h-5 w-5 sm:h-7 sm:w-7", style: { left: "32%", top: "65%", animationDuration: "17s", animationDelay: "-0.5s" } },
  { id: "17", Icon: BeanIcon, drift: "site-backdrop-drift-c", size: "h-6 w-6", style: { right: "4%", bottom: "22%", animationDuration: "18s", animationDelay: "-11s" } },
  { id: "18", Icon: LeafIcon, drift: "site-backdrop-drift-b", size: "h-6 w-6 sm:h-8 sm:w-8", style: { left: "4%", bottom: "20%", animationDuration: "25s", animationDelay: "-5s" } },
  { id: "19", Icon: CoffeeCupIcon, drift: "site-backdrop-drift-a", size: "h-7 w-7", style: { right: "32%", top: "62%", animationDuration: "18s", animationDelay: "-8s" } },
  { id: "20", Icon: LocationIcon, drift: "site-backdrop-drift-b", size: "h-5 w-5", style: { left: "40%", top: "28%", animationDuration: "19s", animationDelay: "-2s" } },
  { id: "21", Icon: BeanIcon, drift: "site-backdrop-drift-c", size: "h-7 w-7 sm:h-8 sm:w-8", style: { right: "40%", top: "18%", animationDuration: "27s", animationDelay: "-13s" } },
  { id: "22", Icon: LeafIcon, drift: "site-backdrop-drift-a", size: "h-5 w-5 sm:h-7 sm:w-7", style: { left: "46%", bottom: "14%", animationDuration: "16s", animationDelay: "-6s" } },
];

/**
 * On menu and location pages, drives the global green backdrop with scroll
 * so the highlights move with the page instead of only pulsing green ↔ white in time.
 */
export default function SiteGreenBackdrop() {
  const pathname = usePathname();
  const scrollLinked = pathUsesScrollBackdrop(pathname);

  useEffect(() => {
    if (!scrollLinked) {
      document.documentElement.removeAttribute("data-site-green-scroll");
      document.documentElement.style.removeProperty("--site-green-scroll");
      return;
    }

    const root = document.documentElement;

    const update = () => {
      const el = document.scrollingElement;
      if (!el) return;
      const max = el.scrollHeight - window.innerHeight;
      const t = max > 0 ? el.scrollTop / max : 0;
      const clamped = Math.min(1, Math.max(0, t));
      root.style.setProperty("--site-green-scroll", String(clamped));
    };

    root.setAttribute("data-site-green-scroll", "");
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      root.removeAttribute("data-site-green-scroll");
      root.style.removeProperty("--site-green-scroll");
    };
  }, [scrollLinked, pathname]);

  return (
    <>
      <div className="site-green-backdrop" aria-hidden>
        <div className="site-green-rapid-bloom" aria-hidden />
      </div>
      <div className="site-backdrop-icons" aria-hidden>
        {BACKDROP_ICONS.map(({ id, Icon, drift, size, style }) => (
          <span key={id} className={`site-backdrop-icon ${drift}`} style={style} aria-hidden>
            <Icon className={size} />
          </span>
        ))}
      </div>
    </>
  );
}
