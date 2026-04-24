"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { CoffeeCupIcon, MarkSevenIcon } from "@/components/NavIcons";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { formatDT, MENU_SECTIONS } from "@/data/menu-carte";

const bookEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
/** Livre fermé : un petit scroll vers le bas au-delà de ce seuil ouvre la carte. */
const SCROLL_OPEN_PX = 32;
/** Livre ouvert : en revenant dans cette zone (après être allé plus bas), la couverture se referme. */
const SCROLL_TOP_CLOSE_PX = 48;

const springPage = (delay: number) => ({
  type: "spring" as const,
  stiffness: 118,
  damping: 20,
  mass: 0.7,
  delay: delay > 0 ? delay : 0,
});

function book3dTransition(
  open: boolean,
  reduceMotion: boolean,
  delay: number,
  bookEaseVal: typeof bookEase
) {
  if (reduceMotion) return { duration: 0 };
  if (open) return springPage(delay);
  return { duration: 0.5, ease: bookEaseVal };
}

/** Colonne gauche = carte (surface unie, accent vert) — coins arrondis en mobile, reliure en desktop. */
const asideShellClass =
  "relative z-10 flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden border-l-2 border-l-background/50 max-lg:rounded-2xl max-lg:border max-lg:border-white/12 max-lg:shadow-[0_20px_50px_rgba(0,0,0,0.28),0_0_0_1px_rgba(255,255,255,0.04)_inset] max-lg:ring-1 max-lg:ring-inset max-lg:ring-white/[0.07] lg:w-[38%] lg:rounded-l-3xl lg:rounded-r-none lg:self-stretch lg:border lg:border-r-0 lg:border-white/12 lg:shadow-[-16px_14px_40px_rgba(0,0,0,0.4)]";

const sectionShellClass =
  "relative z-10 flex h-full min-h-0 w-full min-w-0 flex-col self-stretch bg-[#04221c]/95 px-5 pb-6 pt-6 sm:px-7 sm:pb-8 sm:pt-7 lg:w-[62%] lg:rounded-l-none lg:rounded-r-3xl lg:border lg:border-l-0 lg:border-white/12 lg:px-10 lg:pb-10 lg:pl-12 lg:shadow-[16px_18px_48px_rgba(0,0,0,0.32)]";

function MenuPageIntroColumn() {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col bg-gradient-to-b from-[#050f0c] via-[#040c09] to-[#020705]">
      {/* Fond : halo + profondeur */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 90% 45% at 50% 0%, rgba(75,188,138,0.16), transparent 50%), linear-gradient(180deg, rgba(255,255,255,0.03) 0%, transparent 45%)",
        }}
        aria-hidden
      />
      <header className="relative shrink-0 px-5 pt-6 pb-5 sm:px-6 sm:pt-7 sm:pb-5 lg:px-9 lg:pt-8 lg:pb-6">
        <p className="font-sans text-[0.6rem] font-bold uppercase leading-none tracking-[0.32em] text-white/70 sm:text-[0.65rem] sm:tracking-[0.36em]">La carte</p>
        <h1 className="mt-4 text-pretty sm:mt-5">
          <span className="inline-flex flex-wrap items-baseline justify-center gap-x-2.5 sm:justify-start sm:gap-x-3">
            <span className="font-sans text-[2.75rem] font-bold leading-[0.88] tabular-nums tracking-tight text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[3.2rem]">7</span>
            <span className="max-w-[12ch] font-serif text-2xl font-semibold leading-[1.1] tracking-[-0.02em] text-white/95 sm:max-w-none sm:text-[1.75rem] sm:leading-tight lg:max-w-[16ch] lg:text-[1.85rem]">
              Boissons <span className="text-white/90">&amp; douceurs</span>
            </span>
          </span>
        </h1>
        <p className="mx-auto mt-3.5 max-w-sm text-center font-sans text-[0.8125rem] leading-relaxed text-white/50 sm:mx-0 sm:text-left sm:text-sm">
          Prix indicatifs en dinars tunisiens (DT).
        </p>
        <p className="mx-auto mt-3 max-w-md text-center font-serif text-[0.9rem] italic leading-relaxed text-[#9bc4b4] sm:mx-0 sm:mt-3.5 sm:text-left sm:text-[0.95rem] sm:leading-snug lg:max-w-[24ch] lg:text-[0.98rem]">
          « Du grain à la tasse, une même exigence. »
        </p>
      </header>
      {/* Filet de séparation type reliure */}
      <div
        className="relative mx-5 h-px shrink-0 bg-gradient-to-r from-transparent via-white/18 to-transparent sm:mx-6 lg:mx-8"
        aria-hidden
      />
      <div
        className="relative flex min-h-40 flex-1 flex-col items-center justify-center px-5 py-8 sm:min-h-48 sm:px-6 sm:py-10 lg:min-h-0 lg:rounded-bl-3xl lg:px-8 lg:py-10"
        aria-label="Café"
      >
        <div className="relative z-[1] flex flex-col items-center justify-center gap-0">
          <CoffeeCupIcon className="h-[5.5rem] w-[5.5rem] text-[#9dd9ce] sm:h-28 sm:w-28 md:h-32 md:w-32 lg:h-36 lg:w-36" />
          <p className="-mt-1 font-display-menu text-center text-[0.65rem] font-extrabold uppercase leading-tight tracking-[0.32em] text-white/75 min-[400px]:-mt-1.5 min-[400px]:text-xs min-[400px]:tracking-[0.36em] sm:-mt-2">
            7 coffee
          </p>
        </div>
        <div
          className="pointer-events-none absolute bottom-0 left-4 right-4 h-px max-lg:block lg:hidden"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(75,188,138,0.38) 30%, rgba(75,188,138,0.26) 70%, transparent)",
          }}
          aria-hidden
        />
      </div>
    </div>
  );
}

function MenuPageGridColumn() {
  return (
    <>
      <div className="w-full overflow-x-hidden pb-1">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-2 md:gap-x-10 md:gap-y-12 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-10 xl:gap-x-10">
          {MENU_SECTIONS.map((section) => (
            <div key={section.title} className="min-w-0 scroll-mt-32">
              <div className="mb-4 border-b border-white/10 pb-3 lg:mb-5 lg:pb-4">
                <h2 className="font-serif text-lg text-white sm:text-xl lg:text-2xl">{section.title}</h2>
                {section.subtitle ? <p className="mt-2 font-sans text-sm leading-snug text-white/50">{section.subtitle}</p> : null}
              </div>
              <ul className="divide-y divide-white/[0.07]">
                {section.items.map((item) => (
                  <li
                    key={item.name}
                    className="group flex flex-col gap-1 py-3.5 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 lg:py-3"
                  >
                    <div className="min-w-0 flex-1 pr-1">
                      <p className="font-sans text-[14px] font-medium tracking-wide text-white/95 lg:text-[15px]">{item.name}</p>
                      {item.description ? (
                        <p className="mt-1 break-words font-sans text-xs leading-relaxed text-white/45 lg:text-sm">{item.description}</p>
                      ) : null}
                    </div>
                    <p className="shrink-0 self-start font-display-menu text-sm font-bold tabular-nums tracking-wide text-[#d6b497] sm:self-auto sm:text-right lg:text-base">
                      {formatDT(item.priceMillimes)} <span className="text-[0.7em] font-semibold text-white/50">DT</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-6 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 font-sans text-xs leading-relaxed text-white/45 sm:mt-8">
        Prix TTC indicatifs — service sur place ou à emporter selon disponibilité. Allergènes sur demande.
      </p>
    </>
  );
}

export default function MenuPageContent() {
  const [useBook3d, setUseBook3d] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;
  const hasLeftTopZone = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () => setUseBook3d(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY ?? document.documentElement.scrollTop ?? 0;
      if (!bookOpen) {
        if (y > SCROLL_OPEN_PX) {
          setBookOpen(true);
        }
        return;
      }
      if (y > SCROLL_TOP_CLOSE_PX) {
        hasLeftTopZone.current = true;
        return;
      }
      if (y <= SCROLL_TOP_CLOSE_PX && hasLeftTopZone.current) {
        setBookOpen(false);
        hasLeftTopZone.current = false;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [bookOpen]);

  const open = bookOpen;

  const openBookFromCover = useCallback(() => {
    hasLeftTopZone.current = false;
    setBookOpen(true);
  }, []);

  /** Mobile : le bloc intérieur glisse légèrement. */
  const innerAnimateMobile = open
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 6 };

  const openTransition = (delay: number) =>
    reduceMotion
      ? { duration: 0 }
      : {
          duration: useBook3d ? 0.78 : 0.45,
          ease: bookEase,
          delay: open && useBook3d ? delay : 0,
        };

  /** Page gauche : pivot sur la charnière centrale (bord droit = reliure). */
  const leftPage3d = useBook3d
    ? open
      ? { opacity: 1, rotateY: 0, z: 2 }
      : { opacity: 0, rotateY: 40, z: 0 }
    : undefined;

  /** Page droite : pivot sur la charnière (bord gauche). */
  const rightPage3d = useBook3d
    ? open
      ? { opacity: 1, rotateY: 0, z: 1 }
      : { opacity: 0, rotateY: -40, z: 0 }
    : undefined;

  /** Couverture : pivot sur la tranche (spine à gauche) ; ouverture de livre réelle. */
  const coverAnimate = useBook3d
    ? open
      ? { rotateY: -98, z: -5, opacity: 0 }
      : { rotateY: 0, z: 4, opacity: 1 }
    : open
      ? { opacity: 0, y: -12, scale: 0.99 }
      : { opacity: 1, y: 0, scale: 1 };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden text-white/90">
      <SiteHeader headerChromeVisible position="sticky" />

      <div className="relative flex-1 min-w-0 px-page pb-10 pt-5 sm:px-6 md:px-8 md:pb-12 md:pt-8 lg:mx-auto lg:max-w-[min(96rem,98vw)] lg:px-12 lg:pb-16 lg:pt-10">
        <div
          className={`mx-auto w-full justify-center lg:flex lg:max-w-[min(88rem,96vw)] ${
            useBook3d ? "lg:[perspective:2000px] lg:[perspective-origin:50%_32%]" : ""
          }`}
        >
          <div
            className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.2)] lg:flex-row lg:overflow-visible lg:rounded-none lg:border-0 lg:shadow-none ${
              !open ? "min-h-[min(70vh,620px)]" : ""
            }`}
            style={useBook3d ? { transformStyle: "preserve-3d" } : undefined}
          >
            {/* Couverture : seule “face” visible quand le livre est fermé (haut de page) */}
            <motion.div
              className={`absolute inset-0 z-[25] flex items-center justify-center overflow-hidden rounded-2xl border-2 border-[#3d261c]/80 bg-gradient-to-br from-[#2a1810] via-[#1a0f0c] to-[#0d0806] shadow-[0_24px_60px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] ${
                open ? "pointer-events-none" : "pointer-events-auto cursor-pointer"
              }`}
              style={
                useBook3d
                  ? {
                      transformOrigin: "left center",
                      transformStyle: "preserve-3d",
                      backfaceVisibility: "hidden",
                    }
                  : undefined
              }
              initial={false}
              animate={coverAnimate}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : useBook3d
                    ? {
                        type: "spring",
                        stiffness: 82,
                        damping: 19,
                        mass: 0.8,
                      }
                    : { duration: 0.5, ease: bookEase }
              }
              aria-hidden={open}
              role={!open ? "button" : undefined}
              tabIndex={!open ? 0 : -1}
              aria-label={!open ? "Ouvrir la carte" : undefined}
              onClick={openBookFromCover}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openBookFromCover();
                }
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 3px), repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0 1px, transparent 1px 3px)",
                }}
              />
              <div className="pointer-events-none absolute left-0 top-0 h-full w-3 bg-gradient-to-r from-black/45 to-transparent sm:w-4" />
              <div className="relative z-[1] flex max-w-sm flex-col items-center px-4 text-center min-[400px]:px-8 sm:max-w-md">
                <p className="font-display-menu text-[10px] font-extrabold uppercase tracking-[0.4em] text-[#c4a882] sm:tracking-[0.45em]">7 coffee</p>
                <MarkSevenIcon className="mt-6 h-16 w-12 text-[#e8d5c4] drop-shadow-lg sm:h-20 sm:w-16" />
                <p className="mt-5 font-serif text-2xl leading-tight text-[#f0e6dc] sm:text-3xl">La carte</p>
                <p className="mt-2 font-serif text-lg text-[#b8a08c] sm:text-xl">Boissons &amp; douceurs</p>
                <p className="mt-8 font-sans text-xs leading-relaxed text-white/50 sm:mt-10 sm:text-sm">
                  Cliquez ou faites défiler un peu pour ouvrir la carte
                </p>
              </div>
            </motion.div>

            {(() => {
              const bookInnerClass = `relative z-10 flex w-full flex-1 flex-col items-stretch lg:min-h-0 lg:flex-row ${
                !open ? "pointer-events-none min-h-0 max-h-0 select-none overflow-hidden" : ""
              } ${open ? "overflow-visible" : ""}`;

              if (!useBook3d) {
                return (
                  <motion.div
                    className={bookInnerClass}
                    initial={false}
                    animate={innerAnimateMobile}
                    transition={openTransition(0.1)}
                    aria-hidden={!open}
                  >
                    <aside className={asideShellClass}>
                      <MenuPageIntroColumn />
                    </aside>
                    <section className={sectionShellClass} aria-label="Liste des boissons">
                      <MenuPageGridColumn />
                    </section>
                  </motion.div>
                );
              }

              return (
                <div
                  className={bookInnerClass}
                  style={{ transformStyle: "preserve-3d" }}
                  aria-hidden={!open}
                >
                  <motion.aside
                    className={`${asideShellClass} [transform-style:preserve-3d] lg:shadow-[-6px_0_32px_rgba(0,0,0,0.4)]`}
                    style={{ transformOrigin: "right center" }}
                    initial={false}
                    animate={leftPage3d}
                    transition={book3dTransition(open, reduceMotion, 0.14, bookEase)}
                  >
                    <MenuPageIntroColumn />
                  </motion.aside>
                  <motion.section
                    className={`${sectionShellClass} [transform-style:preserve-3d] lg:shadow-[7px_0_30px_rgba(0,0,0,0.32)]`}
                    style={{ transformOrigin: "left center" }}
                    initial={false}
                    animate={rightPage3d}
                    transition={book3dTransition(open, reduceMotion, 0.26, bookEase)}
                    aria-label="Liste des boissons"
                  >
                    <MenuPageGridColumn />
                  </motion.section>
                </div>
              );
            })()}
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
