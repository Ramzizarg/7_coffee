"use client";

import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { brandBackground } from "@/lib/brand-color";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const FRAME_COUNT = 78;
/** Index 0 = première image (test_coffee_001) ; tout le défilement couvre les 78 images. */
const FIRST_SCROLL_FRAME = 0;
const LAST_SCROLL_FRAME = FRAME_COUNT - 1;
const BG_COLOR = brandBackground;
const MAX_RENDER_DPR = 3;
const QUALITY_BOOST = 1.25;
const FRAME_PATHS = Array.from({ length: FRAME_COUNT }, (_, index) => {
  const frameNumber = String(index + 1).padStart(3, "0");
  return `/test_coffee_frames/test_coffee_${frameNumber}.png`;
});

type OverlayCopy = {
  text: string;
  align: "left" | "center" | "right";
  range: [number, number];
};

const overlays: OverlayCopy[] = [
  { text: "7 coffee. Origine pure.", align: "center", range: [0, 0.15] },
  { text: "Le voyage commence avec la cerise.", align: "left", range: [0.25, 0.4] },
  { text: "Torréfie pour la profondeur. Moulu pour la saveur.", align: "right", range: [0.5, 0.65] },
  { text: "Fait pour les homies.", align: "center", range: [0.8, 1] },
];

function getCoverSize(containerW: number, containerH: number, imageW: number, imageH: number) {
  const ratio = Math.max(containerW / imageW, containerH / imageH);
  return {
    width: imageW * ratio,
    height: imageH * ratio,
  };
}

function getOverlayClasses(align: OverlayCopy["align"]) {
  if (align === "left") return "items-start text-left";
  if (align === "right") return "items-end text-right";
  return "items-center text-center";
}

export default function CoffeeScroll() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const activeFrameRef = useRef(FIRST_SCROLL_FRAME);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    const html = document.documentElement;
    const body = document.body;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    html.scrollTop = 0;
    body.scrollTop = 0;
    window.scrollTo(0, 0);

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        html.scrollTop = 0;
        body.scrollTop = 0;
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.history.scrollRestoration = previous;
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const frameIndex = useTransform(scrollYProgress, [0, 1], [FIRST_SCROLL_FRAME, LAST_SCROLL_FRAME]);

  const openingHeroOpacity = useTransform(scrollYProgress, [0, 0.04, 0.09, 0.13], [1, 1, 1, 0]);

  const overlayOpacityOne = useTransform(scrollYProgress, [0.07, 0.11, 0.2, 0.28], [0, 1, 1, 0]);
  const overlayOpacityTwo = useTransform(scrollYProgress, [0.22, 0.28, 0.42, 0.5], [0, 1, 1, 0]);
  const overlayOpacityThree = useTransform(scrollYProgress, [0.44, 0.5, 0.64, 0.72], [0, 1, 1, 0]);
  const overlayOpacityFour = useTransform(scrollYProgress, [0.68, 0.76, 0.9, 0.98], [0, 1, 1, 0]);
  const overlayOpacities = [
    overlayOpacityOne,
    overlayOpacityTwo,
    overlayOpacityThree,
    overlayOpacityFour,
  ];

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const nextFrame = Math.min(LAST_SCROLL_FRAME, Math.max(FIRST_SCROLL_FRAME, Math.round(latest)));
    activeFrameRef.current = nextFrame;
  });

  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const loadedImages: HTMLImageElement[] = new Array(FRAME_COUNT);

    FRAME_PATHS.forEach((path, index) => {
      const image = new Image();

      image.onload = () => {
        loaded += 1;
        loadedImages[index] = image;
        if (!cancelled) {
          setLoadingProgress((loaded / FRAME_COUNT) * 100);
          if (loaded === FRAME_COUNT) {
            imagesRef.current = loadedImages;
            setIsLoaded(true);
          }
        }
      };

      image.onerror = () => {
        loaded += 1;
        if (!cancelled) {
          setLoadingProgress((loaded / FRAME_COUNT) * 100);
          if (loaded === FRAME_COUNT) {
            imagesRef.current = loadedImages.filter(Boolean);
            setIsLoaded(true);
          }
        }
      };

      image.decoding = "sync";
      image.src = path;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let rafId = 0;
    let lastFrame = -1;

    const drawFrame = () => {
      const frame = activeFrameRef.current;
      const image = imagesRef.current[frame];

      if (image && frame !== lastFrame) {
        const dpr = Math.min((window.devicePixelRatio || 1) * QUALITY_BOOST, MAX_RENDER_DPR);
        const vv = window.visualViewport;
        const width = Math.max(0, Math.round(vv?.width ?? window.innerWidth));
        const height = Math.max(0, Math.round(vv?.height ?? window.innerHeight));

        if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
          canvas.width = Math.floor(width * dpr);
          canvas.height = Math.floor(height * dpr);
          canvas.style.width = `${width}px`;
          canvas.style.height = `${height}px`;
        }

        context.setTransform(dpr, 0, 0, dpr, 0, 0);
        context.fillStyle = BG_COLOR;
        context.fillRect(0, 0, width, height);

        const isMobile = width < 768;
        const drawSize = getCoverSize(
          isMobile ? width * 1.06 : width,
          isMobile ? height * 1.06 : height,
          image.naturalWidth,
          image.naturalHeight
        );
        const x = (width - drawSize.width) / 2;
        const y = isMobile ? (height - drawSize.height) * 0.42 : (height - drawSize.height) / 2;

        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        context.drawImage(image, x, y, drawSize.width, drawSize.height);
        lastFrame = frame;
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    const onResize = () => {
      lastFrame = -1;
    };

    rafId = window.requestAnimationFrame(drawFrame);
    window.addEventListener("resize", onResize);
    const vv = window.visualViewport;
    vv?.addEventListener("resize", onResize);
    vv?.addEventListener("scroll", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      vv?.removeEventListener("resize", onResize);
      vv?.removeEventListener("scroll", onResize);
      window.cancelAnimationFrame(rafId);
    };
  }, [isLoaded]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const w = window as Window & { __coffeeScrubReady?: boolean };
    w.__coffeeScrubReady = isLoaded;
    if (isLoaded) {
      window.dispatchEvent(new Event("coffee-scrub-ready"));
    }
    return () => {
      w.__coffeeScrubReady = false;
    };
  }, [isLoaded]);

  return (
    <section className="relative">
      <div ref={containerRef} className="relative h-[420vh] md:h-[600vh]">
        <div className="sticky top-0 h-[100svh] min-h-[100dvh] w-full overflow-hidden bg-transparent md:h-screen md:min-h-0">
          <canvas ref={canvasRef} className="h-[100svh] min-h-[100dvh] w-full md:h-screen md:min-h-0" />

          {isLoaded ? (
            <motion.div style={{ opacity: openingHeroOpacity }} className="pointer-events-none absolute inset-0 z-[15]">
              <p className="font-display-menu absolute left-0 top-[12%] max-w-[min(88vw,16rem)] pl-[max(0.75rem,env(safe-area-inset-left,0px))] pr-2 text-[clamp(1.5rem,6.8vw,4.5rem)] font-extrabold uppercase leading-[0.92] tracking-[0.04em] text-white drop-shadow-[0_4px_32px_rgba(0,0,0,0.45)] min-[400px]:left-4 min-[400px]:max-w-[min(92vw,16rem)] min-[400px]:pl-0 md:left-8 md:top-[16%] md:max-w-[20rem] md:text-[clamp(2.5rem,4.2vw,5rem)] md:tracking-[0.05em]">
                Nous sommes
                <br />
                le grain
              </p>
              <p className="font-display-menu absolute bottom-[24%] right-0 max-w-[min(88vw,16rem)] pl-2 pr-[max(0.75rem,env(safe-area-inset-right,0px))] text-right text-[clamp(1.45rem,6.2vw,4.25rem)] font-extrabold uppercase leading-[0.92] tracking-[0.05em] text-white drop-shadow-[0_4px_32px_rgba(0,0,0,0.45)] min-[400px]:right-4 min-[400px]:max-w-[min(92vw,16rem)] min-[400px]:pr-0 md:bottom-[22%] md:right-10 md:max-w-[22rem] md:text-[clamp(2.25rem,3.8vw,4.75rem)]">
                Nous sommes
                <br />
                l&apos;arôme
              </p>
            </motion.div>
          ) : null}

          <SiteHeader headerChromeVisible={isLoaded} />

          {isLoaded ? (
            <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end pl-[max(0.75rem,env(safe-area-inset-left,0px))] pr-[max(0.75rem,env(safe-area-inset-right,0px))] pb-[max(4.5rem,env(safe-area-inset-bottom,0px))] pt-8 min-[400px]:px-4 min-[400px]:pb-20 sm:px-5 md:justify-center md:px-16 md:pt-32 md:pb-14">
              {overlays.map((overlay, index) => (
                <motion.div
                  key={overlay.text}
                  style={{ opacity: overlayOpacities[index] }}
                  className={`flex w-full min-w-0 ${getOverlayClasses(overlay.align)}`}
                >
                  <h2
                    className={`text-balance font-serif leading-[1.1] text-white/90 min-[400px]:text-2xl sm:max-w-md sm:text-3xl md:max-w-2xl md:text-5xl md:leading-tight lg:text-6xl ${
                      index === overlays.length - 1
                        ? "max-w-[min(100%,22rem)] text-[clamp(1.3rem,4.5vw,2.2rem)] min-[400px]:text-3xl sm:max-w-2xl sm:text-4xl md:text-6xl lg:text-7xl"
                        : "max-w-[18rem] text-[clamp(1.1rem,3.8vw,1.7rem)]"
                    }`}
                  >
                    {overlay.text}
                  </h2>
                </motion.div>
              ))}
            </div>
          ) : null}

          {!isLoaded ? (
            <div className="absolute inset-0 z-[60] flex items-center justify-center bg-background">
              <div className="w-[min(520px,85vw)]">
                <div className="mb-4 flex items-center justify-between font-sans text-xs uppercase tracking-[0.2em] text-white/70">
                  <span>Chargement des images</span>
                  <span>{Math.round(loadingProgress)}%</span>
                </div>
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/20">
                  <motion.div
                    className="h-full bg-white/90"
                    initial={{ width: "0%" }}
                    animate={{ width: `${loadingProgress}%` }}
                    transition={{ ease: "easeOut", duration: 0.25 }}
                  />
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <SiteFooter />
    </section>
  );
}
