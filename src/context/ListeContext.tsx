import { listeReducer } from "@/reducers/listeReducer";
import type { Action, Article, Liste } from "@/types";
import {
    createContext,
    useContext,
    useReducer,
    type Dispatch,
    type ReactNode,
} from "react";

type ListeContexte = {
  liste: Liste;
  dispatch: Dispatch<Action>;
};

const ListeContext = createContext<ListeContexte | null>(null);

const ARTICLES_ESSAI: Article[] = [
  {
    id: "1",
    nom: "Lait demi-écrémé",
    quantite: 2,
    rayon: "frais",
    coche: false,
  },
  { id: "2", nom: "Pommes", quantite: 6, rayon: "fruits-legumes", coche: true },
  { id: "3", nom: "Dentifrice", quantite: 1, rayon: "hygiene", coche: false },
];

export function ListeProvider({ children }: { children: ReactNode }) {
  const [liste, dispatch] = useReducer(listeReducer, {
    articles: ARTICLES_ESSAI,
  });

  return (
    <ListeContext.Provider value={{ liste, dispatch }}>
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
