export const RAYONS = [
  {
    id: "fruits-legumes",
    nom: "Fruits et légumes",
    couleur: "#16A34A",
    icone: "food-apple",
  },
  { id: "frais", nom: "Frais", couleur: "#0EA5E9", icone: "cheese" },
  { id: "epicerie", nom: "Épicerie", couleur: "#D97706", icone: "pasta" },
  {
    id: "boissons",
    nom: "Boissons",
    couleur: "#7C3AED",
    icone: "bottle-soda-classic",
  },
  {
    id: "hygiene",
    nom: "Hygiène",
    couleur: "#DB2777",
    icone: "toothbrush-paste",
  },
  { id: "autre", nom: "Autre", couleur: "#6B7280", icone: "shopping" },
] as const;

export type Rayon = (typeof RAYONS)[number]["id"];
