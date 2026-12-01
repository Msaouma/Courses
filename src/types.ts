import type { Rayon } from "@/donnees/rayon";
export type { Rayon } from "@/donnees/rayon";

export type Article = {
  id: string;
  nom: string;
  quantite: number;
  rayon: Rayon;
  coche: boolean;
  codeBarres?: string;
  image?: string;
};

export type Liste = {
  articles: Article[];
  magasin?: string;
};

export type Action =
  | {
      type: "ajouter";
      id: string;
      nom: string;
      rayon: Rayon;
      codeBarres?: string;
      image?: string;
    }
  | { type: "cocher"; id: string }
  | { type: "changerQuantite"; id: string; delta: number }
  | { type: "supprimer"; id: string }
  | { type: "viderCoches" }
  | { type: "charger"; liste: Liste };

export type Produit = {
  code: string;
  nom: string;
  marque?: string;
  image?: string;
  nutriscore?: string;
};
