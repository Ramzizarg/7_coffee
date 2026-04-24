export type MenuItem = {
  name: string;
  description?: string;
  priceMillimes: number;
};

export type MenuSection = {
  title: string;
  subtitle?: string;
  items: MenuItem[];
};

export function formatDT(millimes: number): string {
  const dt = millimes / 1000;
  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: dt % 1 === 0 ? 0 : 3,
    maximumFractionDigits: 3,
  }).format(dt);
}

export const MENU_SECTIONS: MenuSection[] = [
  {
    title: "Espresso & classiques",
    subtitle: "Extraits lents, notes équilibrées.",
    items: [
      { name: "Espresso", description: "Shot simple, crema soyeuse.", priceMillimes: 4500 },
      { name: "Double espresso", priceMillimes: 6500 },
      { name: "Americano", description: "Deux shots, eau chaude.", priceMillimes: 5500 },
      { name: "Allongé", priceMillimes: 5000 },
      { name: "Macchiato", description: "Espresso, point de mousse.", priceMillimes: 5500 },
    ],
  },
  {
    title: "Lait & signatures",
    subtitle: "La maison, en douceur.",
    items: [
      { name: "Cappuccino", description: "Espresso, lait mousseux, cacao.", priceMillimes: 7500 },
      { name: "Latte", priceMillimes: 8000 },
      { name: "Flat white", priceMillimes: 8500 },
      { name: "7 Miel — signature", description: "Latte, miel local, pincée de sel.", priceMillimes: 9500 },
      { name: "Cardamome noire", description: "Espresso, lait infusé cardamome.", priceMillimes: 9000 },
    ],
  },
  {
    title: "Froids",
    subtitle: "Glace pilée ou shaken.",
    items: [
      { name: "Cold brew", description: "12 h d’infusion.", priceMillimes: 9000 },
      { name: "Iced latte", priceMillimes: 8500 },
      { name: "Frappé café", description: "Crème fouettée maison.", priceMillimes: 10000 },
    ],
  },
  {
    title: "Sans café & douceurs",
    items: [
      { name: "Chocolat chaud", description: "Chocolat noir 64 %.", priceMillimes: 7000 },
      { name: "Matcha latte", priceMillimes: 9500 },
      { name: "Brownie noisette", priceMillimes: 6000 },
      { name: "Financier pistache", priceMillimes: 4500 },
    ],
  },
  {
    title: "Chichas",
    subtitle: "Arômes sur demande — partagez la pause.",
    items: [
      { name: "Chicha simple", description: "Fraise, double pomme, cola, menthe, ananas, pastèque, mélasse… (selon dispo).", priceMillimes: 12000 },
      { name: "Chicha 2 tuyaux", description: "Même arôme ou 2 mélanges au choix.", priceMillimes: 18000 },
      { name: "Recharge charbon", priceMillimes: 2500 },
    ],
  },
];
