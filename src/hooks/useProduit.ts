import { chercherProduit } from "@/api/openFoodFacts";
import type { Produit } from "@/types";
import { useEffect, useState } from "react";

export const useProduit = (code: string) => {
  const [produit, setProduit] = useState<Produit | null>(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);
  const [essai, setEssai] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function charger() {
      setChargement(true);
      setErreur(null);
      setProduit(null);
      try {
        const p = await chercherProduit(code, controller.signal);
        setProduit(p);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setErreur(
            err instanceof TypeError ? "Pas de connexion" : err.message,
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setChargement(false);
        }
      }
    }

    charger();
    return () => controller.abort();
  }, [code, essai]);

  return {
    produit,
    chargement,
    erreur,
    recharger: () => setEssai((n) => n + 1),
  };
};
