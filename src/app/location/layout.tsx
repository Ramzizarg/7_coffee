import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Lieu",
  description: "7 coffee — adresse, horaires et plan d’accès (emplacement indicatif).",
};

export default function LocationLayout({ children }: { children: ReactNode }) {
  return children;
}
