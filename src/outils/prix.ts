import type { Article } from "@/types";

export const totalArticles = (articles: Article[]): number => {
  const total = articles.reduce((acc, a) => {
    const prix = a.prix ?? 0;
    return acc + a.quantite * prix;
  }, 0);

  return total;
};

export const lirePrix = (texte: string): number | undefined => {
  const prixEcrit = texte.trim().replace(",", ".");
  if (prixEcrit === "") return undefined;
  const prixNumber = Number(prixEcrit);
  if (Number.isNaN(prixNumber) || prixNumber < 0) return undefined;
  return Math.round(prixNumber * 100);
};

const formatEuros = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
});
export const formaterPrix = (centimes: number): string => {
  return formatEuros.format(centimes / 100);
};
