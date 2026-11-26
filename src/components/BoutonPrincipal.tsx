import { useCouleurs } from "@/hooks/useCouleurs";
import { espacements, tailles } from "@/theme";
import { Pressable, StyleSheet, Text } from "react-native";

type BoutonPrincipalProps = {
  libelle: string;
  onPress: () => void;
  desactive?: boolean;
};

export default function BoutonPrincipal({
  libelle,
  onPress,
  desactive = false,
}: BoutonPrincipalProps) {
  const c = useCouleurs();

  return (
    <Pressable
      onPress={onPress}
      disabled={desactive}
      accessibilityRole="button"
      accessibilityState={{ disabled: desactive }}
      style={({ pressed }) => [
        styles.bouton, // la forme fixe
        { backgroundColor: c.accent }, // la couleur du thème
        pressed && styles.appuye, // pendant l'appui
        desactive && styles.desactive, // si désactivé
      ]}
    >
      <Text style={[styles.libelle, { color: c.surAccent }]}>{libelle}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bouton: {
    minHeight: 44,
    paddingHorizontal: espacements.m,
    borderRadius: espacements.s,
    alignItems: "center",
    justifyContent: "center",
  },
  libelle: { fontSize: tailles.normal, fontWeight: "700" },
  appuye: { opacity: 0.7 },
  desactive: { opacity: 0.4 },
});
