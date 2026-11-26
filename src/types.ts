export type Rayon =
  | "fruits-legumes"
  | "frais"
  | "epicerie"
  | "boissons"
  | "hygiene"
  | "autre";
export type Article = {
  id: string;
  nom: string;
  quantite: number;
  rayon: Rayon;
  coche: boolean;
  codeBarres?: string;
  image?: string;
};
