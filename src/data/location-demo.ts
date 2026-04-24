/** Demo place data — replace with your real address and coordinates. */
export const DEMO_PLACE = {
  venueLine: "Espace dégustation",
  street: "12, rue des Glycines",
  district: "La Marsa",
  postalCode: "1054",
  country: "Tunisie",
  /** Decimal degrees for map & directions */
  lat: 36.8754,
  lng: 10.3236,
  phoneDisplay: "+216 12 345 678",
  phoneHref: "tel:+21612345678",
  hours: [
    { days: "Lundi — vendredi", hours: "8h00 — 22h00" },
    { days: "Samedi — dimanche", hours: "9h00 — 23h00" },
  ],
  note: "Terrasse ombragée, places vélos à l’entrée. Parking public à 2 minutes à pied (emplacement indicatif).",
} as const;

export function mapsEmbedUrl(lat: number, lng: number) {
  const q = encodeURIComponent(`${lat},${lng}`);
  return `https://maps.google.com/maps?q=${q}&z=16&hl=fr&output=embed`;
}

export function mapsDirectionsUrl(lat: number, lng: number) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}
