import { RAYONS } from "@/donnees/rayon";
import { useCouleurs } from "@/hooks/useCouleurs";
import { formaterPrix } from "@/outils/prix";
import { arrondis, espacements, tailles } from "@/theme";
import type { Article } from "@/types";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";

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
  const infosRayon = RAYONS.find((r) => r.id === rayon);
  const minimum = quantite <= 1;

  // Le rebond de la case : une valeur animée, relancée à chaque changement de « coche »
  const echelle = useRef(new Animated.Value(1)).current;
  const premierRendu = useRef(true);

  useEffect(() => {
    if (premierRendu.current) {
      premierRendu.current = false;
      return;
    }
    echelle.setValue(0.7);
    Animated.spring(echelle, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  }, [coche]);

  const textePrix =
    prix === undefined
      ? "Sans prix"
      : quantite > 1
        ? `${quantite} × ${formaterPrix(prix)} = ${formaterPrix(quantite * prix)}`
        : formaterPrix(prix);

  return (
    <View
      style={[
        styles.carte,
        { backgroundColor: c.surface },
        coche && styles.estompee,
      ]}
    >
      {/* La case à cocher, qui rebondit */}
      <Pressable
        onPress={() => onCocher(id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: coche }}
        accessibilityLabel={`Cocher ${nom}`}
        hitSlop={8}
      >
        <Animated.View
          style={[
            styles.case,
            {
              borderColor: coche ? c.accent : c.bordure,
              transform: [{ scale: echelle }],
            },
            coche && { backgroundColor: c.accent },
          ]}
        >
          {coche && (
            <MaterialCommunityIcons
              name="check-bold"
              size={18}
              color={c.surAccent}
            />
          )}
        </Animated.View>
      </Pressable>

      {image && (
        <Image source={image} contentFit="contain" style={styles.miniature} />
      )}

      {/* Le nom, puis le prix et le rayon */}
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
            coche && { textDecorationLine: "line-through", color: c.texteDoux },
          ]}
        >
          {nom}
        </Text>
        <View style={styles.details}>
          <Pressable
            onPress={onChangerPrix ? () => onChangerPrix(id) : undefined}
            onLongPress={() => onSupprimer(id)}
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
          <Text style={[styles.point, { color: c.texteDoux }]}>·</Text>
          <View
            style={[styles.pastille, { backgroundColor: infosRayon?.couleur }]}
          />
          <Text
            style={[styles.rayon, { color: c.texteDoux }]}
            numberOfLines={1}
          >
            {infosRayon?.nom}
          </Text>
        </View>
      </Pressable>

      {/* La pilule de quantité */}
      <View style={[styles.pilule, { backgroundColor: c.fond }]}>
        <Pressable
          onPress={() => onMoins(id)}
          disabled={minimum}
          accessibilityRole="button"
          accessibilityLabel={`Diminuer la quantité de ${nom}`}
          hitSlop={6}
          style={({ pressed }) => [
            styles.boutonQuantite,
            pressed && styles.appuye,
          ]}
        >
          <MaterialCommunityIcons
            name="minus"
            size={18}
            color={minimum ? c.bordure : c.texte}
          />
        </Pressable>
        <Text style={[styles.nombre, { color: c.texte }]}>{quantite}</Text>
        <Pressable
          onPress={() => onPlus(id)}
          accessibilityRole="button"
          accessibilityLabel={`Augmenter la quantité de ${nom}`}
          hitSlop={6}
          style={({ pressed }) => [
            styles.boutonQuantite,
            pressed && styles.appuye,
          ]}
        >
          <MaterialCommunityIcons name="plus" size={18} color={c.accent} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  carte: {
    flexDirection: "row",
    alignItems: "center",
    gap: espacements.m,
    marginHorizontal: espacements.m,
    marginVertical: espacements.xs,
    padding: espacements.m,
    borderRadius: arrondis.moyen,
  },
  estompee: { opacity: 0.6 },
  case: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  miniature: { width: 40, height: 40, borderRadius: arrondis.petit },
  infos: { flex: 1, gap: 4 },
  nom: { fontSize: tailles.normal, fontWeight: "700" },
  details: { flexDirection: "row", alignItems: "center", gap: 6 },
  prix: { fontSize: tailles.petit, fontWeight: "600" },
  point: { fontSize: tailles.petit },
  pastille: { width: 8, height: 8, borderRadius: 4 },
  rayon: { fontSize: tailles.petit, flexShrink: 1 },
  pilule: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: arrondis.pilule,
    padding: 2,
  },
  boutonQuantite: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 17,
  },
  nombre: {
    minWidth: 22,
    textAlign: "center",
    fontSize: tailles.normal,
    fontWeight: "700",
  },
  appuye: { opacity: 0.5 },
});
