import BoutonPrincipal from "@/components/BoutonPrincipal";
import EtatVide from "@/components/EtatVide";
import LigneArticle from "@/components/LigneArticle";
import { useListe } from "@/context/ListeContext";
import { RAYONS } from "@/donnees/rayon";
import { useCouleurs } from "@/hooks/useCouleurs";
import { espacements, tailles } from "@/theme";
import type { Rayon } from "@/types";
import * as Haptics from "expo-haptics";
import { Link } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Liste() {
  const { liste, dispatch } = useListe();
  const c = useCouleurs();
  const [saisie, setSaisie] = useState("");
  const [rayon, setRayon] = useState<Rayon>("autre");

  const sections = RAYONS.map((r) => ({
    titre: r.nom,
    couleur: r.couleur,
    data: liste.articles.filter((a) => a.rayon === r.id),
  })).filter((s) => s.data.length > 0);

  const restants = liste.articles.filter((a) => !a.coche).length;

  const ajouter = () => {
    dispatch({
      type: "ajouter",
      id: Date.now().toString(),
      nom: saisie,
      rayon,
    });
    setSaisie("");
  };

  const confirmerSuppression = (id: string) => {
    const article = liste.articles.find((item) => item.id === id);
    if (!article) return;
    Alert.alert("Supprimer cet article ?", article.nom, [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: () => dispatch({ type: "supprimer", id }),
      },
    ]);
  };

  return (
    <View style={[styles.ecran, { backgroundColor: c.fond }]}>
      <View style={styles.saisie}>
        <TextInput
          placeholder="Ajouter un article"
          placeholderTextColor={c.texteDoux}
          value={saisie}
          onChangeText={setSaisie}
          onSubmitEditing={ajouter}
          style={[
            styles.champ,
            {
              color: c.texte,
              backgroundColor: c.surface,
              borderColor: c.bordure,
            },
          ]}
        />
        <BoutonPrincipal
          libelle="Ajouter"
          onPress={ajouter}
          desactive={saisie.trim() === ""}
        />
      </View>
      <Link
        href="/rayon/fruits-legumes"
        style={{ color: c.accent, paddingHorizontal: espacements.m }}
      >
        Tester un rayon
      </Link>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.rangeeRayons}
        contentContainerStyle={styles.contenuRayons}
      >
        {RAYONS.map((r) => {
          const choisi = r.id === rayon;
          return (
            <Pressable
              key={r.id}
              onPress={() => setRayon(r.id)}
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
              <View
                style={[styles.pointRayon, { backgroundColor: r.couleur }]}
              />
              <Text style={{ color: choisi ? c.surAccent : c.texte }}>
                {r.nom}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
      {liste.articles.length > 0 && (
        <Text style={[styles.restants, { color: c.texteDoux }]}>
          {restants === 0
            ? "Tout est dans le chariot"
            : restants === 1
              ? "1 article à prendre"
              : `${restants} articles à prendre`}
        </Text>
      )}

      <SectionList
        sections={sections}
        keyExtractor={(a) => a.id}
        renderItem={({ item }) => (
          <LigneArticle
            article={item}
            onCocher={(id) => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              dispatch({ type: "cocher", id });
            }}
            onPlus={(id) => dispatch({ type: "changerQuantite", id, delta: 1 })}
            onMoins={(id) =>
              dispatch({ type: "changerQuantite", id, delta: -1 })
            }
            onSupprimer={confirmerSuppression}
          />
        )}
        renderSectionHeader={({ section }) => (
          <View style={[styles.enTete, { backgroundColor: c.fond }]}>
            <View
              style={[styles.pastille, { backgroundColor: section.couleur }]}
            />
            <Text style={[styles.titreSection, { color: c.texteDoux }]}>
              {section.titre}
            </Text>
          </View>
        )}
        stickySectionHeadersEnabled
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <EtatVide icone="cart-outline" texte="Ta liste est vide" />
        }
        style={styles.liste}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1 },
  saisie: { flexDirection: "row", gap: espacements.s, padding: espacements.m },
  champ: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: espacements.m,
    borderWidth: 1,
    borderRadius: espacements.s,
    fontSize: tailles.normal,
  },
  liste: { flex: 1 },
  enTete: {
    flexDirection: "row",
    alignItems: "center",
    gap: espacements.s,
    paddingHorizontal: espacements.m,
    paddingVertical: espacements.s,
  },
  pastille: { width: 10, height: 10, borderRadius: 5 },
  titreSection: {
    fontSize: tailles.petit,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  restants: {
    fontSize: tailles.petit,
    paddingHorizontal: espacements.m,
    paddingBottom: espacements.s,
  },
  rangeeRayons: { flexGrow: 0 },
  contenuRayons: {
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
  pointRayon: { width: 8, height: 8, borderRadius: 4 },
});
