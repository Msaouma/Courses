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
  prix?: number;
};

export type Liste = {
  articles: Article[];
  magasin?: Magasin;
};

export type Action =
  | {
      type: "ajouter";
      id: string;
      nom: string;
      rayon: Rayon;
      codeBarres?: string;
      image?: string;
      prix?: number;
    }
  | { type: "cocher"; id: string }
  | { type: "changerQuantite"; id: string; delta: number }
  | { type: "supprimer"; id: string }
  | { type: "viderCoches" }
  | { type: "charger"; liste: Liste }
  | { type: "definirMagasin"; magasin: Magasin }
  | { type: "changerPrix"; id: string; prix: number | undefined };

export type Produit = {
  code: string;
  nom: string;
  marque?: string;
  image?: string;
  nutriscore?: string;
};

export type Magasin = {
  id: string;
  nom: string;
  adresse?: string;
  latitude: number;
  longitude: number;
};
