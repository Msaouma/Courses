import BoutonPrincipal from "@/components/BoutonPrincipal";
import EtatVide from "@/components/EtatVide";
import LigneArticle from "@/components/LigneArticle";
import { useCouleurs } from "@/hooks/useCouleurs";
import { espacements, tailles } from "@/theme";
import type { Article } from "@/types";
import { ScrollView, StyleSheet, TextInput, View } from "react-native";

const ARTICLES_ESSAI: Article[] = [
  {
    id: "1",
    nom: "Lait demi-écrémé",
    quantite: 2,
    rayon: "frais",
    coche: false,
  },
  { id: "2", nom: "Pommes", quantite: 6, rayon: "fruits-legumes", coche: true },
  { id: "3", nom: "Dentifrice", quantite: 1, rayon: "hygiene", coche: false },
];

export default function Liste() {
  const c = useCouleurs();

  return (
    <View style={[styles.ecran, { backgroundColor: c.fond }]}>
      <View style={styles.saisie}>
        <TextInput
          placeholder="Ajouter un article"
          placeholderTextColor={c.texteDoux}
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
          onPress={() => console.log("ajouter")}
        />
      </View>
      <ScrollView style={[styles.ecran, { backgroundColor: c.fond }]}>
        {ARTICLES_ESSAI.map((article) => (
          <LigneArticle
            key={article.id}
            article={article}
            onCocher={(id) => console.log("cocher", id)}
            onPlus={(id) => console.log("plus", id)}
            onMoins={(id) => console.log("moins", id)}
          />
        ))}
      </ScrollView>
      <EtatVide icone="cart-outline" texte="Ta liste est vide" />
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
});
