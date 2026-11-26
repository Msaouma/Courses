import { useCouleurs } from "@/hooks/useCouleurs";
import { espacements, tailles } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { StyleSheet, Text, View } from "react-native";

type EtatVideProps = {
  icone: ComponentProps<typeof Ionicons>["name"];
  texte: string;
};

export default function EtatVide({ icone, texte }: EtatVideProps) {
  const c = useCouleurs();
  return (
    <View style={styles.container}>
      <Ionicons name={icone} size={48} color={c.texteDoux} />
      <Text style={[styles.texte, { color: c.texteDoux }]}>{texte}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: espacements.xl,
    gap: espacements.m,
  },
  texte: {
    textAlign: "center",
    fontSize: tailles.normal,
  },
});
