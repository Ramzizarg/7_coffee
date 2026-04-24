import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Carte",
  description: "7 coffee — boissons et douceurs, prix indicatifs en dinars tunisiens (DT).",
};

export default function MenuLayout({ children }: { children: ReactNode }) {
  return children;
}
