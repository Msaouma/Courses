import BoutonPrincipal from "@/components/BoutonPrincipal";
import EtatVide from "@/components/EtatVide";
import LigneArticle from "@/components/LigneArticle";
import { useListe } from "@/context/ListeContext";
import { RAYONS } from "@/donnees/rayon";
import { useCouleurs } from "@/hooks/useCouleurs";
import { confirmerSuppression } from "@/outils/confirmer";
import { formaterPrix, totalArticles } from "@/outils/prix";
import { espacements, tailles } from "@/theme";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { Alert, SectionList, StyleSheet, Text, View } from "react-native";

export default function Courses() {
  const { liste, dispatch } = useListe();
  const c = useCouleurs();

  const sections = RAYONS.map((r) => ({
    titre: r.nom,
    couleur: r.couleur,
    data: liste.articles
      .filter((a) => a.rayon === r.id)
      .sort((a, b) => Number(a.coche) - Number(b.coche)),
  })).filter((s) => s.data.length > 0);

  const supprimerAvecConfirmation = (id: string) => {
    const article = liste.articles.find((a) => a.id === id);
    if (!article) return;
    confirmerSuppression(article.nom, () =>
      dispatch({ type: "supprimer", id }),
    );
  };

  const nbArticles = liste.articles.length;
  const nbCoches = liste.articles.filter((a) => a.coche).length;
  const progression = nbArticles === 0 ? 0 : nbCoches / nbArticles;

  const totalChariot = totalArticles(liste.articles.filter((a) => a.coche));
  const totalReste = totalArticles(liste.articles.filter((a) => !a.coche));

  const terminerCourses = () => {
    Alert.alert(
      "Terminer mes courses ?",
      `${nbCoches} sur ${nbArticles} article${nbArticles > 1 ? "s" : ""} du chariot seront retirés de ta liste.`,
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Terminer",
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            dispatch({ type: "viderCoches" });
          },
        },
      ],
    );
  };

  return (
    <View style={[styles.ecran, { backgroundColor: c.fond }]}>
      {nbArticles > 0 && (
        <View style={styles.progressionBloc}>
          <Text style={[styles.texteProgression, { color: c.texte }]}>
            {progression === 1
              ? "Tout est dans le chariot !"
              : `${nbCoches} sur ${nbArticles} articles`}
          </Text>
          <View style={[styles.rail, { backgroundColor: c.bordure }]}>
            <View
              style={[
                styles.remplissage,
                { width: `${progression * 100}%`, backgroundColor: c.accent },
              ]}
            />
          </View>
        </View>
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
          <View style={styles.vide}>
            <EtatVide
              icone="cart-outline"
              texte="Ta liste est vide. Prépare-la depuis l'onglet Rayons."
            />
            <BoutonPrincipal
              libelle="Aller aux rayons"
              onPress={() => router.push("/")}
              variante="secondaire"
              icone="view-grid-outline"
            />
          </View>
        }
        style={styles.liste}
      />
      {nbArticles > 0 && (
        <View
          style={[
            styles.pied,
            { backgroundColor: c.surface, borderTopColor: c.bordure },
          ]}
        >
          <View style={styles.totaux}>
            <Text style={[styles.etiquette, { color: c.texteDoux }]}>
              Dans le chariot
            </Text>
            <Text style={[styles.total, { color: c.texte }]}>
              {formaterPrix(totalChariot)}
            </Text>
            <Text style={[styles.reste, { color: c.texteDoux }]}>
              Reste : {formaterPrix(totalReste)}
            </Text>
          </View>
          <BoutonPrincipal
            libelle="Terminer"
            onPress={terminerCourses}
            desactive={nbCoches === 0}
            icone="check-circle-outline"
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1 },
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
  progressionBloc: { padding: espacements.m, gap: espacements.s },
  texteProgression: { fontSize: tailles.normal, fontWeight: "600" },
  rail: { height: 8, borderRadius: 4, overflow: "hidden" },
  remplissage: { height: "100%", borderRadius: 4 },
  pied: {
    flexDirection: "row",
    alignItems: "center",
    gap: espacements.m,
    padding: espacements.m,
    borderTopWidth: 1,
  },
  totaux: { flex: 1 },
  etiquette: { fontSize: tailles.petit },
  total: { fontSize: tailles.titre, fontWeight: "800" },
  reste: { fontSize: tailles.petit },
});
