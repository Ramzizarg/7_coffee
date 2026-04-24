import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Syne } from "next/font/google";
import ScrollArrows from "@/components/ScrollArrows";
import SiteGreenBackdrop from "@/components/SiteGreenBackdrop";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "7 coffee",
    template: "%s | 7 coffee",
  },
  description: "7 coffee — expérience de défilement autour du cycle de vie du café.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#4bbc8a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} ${syne.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full min-h-[100dvh] flex flex-col bg-background text-white/90"
      >
        <SiteGreenBackdrop />
        <div className="relative z-10 flex min-h-full w-full flex-1 flex-col">
          {children}
          <ScrollArrows />
        </div>
      </body>
    </html>
  );
}
