import { useCouleurs } from "@/hooks/useCouleurs";
import { espacements, tailles } from "@/theme";
import type { Article, Rayon } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

// 1. Ce que la ligne reçoit de son parent
type LigneArticleProps = {
  article: Article;
  onCocher: (id: string) => void;
  onPlus: (id: string) => void;
  onMoins: (id: string) => void;
};

// 2. Le nom lisible et la couleur de chaque rayon
const NOMS_RAYONS: Record<Rayon, string> = {
  "fruits-legumes": "Fruits et légumes",
  frais: "Frais",
  epicerie: "Épicerie",
  boissons: "Boissons",
  hygiene: "Hygiène",
  autre: "Autre",
};

const COULEURS_RAYONS: Record<Rayon, string> = {
  "fruits-legumes": "#16A34A",
  frais: "#0EA5E9",
  epicerie: "#D97706",
  boissons: "#7C3AED",
  hygiene: "#DB2777",
  autre: "#6B7280",
};

export default function LigneArticle({
  article,
  onCocher,
  onPlus,
  onMoins,
}: LigneArticleProps) {
  const c = useCouleurs();
  const { id, nom, quantite, rayon, coche } = article;
  const minimum = quantite <= 1;

  return (
    <View
      style={[
        styles.ligne,
        { backgroundColor: c.surface, borderBottomColor: c.bordure },
      ]}
    >
      {/* 3. La case à cocher */}
      <Pressable
        onPress={() => onCocher(id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: coche }}
        accessibilityLabel={`Cocher ${nom}`}
        hitSlop={8}
        style={[
          styles.case,
          { borderColor: coche ? c.accent : c.bordure },
          coche && { backgroundColor: c.accent },
        ]}
      >
        {coche && <Ionicons name="checkmark" size={18} color={c.surAccent} />}
      </Pressable>

      {/* 4. Le nom et le rayon */}
      <View style={styles.infos}>
        <Text
          numberOfLines={1}
          style={[
            styles.nom,
            { color: c.texte },
            coche && { color: c.texteDoux, textDecorationLine: "line-through" },
          ]}
        >
          {nom}
        </Text>
        <View style={styles.rayon}>
          <View
            style={[
              styles.pastille,
              { backgroundColor: COULEURS_RAYONS[rayon] },
            ]}
          />
          <Text style={[styles.texteRayon, { color: c.texteDoux }]}>
            {NOMS_RAYONS[rayon]}
          </Text>
        </View>
      </View>

      {/* 5. La quantité */}
      <View style={styles.quantite}>
        <Pressable
          onPress={() => onMoins(id)}
          disabled={minimum}
          accessibilityRole="button"
          accessibilityLabel={`Diminuer la quantité de ${nom}`}
          hitSlop={8}
          style={({ pressed }) => [
            styles.bouton,
            { borderColor: c.bordure },
            pressed && styles.appuye,
            minimum && styles.desactive,
          ]}
        >
          <Ionicons name="remove" size={18} color={c.texte} />
        </Pressable>

        <Text style={[styles.nombre, { color: c.texte }]}>{quantite}</Text>

        <Pressable
          onPress={() => onPlus(id)}
          accessibilityRole="button"
          accessibilityLabel={`Augmenter la quantité de ${nom}`}
          hitSlop={8}
          style={({ pressed }) => [
            styles.bouton,
            { borderColor: c.bordure },
            pressed && styles.appuye,
          ]}
        >
          <Ionicons name="add" size={18} color={c.texte} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ligne: {
    flexDirection: "row",
    alignItems: "center",
    gap: espacements.m,
    paddingVertical: espacements.m,
    paddingHorizontal: espacements.m,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  case: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  infos: { flex: 1, gap: espacements.xs },
  nom: { fontSize: tailles.normal, fontWeight: "600" },
  rayon: { flexDirection: "row", alignItems: "center", gap: espacements.xs },
  pastille: { width: 8, height: 8, borderRadius: 4 },
  texteRayon: { fontSize: tailles.petit },
  quantite: { flexDirection: "row", alignItems: "center", gap: espacements.s },
  bouton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  nombre: {
    minWidth: 24,
    textAlign: "center",
    fontSize: tailles.normal,
    fontWeight: "600",
  },
  appuye: { opacity: 0.6 },
  desactive: { opacity: 0.35 },
});
