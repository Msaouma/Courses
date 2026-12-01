import BoutonPrincipal from "@/components/BoutonPrincipal";
import EtatVide from "@/components/EtatVide";
import LigneArticle from "@/components/LigneArticle";
import { useListe } from "@/context/ListeContext";
import { RAYONS } from "@/donnees/rayon";
import { useCouleurs } from "@/hooks/useCouleurs";
import { formaterPrix, lirePrix, totalArticles } from "@/outils/prix";
import { espacements, tailles } from "@/theme";
import { Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";

export default function EcranRayon() {
  // 1. Les hooks, tous en haut
  const { id } = useLocalSearchParams<{ id: string }>();
  const { liste, dispatch } = useListe();
  const c = useCouleurs();
  const [saisieNom, setSaisieNom] = useState("");
  const [saisiePrix, setSaisiePrix] = useState("");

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
              dispatch({ type: "supprimer", id: articleId })
            }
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
});
