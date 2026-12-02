import { RAYONS } from "@/donnees/rayon";
import { useCouleurs } from "@/hooks/useCouleurs";
import { espacements } from "@/theme";
import type { Rayon } from "@/types";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

type ChoixRayonProps = {
  valeur: Rayon;
  onChange: (rayon: Rayon) => void;
};

export default function ChoixRayon({ valeur, onChange }: ChoixRayonProps) {
  const c = useCouleurs();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.rangee}
      contentContainerStyle={styles.contenu}
    >
      {RAYONS.map((r) => {
        const choisi = r.id === valeur;
        return (
          <Pressable
            key={r.id}
            onPress={() => onChange(r.id)}
            accessibilityRole="radio"
            accessibilityState={{ selected: choisi }}
            style={[
              styles.pilule,
              {
                borderColor: c.bordure,
                backgroundColor: choisi ? c.accent : c.surface,
              },
            ]}
          >
            <View style={[styles.point, { backgroundColor: r.couleur }]} />
            <Text style={{ color: choisi ? c.surAccent : c.texte }}>
              {r.nom}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  rangee: { flexGrow: 0 },
  contenu: {
    gap: espacements.s,
    paddingHorizontal: espacements.m,
    paddingBottom: espacements.s,
  },
  pilule: {
    flexDirection: "row",
    alignItems: "center",
    gap: espacements.xs,
    paddingHorizontal: espacements.m,
    paddingVertical: espacements.s,
    borderRadius: 999,
    borderWidth: 1,
  },
  point: { width: 8, height: 8, borderRadius: 4 },
});
