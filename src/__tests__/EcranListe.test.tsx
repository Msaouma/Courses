import Liste from "@/app/(onglets)/liste";
import { ListeProvider } from "@/context/ListeContext";
import { beforeEach, describe, expect, jest, test } from "@jest/globals";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, screen } from "@testing-library/react-native";

jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

// L'écran dans son Provider, comme dans l'application
async function afficherEcran() {
  await render(
    <ListeProvider>
      <Liste />
    </ListeProvider>,
  );
}

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe("Écran Liste", () => {
  test("une liste vide affiche le message", async () => {
    await afficherEcran();
    expect(await screen.findByText("Ta liste est vide")).toBeTruthy();
  });

  test("ajouter un article l'affiche dans la liste", async () => {
    await afficherEcran();
    await screen.findByText("Ta liste est vide");

    await fireEvent.changeText(
      screen.getByPlaceholderText("Ajouter un article"),
      "Pain",
    );
    await fireEvent.press(screen.getByRole("button", { name: "Ajouter" }));

    expect(await screen.findByText("Pain")).toBeTruthy();
    expect(screen.getByText("1 article à prendre")).toBeTruthy();
  });

  test("une liste sauvegardée est chargée à l'ouverture", async () => {
    await AsyncStorage.setItem(
      "courses-liste",
      JSON.stringify({
        version: 1,
        liste: {
          articles: [
            { id: "1", nom: "Lait", quantite: 2, rayon: "frais", coche: false },
          ],
        },
      }),
    );

    await afficherEcran();
    expect(await screen.findByText("Lait")).toBeTruthy();
  });
});
