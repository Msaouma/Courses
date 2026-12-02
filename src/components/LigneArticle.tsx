import { RAYONS } from "@/donnees/rayon";
import { useCouleurs } from "@/hooks/useCouleurs";
import { formaterPrix } from "@/outils/prix";
import { espacements, tailles } from "@/theme";
import type { Article } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

type LigneArticleProps = {
  article: Article;
  onCocher: (id: string) => void;
  onPlus: (id: string) => void;
  onMoins: (id: string) => void;
  onSupprimer: (id: string) => void;
  onChangerPrix?: (id: string) => void;
};

export default function LigneArticle({
  article,
  onCocher,
  onPlus,
  onMoins,
  onSupprimer,
  onChangerPrix,
}: LigneArticleProps) {
  const c = useCouleurs();
  const { id, nom, quantite, rayon, coche, image, prix } = article;
  const minimum = quantite <= 1;
  const infosRayon = RAYONS.find((r) => r.id === rayon);

  const textePrix =
    prix === undefined
      ? "Prix non renseigné"
      : quantite > 1
        ? `${quantite} * ${formaterPrix(prix)} = ${formaterPrix(quantite * prix)}`
        : formaterPrix(prix);

  return (
    <View
      style={[
        styles.ligne,
        { backgroundColor: c.surface, borderBottomColor: c.bordure },
      ]}
    >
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
      {image && (
        <Image source={image} contentFit="contain" style={styles.miniature} />
      )}
      <Pressable
        onLongPress={() => onSupprimer(id)}
        accessibilityHint="Appui long pour supprimer"
        style={styles.infos}
      >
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
        <Pressable
          onPress={onChangerPrix ? () => onChangerPrix(id) : undefined}
          onLongPress={() => onSupprimer(id)}
          disabled={!onChangerPrix}
          accessibilityRole="button"
          accessibilityLabel={`Modifier le prix de ${nom}`}
          hitSlop={6}
        >
          <Text
            style={[
              styles.prix,
              { color: prix === undefined ? c.texteDoux : c.texte },
            ]}
          >
            {textePrix}
          </Text>
        </Pressable>
        <View style={styles.rayon}>
          <View
            style={[styles.pastille, { backgroundColor: infosRayon?.couleur }]}
          />
          <Text style={[styles.texteRayon, { color: c.texteDoux }]}>
            {infosRayon?.nom}
          </Text>
        </View>
      </Pressable>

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
  miniature: { width: 36, height: 36, borderRadius: espacements.xs },
  prix: { fontSize: tailles.petit, fontWeight: "600" },
});
