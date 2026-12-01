import type { Produit } from "@/types";

const CHAMPS = "product_name,brands,image_front_url,nutriscore_grade";

const ENTETES = {
  "User-Agent": "Courses/1.0 (https://github.com/Msaouma/courses)",
};

export async function chercherProduit(
  code: string,
  signal?: AbortSignal,
): Promise<Produit | null> {
  const res = await fetch(
    `https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=${CHAMPS}`,
    { headers: ENTETES, signal },
  );

  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Erreur du serveur (${res.status})`);

  const data = await res.json();
  if (data.status !== 1 || !data.product) return null;

  const p = data.product;
  return {
    code,
    nom: p.product_name?.trim() || "Produit sans nom",
    marque: p.brands || undefined,
    image: p.image_front_url || undefined,
    nutriscore: p.nutriscore_grade || undefined,
  };
}
