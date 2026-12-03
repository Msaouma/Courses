import { useCouleurs } from "@/hooks/useCouleurs";
import { arrondis, espacements, tailles } from "@/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import type { ComponentProps } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

type Variante = "primaire" | "secondaire" | "discret" | "danger";

type BoutonPrincipalProps = {
  libelle: string;
  onPress: () => void;
  desactive?: boolean;
  variante?: Variante;
  icone?: ComponentProps<typeof MaterialCommunityIcons>["name"];
  pleineLargeur?: boolean;
};

export default function BoutonPrincipal({
  libelle,
  onPress,
  desactive = false,
  variante = "primaire",
  icone,
  pleineLargeur = false,
}: BoutonPrincipalProps) {
  const c = useCouleurs();

  // Les couleurs de chaque variante : le fond et le texte
  const couleurs = {
    primaire: { fond: c.accent, texte: c.surAccent },
    secondaire: { fond: c.accentDoux, texte: c.accent },
    discret: { fond: "transparent", texte: c.accent },
    danger: { fond: c.danger, texte: "#FFFFFF" },
  }[variante];

  const fond = desactive ? c.desactive : couleurs.fond;
  const texte = desactive ? c.texteDoux : couleurs.texte;

  const appuyer = () => {
    if (variante === "primaire" || variante === "danger") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    onPress();
  };

  return (
    <Pressable
      onPress={appuyer}
      disabled={desactive}
      accessibilityRole="button"
      accessibilityState={{ disabled: desactive }}
      style={({ pressed }) => [
        styles.bouton,
        { backgroundColor: fond },
        pleineLargeur && styles.pleineLargeur,
        variante === "primaire" && !desactive && styles.ombre,
        pressed && styles.appuye,
      ]}
    >
      {icone && <MaterialCommunityIcons name={icone} size={20} color={texte} />}
      <Text style={[styles.libelle, { color: texte }]}>{libelle}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bouton: {
    minHeight: 48,
    paddingHorizontal: espacements.m,
    borderRadius: arrondis.moyen,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: espacements.s,
  },
  pleineLargeur: { alignSelf: "center" },
  libelle: { fontSize: tailles.normal, fontWeight: "700", letterSpacing: 0.2 },
  ombre: {
    shadowColor: "#1D4ED8",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  appuye: { transform: [{ scale: 0.97 }], opacity: 0.9 },
});
