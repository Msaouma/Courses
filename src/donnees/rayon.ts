export const RAYONS = [
  { id: "fruits-legumes", nom: "Fruits et légumes", couleur: "#16A34A" },
  { id: "frais", nom: "Frais", couleur: "#0EA5E9" },
  { id: "epicerie", nom: "Épicerie", couleur: "#D97706" },
  { id: "boissons", nom: "Boissons", couleur: "#7C3AED" },
  { id: "hygiene", nom: "Hygiène", couleur: "#DB2777" },
  { id: "autre", nom: "Autre", couleur: "#6B7280" },
] as const;

export type Rayon = (typeof RAYONS)[number]["id"];
