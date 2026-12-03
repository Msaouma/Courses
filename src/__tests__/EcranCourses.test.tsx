import Courses from "@/app/(onglets)/courses";
import { ListeProvider } from "@/context/ListeContext";
import { beforeEach, describe, expect, jest, test } from "@jest/globals";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { Alert } from "react-native";

jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

// Prépare une liste sauvegardée, puis affiche l'écran dans son Provider
async function afficherAvec(articles: object[]) {
  await AsyncStorage.setItem(
    "courses-liste",
    JSON.stringify({ version: 1, liste: { articles } }),
  );
  await render(
    <ListeProvider>
      <Courses />
    </ListeProvider>,
  );
}

const lait = {
  id: "1",
  nom: "Lait",
  quantite: 1,
  rayon: "frais",
  coche: false,
  prix: 120,
};
const pain = {
  id: "2",
  nom: "Pain",
  quantite: 1,
  rayon: "epicerie",
  coche: false,
  prix: 100,
};

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe("Écran Courses", () => {
  test("une liste vide propose d'aller aux rayons", async () => {
    await afficherAvec([]);
    expect(
      await screen.findByText(
        "Ta liste est vide. Prépare-la depuis l'onglet Rayons.",
      ),
    ).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Aller aux rayons" }),
    ).toBeTruthy();
  });

  test("la progression suit les articles cochés", async () => {
    await afficherAvec([lait, pain]);
    expect(await screen.findByText("0 sur 2 articles")).toBeTruthy();

    await fireEvent.press(screen.getByLabelText("Cocher Lait"));

    expect(await screen.findByText("1 sur 2 articles")).toBeTruthy();
  });

  test("terminer les courses retire les articles du chariot", async () => {
    const alerte = jest.spyOn(Alert, "alert");
    await afficherAvec([{ ...lait, coche: true }, pain]);
    await screen.findByText("1 sur 2 articles");

    await fireEvent.press(
      screen.getByRole("button", { name: "Terminer mes courses" }),
    );

    // On simule le toucher sur « Terminer » dans la fenêtre de confirmation
    const boutons = alerte.mock.calls[0][2] as {
      text: string;
      onPress?: () => void;
    }[];
    await act(async () => {
      boutons.find((b) => b.text === "Terminer")?.onPress?.();
    });
    expect(await screen.findByText("0 sur 1 articles")).toBeTruthy();
    expect(screen.queryByText("Lait")).toBeNull();
  });
});
