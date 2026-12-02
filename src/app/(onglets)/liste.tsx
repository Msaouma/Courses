import BoutonPrincipal from "@/components/BoutonPrincipal";
import ChoixRayon from "@/components/ChoixRayon";
import EtatVide from "@/components/EtatVide";
import LigneArticle from "@/components/LigneArticle";
import { useListe } from "@/context/ListeContext";
import { RAYONS } from "@/donnees/rayon";
import { useCouleurs } from "@/hooks/useCouleurs";
import { confirmerSuppression } from "@/outils/confirmer";
import { espacements, tailles } from "@/theme";
import type { Rayon } from "@/types";
import * as Haptics from "expo-haptics";
import { useState } from "react";
import { SectionList, StyleSheet, Text, TextInput, View } from "react-native";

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

  const supprimerAvecConfirmation = (id: string) => {
    const article = liste.articles.find((a) => a.id === id);
    if (!article) return;
    confirmerSuppression(article.nom, () =>
      dispatch({ type: "supprimer", id }),
    );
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
      <ChoixRayon valeur={rayon} onChange={setRayon} />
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
            onSupprimer={supprimerAvecConfirmation}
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
});
