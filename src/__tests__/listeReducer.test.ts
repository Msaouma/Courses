import { listeReducer } from "@/reducers/listeReducer";
import type { Liste } from "@/types";
import { describe, expect, test } from "@jest/globals";

// Une liste de départ, réutilisée par les tests
const depart: Liste = {
  articles: [
    { id: "1", nom: "Lait", quantite: 2, rayon: "frais", coche: false },
    {
      id: "2",
      nom: "Pommes",
      quantite: 1,
      rayon: "fruits-legumes",
      coche: true,
    },
  ],
};

const departAvecPrix: Liste = {
  articles: [
    {
      id: "1",
      nom: "Lait",
      quantite: 2,
      rayon: "frais",
      coche: false,
      prix: 120,
    },
    {
      id: "2",
      nom: "Pommes",
      quantite: 1,
      rayon: "fruits-legumes",
      coche: false,
      prix: 250,
    },
  ],
};

describe("ajouter", () => {
  test("ajoute un nouvel article avec une quantité de 1", () => {
    const resultat = listeReducer(depart, {
      type: "ajouter",
      id: "3",
      nom: "Pain",
      rayon: "epicerie",
    });

    expect(resultat.articles).toHaveLength(3);
    expect(resultat.articles[2]).toEqual({
      id: "3",
      nom: "Pain",
      quantite: 1,
      rayon: "epicerie",
      coche: false,
      codeBarres: undefined,
      image: undefined,
    });
  });

  test("un article qui existe déjà augmente sa quantité, sans nouvelle ligne", () => {
    const resultat = listeReducer(depart, {
      type: "ajouter",
      id: "3",
      nom: "lait",
      rayon: "frais",
    });

    expect(resultat.articles).toHaveLength(2);
    expect(resultat.articles[0].quantite).toBe(3);
  });

  test("un nom vide ne change rien", () => {
    const resultat = listeReducer(depart, {
      type: "ajouter",
      id: "3",
      nom: "   ",
      rayon: "autre",
    });

    expect(resultat).toBe(depart);
  });
});

describe("changerPrix", () => {
  test("remplace le prix de l'article visé, sans toucher aux autres", () => {
    const resultat = listeReducer(departAvecPrix, {
      type: "changerPrix",
      id: "1",
      prix: 135,
    });

    expect(resultat.articles[0].prix).toBe(135); // le lait : nouveau prix
    expect(resultat.articles[1].prix).toBe(250); // les pommes : inchangées
  });

  test("avec undefined, retire le prix", () => {
    const resultat = listeReducer(departAvecPrix, {
      type: "changerPrix",
      id: "1",
      prix: undefined,
    });

    expect(resultat.articles[0].prix).toBeUndefined();
  });
});

describe("ajouter un doublon", () => {
  test("avec un prix, met à jour le prix", () => {
    const resultat = listeReducer(departAvecPrix, {
      type: "ajouter",
      id: "3",
      nom: "lait",
      rayon: "frais",
      prix: 140,
    });

    expect(resultat.articles[0].quantite).toBe(3);
    expect(resultat.articles[0].prix).toBe(140);
  });

  test("sans prix, garde l'ancien prix", () => {
    const resultat = listeReducer(departAvecPrix, {
      type: "ajouter",
      id: "3",
      nom: "lait",
      rayon: "frais",
    });

    expect(resultat.articles[0].quantite).toBe(3);
    expect(resultat.articles[0].prix).toBe(120);
  });
});
