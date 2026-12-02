import type { Action, Liste } from "@/types";

export const listeReducer = (state: Liste, action: Action): Liste => {
  switch (action.type) {
    case "ajouter": {
      const nom = action.nom.trim();
      if (nom === "") return state;

      const existant = state.articles.find((a) =>
        action.codeBarres
          ? a.codeBarres === action.codeBarres
          : a.nom.toLowerCase() === nom.toLowerCase(),
      );

      if (existant) {
        return {
          ...state,
          articles: state.articles.map((a) =>
            a.id === existant.id
              ? {
                  ...a,
                  quantite: a.quantite + 1,
                  prix: action.prix ?? a.prix,
                  rayon: action.rayon,
                }
              : a,
          ),
        };
      }

      return {
        ...state,
        articles: [
          ...state.articles,
          {
            id: action.id,
            nom,
            quantite: 1,
            rayon: action.rayon,
            coche: false,
            codeBarres: action.codeBarres,
            image: action.image,
            prix: action.prix,
          },
        ],
      };
    }
    case "cocher": {
      return {
        ...state,
        articles: state.articles.map((a) =>
          a.id === action.id ? { ...a, coche: !a.coche } : a,
        ),
      };
    }
    case "changerQuantite": {
      return {
        ...state,
        articles: state.articles.map((a) =>
          a.id === action.id
            ? { ...a, quantite: Math.max(1, a.quantite + action.delta) }
            : a,
        ),
      };
    }
    case "supprimer": {
      return {
        ...state,
        articles: state.articles.filter((a) => a.id !== action.id),
      };
    }
    case "viderCoches": {
      return {
        ...state,
        articles: state.articles.filter((a) => !a.coche),
      };
    }
    case "charger": {
      return action.liste;
    }

    case "definirMagasin": {
      return { ...state, magasin: action.magasin };
    }

    case "changerPrix": {
      return {
        ...state,
        articles: state.articles.map((a) =>
          a.id === action.id ? { ...a, prix: action.prix } : a,
        ),
      };
    }
    default: {
      const jamais: never = action;
      throw new Error(`Action inconnue : ${JSON.stringify(jamais)}`);
    }
  }
};
