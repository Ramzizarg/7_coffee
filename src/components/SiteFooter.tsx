import { BeanIcon, LeafIcon, LocationIcon } from "@/components/NavIcons";
import Link from "next/link";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function DribbbleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="12" cy="12" r="9" />
      <path d="M6 7.5c5.4 2.1 8.6 6.1 10.1 12.2" />
      <path d="M4 13.2c5-1.7 9.5-1.7 15.2.3" />
      <path d="M14.7 3.8c-1 2.6-2.2 5-4.1 7.2" />
    </svg>
  );
}

function BehanceIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M3.5 7.5h6.2a3 3 0 0 1 0 6H3.5v-6Z" />
      <path d="M3.5 13.5h6.9a3 3 0 0 1 0 6H3.5v-6Z" />
      <path d="M14 12.6h6.4a3.2 3.2 0 1 0-6.4 0v3.5a3.2 3.2 0 1 0 6.4 0" />
      <path d="M14 9h6.4" />
    </svg>
  );
}

export default function SiteFooter() {
  return (
    <footer className="relative z-20 mt-auto border-t border-[#7f5a43]/40 bg-[#2e1b12] px-page py-10 pb-page sm:py-12 md:px-10 md:py-14">
      <div className="mx-auto grid w-full max-w-7xl min-w-0 gap-8 sm:gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div id="origine" className="scroll-mt-24 min-w-0 sm:scroll-mt-28 md:scroll-mt-36">
          <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-white/70 min-[400px]:text-xs min-[400px]:tracking-[0.28em]">
            7 coffee
          </p>
          <h3 className="mt-3 max-w-xl text-balance font-serif text-2xl leading-snug text-white/90 min-[400px]:text-3xl md:text-4xl">
            Infuse lentement, partage chaleureusement, cree pour les vrais moments.
          </h3>
          <p className="mt-3 max-w-xl text-pretty font-sans text-sm leading-relaxed text-white/70">
            Nous sourcons de facon responsable, torrefions avec precision et pensons chaque tasse pour les personnes
            qui aiment la saveur et l&apos;atmosphere.
          </p>
          <div id="menu" className="mt-4 flex flex-wrap items-center gap-2 scroll-mt-24 sm:scroll-mt-28 md:scroll-mt-36">
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 font-sans text-[11px] text-white/75 min-[400px]:gap-2 min-[400px]:px-3 min-[400px]:text-xs">
              <LeafIcon />
              Approvisionnement ethique
            </span>
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 font-sans text-[11px] text-white/75 min-[400px]:gap-2 min-[400px]:px-3 min-[400px]:text-xs">
              <BeanIcon />
              Torrefaction en petite serie
            </span>
          </div>
        </div>

        <div id="commander" className="min-w-0 scroll-mt-24 sm:scroll-mt-28 md:scroll-mt-36">
          <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-white/60 min-[400px]:text-xs min-[400px]:tracking-[0.26em]">
            Restez informe
          </p>
          <p className="mt-2 max-w-sm text-pretty font-sans text-sm leading-relaxed text-white/70">
            Recevez les nouveautes saisonnieres, des ateliers latte art et un acces anticipe aux torrefactions
            limitees.
          </p>
          <form className="mt-5 flex min-w-0 flex-col gap-3 sm:flex-row sm:items-stretch">
            <input
              type="email"
              placeholder="Votre e-mail"
              inputMode="email"
              autoComplete="email"
              className="min-h-12 w-full min-w-0 rounded-full border border-white/20 bg-white/10 px-4 py-3 font-sans text-base text-white/90 [font-size:max(16px,0.875rem)] outline-none placeholder:text-white/45 focus:border-[#d6b497]/70 min-[400px]:px-5"
            />
            <button
              type="submit"
              className="min-h-12 w-full shrink-0 touch-manipulation rounded-full bg-[#d6b497] px-5 py-3 font-sans text-xs uppercase tracking-[0.16em] text-[#2e1b12] transition hover:bg-[#dfc3aa] sm:min-w-[10rem] sm:max-w-[12rem] md:w-auto"
            >
              S&apos;abonner
            </button>
          </form>
          <div
            id="location"
            className="mt-4 flex flex-wrap items-stretch gap-2 scroll-mt-24 font-sans text-[10px] uppercase tracking-[0.12em] text-white/65 min-[400px]:gap-2.5 min-[400px]:text-xs min-[400px]:tracking-[0.16em] sm:scroll-mt-28 sm:items-center sm:gap-3 md:scroll-mt-36"
          >
            <Link
              href="/location"
              className="inline-flex min-h-11 min-w-0 max-w-full touch-manipulation items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 transition hover:text-white/95 min-[400px]:px-3 min-[400px]:py-2"
            >
              <LocationIcon className="h-3.5 w-3.5" />
              Plan et horaires
            </Link>
            <a
              href="https://www.instagram.com/little_garden26/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 min-w-0 max-w-full touch-manipulation items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 transition hover:text-white/95 min-[400px]:px-3 min-[400px]:py-2"
            >
              <InstagramIcon />
              Instagram
            </a>
            <a
              href="#"
              className="inline-flex min-h-11 min-w-0 max-w-full touch-manipulation items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 transition hover:text-white/95 min-[400px]:px-3 min-[400px]:py-2"
            >
              <DribbbleIcon />
              Dribbble
            </a>
            <a
              href="#"
              className="inline-flex min-h-11 min-w-0 max-w-full touch-manipulation items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 transition hover:text-white/95 min-[400px]:px-3 min-[400px]:py-2"
            >
              <BehanceIcon />
              Behance
            </a>
          </div>
        </div>
      </div>

        <div className="mx-auto mt-8 flex w-full max-w-7xl min-w-0 flex-col items-center gap-3 border-t border-[#7f5a43]/35 pt-6 text-center font-sans text-[11px] text-white/55 min-[400px]:text-xs sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:text-left">
        <p className="min-w-0 shrink">© 7 coffee. Tous droits réservés.</p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-end sm:gap-y-2">
          <a
            href="#"
            className="inline-flex min-h-11 items-center justify-center px-2 touch-manipulation leading-none transition hover:text-white/85 sm:min-h-0 sm:px-0"
          >
            Confidentialite
          </a>
          <a
            href="#"
            className="inline-flex min-h-11 items-center justify-center px-2 touch-manipulation leading-none transition hover:text-white/85 sm:min-h-0 sm:px-0"
          >
            Conditions
          </a>
          <a
            href="#"
            className="inline-flex min-h-11 items-center justify-center px-2 touch-manipulation leading-none transition hover:text-white/85 sm:min-h-0 sm:px-0"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
