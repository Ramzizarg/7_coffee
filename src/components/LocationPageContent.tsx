"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { DEMO_PLACE, mapsDirectionsUrl, mapsEmbedUrl } from "@/data/location-demo";
import { LocationIcon } from "@/components/NavIcons";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ClockGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden>
      <path d="M12 21s-6.5-5.3-6.5-11a6.5 6.5 0 1 1 13 0c0 5.7-6.5 11-6.5 11Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function PhoneGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden>
      <path
        d="M6.5 4h3l1.5 4.5-2 1.2a12 12 0 0 0 5.3 5.3l1.2-2L20 14.5V17.5a2 2 0 0 1-2.2 2A18 18 0 0 1 4 6.2 2 2 0 0 1 6 4Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LocationPageContent() {
  const { lat, lng } = DEMO_PLACE;
  const embed = mapsEmbedUrl(lat, lng);
  const directions = mapsDirectionsUrl(lat, lng);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden text-white/90">
      <SiteHeader headerChromeVisible position="sticky" />

      <div className="relative flex-1 min-w-0 px-page pb-10 pt-5 sm:px-6 md:px-8 md:pb-14 md:pt-8 lg:mx-auto lg:max-w-[min(96rem,98vw)] lg:px-12 lg:pb-16 lg:pt-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="mx-auto w-full max-w-6xl"
        >
          <div className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-display-menu text-[10px] font-extrabold uppercase tracking-[0.38em] text-[#9dd9ce] sm:tracking-[0.42em]">
                Nous trouver
              </p>
              <h1 className="mt-3 max-w-xl font-serif text-3xl leading-[1.06] tracking-tight text-white sm:text-4xl md:text-[2.75rem]">
                Un lieu calme, à deux pas de la mer
              </h1>
              <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-white/55 md:text-[15px]">
                Adresse et horaires ci-dessous (données de démonstration). Remplacez-les par les vôtres dans{" "}
                <code className="max-w-full break-all rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/80 min-[400px]:text-[11px] sm:break-normal">
                  src/data/location-demo.ts
                </code>
                .
              </p>
            </div>
            <div className="flex w-full min-w-0 shrink-0 flex-col gap-2 min-[480px]:w-auto min-[480px]:flex-row min-[480px]:flex-wrap md:justify-end">
              <a
                href={directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full touch-manipulation items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:border-[#d6b497]/60 hover:bg-white/[0.14] min-[480px]:w-auto"
              >
                Itinéraire
              </a>
              <Link
                href="/menu"
                className="inline-flex min-h-11 w-full touch-manipulation items-center justify-center gap-2 rounded-full border border-[#d6b497]/45 bg-[#d6b497]/15 px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f5ebe3] transition hover:bg-[#d6b497]/25 min-[480px]:w-auto"
              >
                Menu boissons
              </Link>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8 lg:items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease, delay: 0.05 }}
              className="flex flex-col gap-4 lg:col-span-5"
            >
              <div className="rounded-3xl border border-white/14 bg-gradient-to-br from-[#0a3d32]/92 via-[#063028]/95 to-[#041a16]/98 p-6 shadow-[0_20px_48px_rgba(0,0,0,0.28)] sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] text-white shadow-inner">
                    <LocationIcon className="h-7 w-7" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display-menu text-[10px] font-bold uppercase tracking-[0.28em] text-[#9dd9ce]/90">
                      {DEMO_PLACE.venueLine}
                    </p>
                    <address className="mt-2 not-italic font-serif text-lg leading-snug text-white/95 sm:text-xl">
                      {DEMO_PLACE.street}
                      <br />
                      {DEMO_PLACE.district} {DEMO_PLACE.postalCode}
                      <br />
                      <span className="text-white/65">{DEMO_PLACE.country}</span>
                    </address>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-2xl border border-white/12 bg-[#04221c]/88 p-5 backdrop-blur-sm sm:min-h-[140px]">
                  <div className="flex items-center gap-2 text-[#d6b497]">
                    <ClockGlyph className="h-5 w-5 shrink-0" />
                    <h2 className="font-display-menu text-[10px] font-bold uppercase tracking-[0.22em] text-[#9dd9ce]">
                      Horaires
                    </h2>
                  </div>
                  <ul className="mt-4 space-y-3 font-sans text-sm text-white/80">
                    {DEMO_PLACE.hours.map((row) => (
                      <li key={row.days} className="flex flex-col gap-0.5 border-b border-white/[0.06] pb-3 last:border-0 last:pb-0">
                        <span className="text-[11px] uppercase tracking-[0.12em] text-white/45">{row.days}</span>
                        <span className="tabular-nums text-white/90">{row.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/12 bg-[#04221c]/88 p-5 backdrop-blur-sm sm:min-h-[140px]">
                  <div className="flex items-center gap-2 text-[#d6b497]">
                    <PhoneGlyph className="h-5 w-5 shrink-0" />
                    <h2 className="font-display-menu text-[10px] font-bold uppercase tracking-[0.22em] text-[#9dd9ce]">
                      Contact
                    </h2>
                  </div>
                  <p className="mt-4 font-sans text-sm text-white/55">Réservations et groupes</p>
                  <a
                    href={DEMO_PLACE.phoneHref}
                    className="mt-1 inline-block font-display-menu text-lg font-semibold tracking-wide text-white transition hover:text-[#d6b497]"
                  >
                    {DEMO_PLACE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.09] bg-white/[0.04] p-5">
                <div className="flex items-center gap-2 text-[#d6b497]">
                  <PinGlyph className="h-5 w-5 shrink-0" />
                  <h2 className="font-display-menu text-[10px] font-bold uppercase tracking-[0.22em] text-[#9dd9ce]">
                    Accès
                  </h2>
                </div>
                <p className="mt-3 font-sans text-sm leading-relaxed text-white/55">{DEMO_PLACE.note}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <div className="relative h-[min(48vh,360px)] min-h-[220px] overflow-hidden rounded-2xl border border-white/14 shadow-[0_24px_56px_rgba(0,0,0,0.35)] min-[400px]:rounded-3xl sm:h-[min(56vh,480px)] sm:min-h-0 lg:h-full lg:min-h-[min(640px,78vh)]">
                <div
                  className="pointer-events-none absolute inset-0 z-[1] rounded-3xl ring-1 ring-inset ring-white/10"
                  aria-hidden
                />
                <iframe
                  title="Carte — emplacement indicatif"
                  src={embed}
                  className="absolute inset-0 z-0 h-full w-full border-0 grayscale-[0.15] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="mt-3 text-center font-sans text-[11px] leading-relaxed text-white/40 lg:text-left">
                Carte fournie à titre indicatif — vérifiez l’itinéraire avant le déplacement.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <SiteFooter />
    </div>
  );
}
