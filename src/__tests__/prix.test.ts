import { formaterPrix, lirePrix, totalArticles } from "@/outils/prix";
import type { Article } from "@/types";
import { describe, expect, test } from "@jest/globals";

// Un petit outil pour créer des articles de test sans tout réécrire
const article = (quantite: number, prix?: number): Article => ({
  id: String(Math.random()),
  nom: "Test",
  quantite,
  rayon: "autre",
  coche: false,
  prix,
});

describe("totalArticles", () => {
  test("additionne quantité * prix de chaque article", () => {
    // 2 × 2,50 € + 1 × 1,20 € = 6,20 € = 620 centimes
    expect(totalArticles([article(2, 250), article(1, 120)])).toBe(620);
  });

  test("un article sans prix compte pour zéro", () => {
    expect(totalArticles([article(3), article(1, 120)])).toBe(120);
  });

  test("une liste vide donne zéro", () => {
    expect(totalArticles([])).toBe(0);
  });
});

describe("lirePrix", () => {
  test("accepte la virgule et le point", () => {
    expect(lirePrix("2,50")).toBe(250);
    expect(lirePrix("2.5")).toBe(250);
  });

  test("refuse un texte vide, invalide ou négatif", () => {
    expect(lirePrix("")).toBeUndefined();
    expect(lirePrix("abc")).toBeUndefined();
    expect(lirePrix("-3")).toBeUndefined();
  });
});

describe("formaterPrix", () => {
  test("affiche les centimes en euros, à la française", () => {
    expect(formaterPrix(620)).toMatch(/^6,20\s€$/);
  });
});
