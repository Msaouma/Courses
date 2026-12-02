import BoutonPrincipal from "@/components/BoutonPrincipal";
import EtatVide from "@/components/EtatVide";
import LigneArticle from "@/components/LigneArticle";
import { useListe } from "@/context/ListeContext";
import { RAYONS } from "@/donnees/rayon";
import { useCouleurs } from "@/hooks/useCouleurs";
import { confirmerSuppression } from "@/outils/confirmer";
import { formaterPrix, lirePrix, totalArticles } from "@/outils/prix";
import { espacements, tailles } from "@/theme";
import type { Article } from "@/types";
import { Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function EcranRayon() {
  // 1. Les hooks, tous en haut
  const { id } = useLocalSearchParams<{ id: string }>();
  const { liste, dispatch } = useListe();
  const c = useCouleurs();
  const [saisieNom, setSaisieNom] = useState("");
  const [saisiePrix, setSaisiePrix] = useState("");
  const [articleEnEdition, setArticleEnEdition] = useState<Article | null>(
    null,
  );
  const [nouveauPrix, setNouveauPrix] = useState("");

  // 2. Le rayon, retrouvé grâce à l'adresse
  const rayon = RAYONS.find((r) => r.id === id);

  if (!rayon) {
    return (
      <View style={[styles.centre, { backgroundColor: c.fond }]}>
        <Stack.Screen options={{ title: "Rayon introuvable" }} />
        <EtatVide icone="help-circle-outline" texte="Ce rayon n'existe pas." />
      </View>
    );
  }

  // 3. Les valeurs dérivées : les articles du rayon et les totaux
  const articles = liste.articles.filter((a) => a.rayon === rayon.id);
  const totalRayon = totalArticles(articles);
  const totalChariot = totalArticles(articles.filter((a) => a.coche));

  // 4. L'ajout, dans CE rayon, avec le prix
  const ajouter = () => {
    dispatch({
      type: "ajouter",
      id: Date.now().toString(),
      nom: saisieNom,
      rayon: rayon.id,
      prix: lirePrix(saisiePrix),
    });
    setSaisieNom("");
    setSaisiePrix("");
  };

  const styleChamp = {
    color: c.texte,
    backgroundColor: c.surface,
    borderColor: c.bordure,
  };

  const ouvrirEdition = (articleId: string) => {
    const article = articles.find((a) => a.id === articleId);
    if (!article) return;
    setArticleEnEdition(article);
    setNouveauPrix(
      article.prix === undefined
        ? ""
        : (article.prix / 100).toFixed(2).replace(".", ","),
    );
  };

  const fermerEdition = () => {
    setArticleEnEdition(null);
    setNouveauPrix("");
  };

  const enregistrerPrix = () => {
    if (!articleEnEdition) return;
    dispatch({
      type: "changerPrix",
      id: articleEnEdition.id,
      prix: lirePrix(nouveauPrix),
    });
    fermerEdition();
  };
  return (
    <View style={[styles.ecran, { backgroundColor: c.fond }]}>
      <Stack.Screen
        options={{
          title: rayon.nom,
          headerStyle: { backgroundColor: rayon.couleur },
          headerTintColor: "#FFFFFF",
        }}
      />

      {/* La saisie : le nom et le prix */}
      <View style={styles.saisie}>
        <TextInput
          placeholder="Ajouter un article"
          placeholderTextColor={c.texteDoux}
          value={saisieNom}
          onChangeText={setSaisieNom}
          style={[styles.champ, styles.champNom, styleChamp]}
        />
        <TextInput
          placeholder="Prix"
          placeholderTextColor={c.texteDoux}
          value={saisiePrix}
          onChangeText={setSaisiePrix}
          keyboardType="decimal-pad"
          style={[styles.champ, styles.champPrix, styleChamp]}
        />
        <BoutonPrincipal
          libelle="Ajouter"
          onPress={ajouter}
          desactive={saisieNom.trim() === ""}
        />
      </View>

      {/* La liste du rayon */}
      <FlatList
        data={articles}
        keyExtractor={(a) => a.id}
        renderItem={({ item }) => (
          <LigneArticle
            article={item}
            onCocher={(articleId) =>
              dispatch({ type: "cocher", id: articleId })
            }
            onPlus={(articleId) =>
              dispatch({ type: "changerQuantite", id: articleId, delta: 1 })
            }
            onMoins={(articleId) =>
              dispatch({ type: "changerQuantite", id: articleId, delta: -1 })
            }
            onSupprimer={(articleId) =>
              confirmerSuppression(item.nom, () =>
                dispatch({ type: "supprimer", id: articleId }),
              )
            }
            onChangerPrix={ouvrirEdition}
          />
        )}
        ListEmptyComponent={
          <EtatVide
            icone="basket-outline"
            texte={`Rien dans ${rayon.nom} pour l'instant`}
          />
        }
        keyboardShouldPersistTaps="handled"
        style={styles.liste}
      />

      {/* Les totaux, en bas */}
      <View
        style={[
          styles.pied,
          { backgroundColor: c.surface, borderTopColor: c.bordure },
        ]}
      >
        <Text style={[styles.total, { color: c.texte }]}>
          Total du rayon : {formaterPrix(totalRayon)}
        </Text>
        <Text style={[styles.chariot, { color: c.texteDoux }]}>
          Dans le chariot : {formaterPrix(totalChariot)}
        </Text>
      </View>

      <Modal
        visible={articleEnEdition !== null}
        transparent
        animationType="fade"
        onRequestClose={fermerEdition}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.voile}
        >
          <View style={[styles.fenetre, { backgroundColor: c.surface }]}>
            <Text style={[styles.titreFenetre, { color: c.texte }]}>
              Prix de {articleEnEdition?.nom}
            </Text>

            <TextInput
              value={nouveauPrix}
              onChangeText={setNouveauPrix}
              onSubmitEditing={enregistrerPrix}
              keyboardType="decimal-pad"
              autoFocus
              placeholder="Prix en euros"
              placeholderTextColor={c.texteDoux}
              style={[
                styles.champ,
                {
                  color: c.texte,
                  backgroundColor: c.fond,
                  borderColor: c.bordure,
                },
              ]}
            />

            <View style={styles.boutons}>
              <Pressable
                onPress={fermerEdition}
                accessibilityRole="button"
                style={styles.annuler}
              >
                <Text style={{ color: c.texteDoux, fontSize: tailles.normal }}>
                  Annuler
                </Text>
              </Pressable>
              <BoutonPrincipal
                libelle="Enregistrer"
                onPress={enregistrerPrix}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1 },
  centre: { flex: 1, alignItems: "center", justifyContent: "center" },
  saisie: { flexDirection: "row", gap: espacements.s, padding: espacements.m },
  champ: {
    minHeight: 44,
    paddingHorizontal: espacements.m,
    borderWidth: 1,
    borderRadius: espacements.s,
    fontSize: tailles.normal,
  },
  champNom: { flex: 1 },
  champPrix: { width: 90 },
  liste: { flex: 1 },
  pied: { padding: espacements.m, gap: espacements.xs, borderTopWidth: 1 },
  total: { fontSize: tailles.normal, fontWeight: "700" },
  chariot: { fontSize: tailles.petit },
  voile: {
    flex: 1,
    justifyContent: "center",
    padding: espacements.l,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  fenetre: { borderRadius: 16, padding: espacements.l, gap: espacements.m },
  titreFenetre: { fontSize: tailles.titre, fontWeight: "700" },
  boutons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: espacements.m,
  },
  annuler: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: espacements.s,
  },
});
