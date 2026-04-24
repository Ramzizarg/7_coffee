"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BeanIcon, HamburgerIcon, LeafIcon, LocationIcon, NavChevron } from "@/components/NavIcons";

type SiteHeaderProps = {
  /** When false, header bar is hidden (e.g. home hero still loading). */
  headerChromeVisible?: boolean;
  /** `overlay`: absolute bar over full-bleed hero (home). `sticky`: sticky bar for normal pages (menu). */
  position?: "overlay" | "sticky";
};

export default function SiteHeader({ headerChromeVisible = true, position = "overlay" }: SiteHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [navPortalReady, setNavPortalReady] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const prevMobileNavOpen = useRef(false);

  const isHome = pathname === "/";
  const origineHref = isHome ? "#origine" : "/#origine";
  const commanderHref = isHome ? "#commander" : "/#commander";

  /** Ligne active (soulignement) — même logique qu’`aria-current`. */
  const desktopNavItem = (active: boolean) =>
    `inline-flex shrink-0 items-center gap-2 border-b-[3px] pb-0.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)] transition-colors [&>svg]:h-4 [&>svg]:w-4 md:[&>svg]:h-[1.125rem] md:[&>svg]:w-[1.125rem] ${
      active ? "border-white text-white" : "border-transparent text-white/90 hover:border-white/55 hover:text-white"
    }`;

  const mobileLinks = useMemo(
    () =>
      [
        { href: origineHref, label: "Origine", Icon: LeafIcon },
        { href: "/menu", label: "Menu", Icon: BeanIcon },
        { href: "/location", label: "Location", Icon: LocationIcon },
        { href: commanderHref, label: "Commande", Icon: BeanIcon },
      ] as const,
    [commanderHref, origineHref]
  );

  const closeMobileNav = useCallback(() => setMobileNavOpen(false), []);

  const navigateFromMenu = useCallback(
    (href: string) => {
      closeMobileNav();
      window.setTimeout(() => {
        if (href.startsWith("/#")) {
          const hash = href.slice(href.indexOf("#"));
          router.push(href);
          window.setTimeout(() => {
            document.querySelector<HTMLElement>(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 200);
          return;
        }
        if (href.startsWith("/")) {
          router.push(href);
          return;
        }
        document.querySelector<HTMLElement>(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 90);
    },
    [closeMobileNav, router]
  );

  useEffect(() => {
    if (!mobileNavOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileNavOpen]);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobileNav();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileNavOpen, closeMobileNav]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setMobileNavOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setNavPortalReady(true);
  }, []);

  useEffect(() => {
    if (prevMobileNavOpen.current && !mobileNavOpen) {
      menuButtonRef.current?.focus();
    }
    prevMobileNavOpen.current = mobileNavOpen;
  }, [mobileNavOpen]);

  const shellClass =
    position === "overlay"
      ? `pointer-events-none absolute top-0 left-0 w-full min-w-0 px-page pt-header-safe md:px-10 md:pt-7 ${
          mobileNavOpen ? "z-[125]" : "z-[100]"
        }`
      : `sticky top-0 z-[100] isolate w-full min-w-0 px-page pt-header-safe md:px-10 md:pt-7 bg-transparent`;

  return (
    <>
      <header className={shellClass}>
        <div
          className={`mx-auto max-w-7xl transition-opacity duration-500 ease-out ${
            headerChromeVisible && !mobileNavOpen ? "pointer-events-auto opacity-100" : "pointer-events-none invisible opacity-0"
          }`}
        >
          <div className="relative flex min-w-0 w-full max-w-full items-center rounded-full border-2 border-white/55 bg-transparent px-3 py-2.5 shadow-[0_4px_32px_rgba(0,30,20,0.1)] min-[400px]:px-4 sm:px-5 md:px-7 md:py-3.5">
            <div className="flex min-w-0 flex-1 items-center justify-start">
              <Link
                href="/"
                className="inline-flex min-w-0 items-center gap-2.5 font-serif text-xl tracking-wide text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.32)] transition hover:text-white/95 md:text-[1.7rem] md:leading-tight"
              >
                <LeafIcon className="relative top-[0.04em] h-[1em] w-[1em] shrink-0" aria-hidden />
                <span className="truncate leading-[1.05]">7 coffee</span>
              </Link>
            </div>
            <nav
              className="absolute left-1/2 top-1/2 z-[1] hidden w-full max-w-[min(100%,42rem)] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-6 px-4 font-sans text-[0.8125rem] font-medium uppercase tracking-[0.26em] sm:gap-8 sm:text-sm lg:flex"
              aria-label="Navigation principale"
            >
              <a
                href={origineHref}
                className={desktopNavItem(isHome)}
                aria-current={isHome ? "page" : undefined}
              >
                <LeafIcon />
                Origine
              </a>
              <Link
                href="/menu"
                className={desktopNavItem(pathname === "/menu")}
                aria-current={pathname === "/menu" ? "page" : undefined}
              >
                <BeanIcon />
                Menu
              </Link>
              <Link
                href="/location"
                className={desktopNavItem(pathname === "/location")}
                aria-current={pathname === "/location" ? "page" : undefined}
              >
                <LocationIcon />
                Location
              </Link>
            </nav>
            <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
              <button
                ref={menuButtonRef}
                type="button"
                className={`inline-flex h-10 w-10 shrink-0 touch-manipulation items-center justify-center rounded-full border-2 text-white transition active:scale-[0.97] lg:hidden ${
                  mobileNavOpen
                    ? "border-white/70 bg-white/15 ring-2 ring-white/35 hover:bg-white/20"
                    : "border-white/50 hover:bg-white/10"
                }`}
                aria-label={mobileNavOpen ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={mobileNavOpen}
                aria-controls="mobile-nav"
                onClick={() => setMobileNavOpen((o) => !o)}
              >
                <HamburgerIcon open={mobileNavOpen} />
              </button>
              <a
                href={commanderHref}
                className="hidden min-w-0 items-center gap-1.5 rounded-full border-2 border-white/50 px-2.5 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-white/12 active:scale-[0.98] min-[400px]:gap-2 min-[400px]:px-3 sm:text-xs sm:tracking-[0.16em] md:inline-flex md:px-5 md:py-2 md:text-sm md:tracking-[0.18em] lg:gap-2"
              >
                <BeanIcon />
                Commande
              </a>
            </div>
          </div>
        </div>
      </header>

      {navPortalReady
        ? createPortal(
            <AnimatePresence mode="sync">
              {mobileNavOpen ? (
                <motion.div
                  key="mobile-nav-layer"
                  id="mobile-nav"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menu de navigation"
                  className="fixed inset-0 z-[110] bg-transparent backdrop-blur-[10px] lg:hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                >
                  <button
                    type="button"
                    className="absolute inset-0 z-0 bg-transparent"
                    aria-label="Fermer le menu"
                    onClick={closeMobileNav}
                  />
                  <div className="relative z-[1] h-full min-h-0 w-full">
                    <p className="pointer-events-none absolute left-0 right-0 top-[max(0.35rem,env(safe-area-inset-top))] z-[2] text-center font-serif text-xs tracking-wide text-white/90 min-[400px]:text-sm">
                      7 coffee
                    </p>
                    <div className="pointer-events-auto absolute right-0 top-0 z-[2] flex max-h-[min(56vh,calc(100dvh-4.5rem))] w-full max-w-[min(13.25rem,calc(100vw-0.75rem))] flex-col items-end gap-1.5 overflow-y-auto overflow-x-hidden pl-1.5 pb-2.5 pr-[max(0.5rem,env(safe-area-inset-right,0px))] pt-[max(0.35rem,env(safe-area-inset-top,0px))] min-[400px]:max-w-[min(14.25rem,calc(100vw-1rem))] min-[400px]:pl-2 min-[400px]:pb-3 min-[400px]:pr-[max(0.75rem,env(safe-area-inset-right,0px))]">
                      <button
                        type="button"
                        onClick={closeMobileNav}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2e1b12] text-white shadow-md ring-1 ring-white/60 transition hover:bg-[#3d261c] active:scale-[0.96] min-[400px]:h-8 min-[400px]:w-8"
                        aria-label="Fermer le menu"
                      >
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                        </svg>
                      </button>
                      <motion.nav
                        className="w-full"
                        aria-label="Navigation"
                        initial="hidden"
                        animate="show"
                        variants={{
                          hidden: {},
                          show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
                        }}
                      >
                        {mobileLinks.map(({ href, label, Icon }) => {
                          const mobileActive =
                            (href === origineHref && isHome) ||
                            (href === "/menu" && pathname === "/menu") ||
                            (href === "/location" && pathname === "/location");
                          return (
                          <motion.button
                            key={href}
                            type="button"
                            variants={{
                              hidden: { opacity: 0, x: 10 },
                              show: { opacity: 1, x: 0, transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] } },
                            }}
                            onClick={() => navigateFromMenu(href)}
                            aria-current={mobileActive ? "page" : undefined}
                            className={`group mb-1 flex w-full items-center gap-1.5 rounded-lg border border-[#2e1b12]/12 border-l-[3px] bg-white py-1.5 pl-1.5 pr-2 shadow-[0_3px_16px_rgba(46,27,18,0.14)] transition hover:border-[#2e1b12]/22 hover:bg-white active:scale-[0.99] min-[400px]:gap-2 min-[400px]:rounded-xl min-[400px]:pl-1.5 min-[400px]:pr-2.5 min-[400px]:py-2 ${
                              mobileActive ? "border-l-background ring-1 ring-background/20" : "border-l-transparent"
                            }`}
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#d6b497]/55 bg-[#f5ebe3] text-[#2e1b12] transition group-hover:border-[#c9a882] group-hover:bg-[#efe4d9] min-[400px]:h-8 min-[400px]:w-8 min-[400px]:rounded-lg">
                              <Icon className="h-[0.9rem] w-[0.9rem] min-[400px]:h-3.5 min-[400px]:w-3.5" />
                            </span>
                            <span className="font-display-menu min-w-0 flex-1 text-right text-[9px] font-bold uppercase leading-tight tracking-[0.16em] text-[#2e1b12] group-hover:text-[#1a100c] min-[400px]:text-[10px] min-[400px]:tracking-[0.18em] min-[500px]:tracking-[0.2em]">
                              {label}
                            </span>
                            <NavChevron className="h-3.5 w-3.5 shrink-0 text-[#5c4032]/40 transition group-hover:translate-x-0.5 group-hover:text-[#5c4032]/70" />
                          </motion.button>
                        );
                        })}
                      </motion.nav>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </>
  );
}
