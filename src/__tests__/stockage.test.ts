import { ecrireListe, lireListe } from "@/stockage/stockage";
import type { Liste } from "@/types";
import { beforeEach, describe, expect, jest, test } from "@jest/globals";
import AsyncStorage from "@react-native-async-storage/async-storage";

// La doublure d'AsyncStorage : garde les données en mémoire pendant les tests
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

const liste: Liste = {
  articles: [
    { id: "1", nom: "Lait", quantite: 2, rayon: "frais", coche: false },
  ],
};

// Avant chaque test, on vide le stockage simulé
beforeEach(async () => {
  await AsyncStorage.clear();
});

describe("stockage de la liste", () => {
  test("une liste écrite puis relue est identique", async () => {
    await ecrireListe(liste);
    expect(await lireListe()).toEqual(liste);
  });

  test("rien d'enregistré donne null", async () => {
    expect(await lireListe()).toBeNull();
  });

  test("une sauvegarde illisible donne null, sans plantage", async () => {
    await AsyncStorage.setItem("courses-liste", "pas du json");
    expect(await lireListe()).toBeNull();
  });

  test("une sauvegarde d'une autre version donne null", async () => {
    await AsyncStorage.setItem(
      "courses-liste",
      JSON.stringify({ version: 99, liste }),
    );
    expect(await lireListe()).toBeNull();
  });
});
