import LigneArticle from "@/components/LigneArticle";
import type { Article } from "@/types";
import { describe, expect, jest, test } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react-native";

const lait: Article = {
  id: "1",
  nom: "Lait",
  quantite: 2,
  rayon: "frais",
  coche: false,
};

// Affiche la ligne avec des doublures pour les quatre actions
async function afficher(article: Article) {
  const actions = {
    onCocher: jest.fn(),
    onPlus: jest.fn(),
    onMoins: jest.fn(),
    onSupprimer: jest.fn(),
  };
  await render(<LigneArticle article={article} {...actions} />);
  return actions;
}

describe("LigneArticle", () => {
  test("affiche le nom, la quantité et le rayon", async () => {
    await afficher(lait);
    expect(screen.getByText("Lait")).toBeTruthy();
    expect(screen.getByText("2")).toBeTruthy();
    expect(screen.getByText("Frais")).toBeTruthy();
  });

  test("toucher la case appelle onCocher avec l'id", async () => {
    const { onCocher } = await afficher(lait);
    await fireEvent.press(screen.getByLabelText("Cocher Lait"));
    expect(onCocher).toHaveBeenCalledWith("1");
  });

  test("le bouton + appelle onPlus avec l'id", async () => {
    const { onPlus } = await afficher(lait);
    await fireEvent.press(
      screen.getByLabelText("Augmenter la quantité de Lait"),
    );
    expect(onPlus).toHaveBeenCalledWith("1");
  });

  test("avec une quantité de 1, le bouton − ne fait rien", async () => {
    const { onMoins } = await afficher({ ...lait, quantite: 1 });
    await fireEvent.press(
      screen.getByLabelText("Diminuer la quantité de Lait"),
    );
    expect(onMoins).not.toHaveBeenCalled();
  });
});
