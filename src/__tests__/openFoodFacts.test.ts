import { chercherProduit } from "@/api/openFoodFacts";
import { afterEach, expect, jest, test } from "@jest/globals";

const fetchOrigine = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = fetchOrigine;
});

// Crée un faux fetch qui renvoie la réponse donnée
function simulerReponse(reponse: {
  ok: boolean;
  status: number;
  json?: () => Promise<unknown>;
}) {
  globalThis.fetch = jest
    .fn<() => Promise<unknown>>()
    .mockResolvedValue(reponse) as unknown as typeof fetch;
}

test("traduit un produit trouvé vers le type Produit", async () => {
  simulerReponse({
    ok: true,
    status: 200,
    json: async () => ({
      status: 1,
      product: {
        product_name: " Pâte à tartiner ",
        brands: "Marque",
        nutriscore_grade: "e",
      },
    }),
  });

  const produit = await chercherProduit("3017620422003");

  expect(produit).toEqual({
    code: "3017620422003",
    nom: "Pâte à tartiner",
    marque: "Marque",
    image: undefined,
    nutriscore: "e",
  });
});

test("un produit inconnu donne null", async () => {
  simulerReponse({ ok: true, status: 200, json: async () => ({ status: 0 }) });
  expect(await chercherProduit("0000000000000")).toBeNull();
});

test("une erreur 404 donne null", async () => {
  simulerReponse({ ok: false, status: 404 });
  expect(await chercherProduit("0000000000000")).toBeNull();
});

test("une erreur du serveur rejette la promesse", async () => {
  simulerReponse({ ok: false, status: 500 });
  await expect(chercherProduit("123")).rejects.toThrow("500");
});
