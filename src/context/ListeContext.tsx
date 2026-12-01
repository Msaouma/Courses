import { listeReducer } from "@/reducers/listeReducer";
import { ecrireListe, lireListe } from "@/stockage/stockage";
import type { Action, Liste } from "@/types";
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
  type Dispatch,
  type ReactNode,
} from "react";

type ListeContexte = {
  liste: Liste;
  dispatch: Dispatch<Action>;
  charge: boolean;
};

const ListeContext = createContext<ListeContexte | null>(null);

export function ListeProvider({ children }: { children: ReactNode }) {
  // 1. On démarre avec une liste vide, et pas encore chargée
  const [liste, dispatch] = useReducer(listeReducer, { articles: [] });
  const [charge, setCharge] = useState(false);

  // 2. Au démarrage, une seule fois : lire la sauvegarde
  useEffect(() => {
    async function lire() {
      const sauvee = await lireListe();
      if (sauvee) dispatch({ type: "charger", liste: sauvee });
      setCharge(true);
    }
    lire();
  }, []);

  // 3. À chaque changement de la liste : sauvegarder, mais seulement une fois chargée
  useEffect(() => {
    if (!charge) return;
    ecrireListe(liste);
  }, [liste, charge]);

  return (
    <ListeContext.Provider value={{ liste, dispatch, charge }}>
      {children}
    </ListeContext.Provider>
  );
}

export function useListe() {
  const valeur = useContext(ListeContext);
  if (valeur === null) {
    throw new Error("useListe doit être utilisé dans un ListeProvider");
  }
  return valeur;
}
