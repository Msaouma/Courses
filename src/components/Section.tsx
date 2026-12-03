import { useCouleurs } from "@/hooks/useCouleurs";
import { arrondis, espacements, tailles } from "@/theme";
import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Section({
  titre,
  children,
}: {
  titre: string;
  children: ReactNode;
}) {
  const c = useCouleurs();
  return (
    <View style={styles.section}>
      <Text style={[styles.titre, { color: c.texteDoux }]}>{titre}</Text>
      <View style={[styles.bloc, { backgroundColor: c.surface }]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: espacements.s },
  titre: {
    fontSize: tailles.petit,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    paddingHorizontal: espacements.m,
  },
  bloc: { borderRadius: arrondis.grand, overflow: "hidden" },
});
