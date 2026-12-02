import BoutonPrincipal from "@/components/BoutonPrincipal";
import ChoixRayon from "@/components/ChoixRayon";
import EtatVide from "@/components/EtatVide";
import { useListe } from "@/context/ListeContext";
import { useCouleurs } from "@/hooks/useCouleurs";
import { useProduit } from "@/hooks/useProduit";
import { espacements, tailles } from "@/theme";
import type { Rayon } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

const COULEURS_NUTRISCORE: Record<string, string> = {
  a: "#038141",
  b: "#85BB2F",
  c: "#FECB02",
  d: "#EE8100",
  e: "#E63E11",
};

export default function FicheProduit() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const { produit, chargement, erreur, recharger } = useProduit(code);
  const { dispatch } = useListe();
  const c = useCouleurs();
  const [rayon, setRayon] = useState<Rayon>("autre");

  if (chargement) {
    return (
      <View style={[styles.centre, { backgroundColor: c.fond }]}>
        <Stack.Screen options={{ title: "Chargement…" }} />
        <ActivityIndicator size="large" color={c.accent} />
      </View>
    );
  }

  if (erreur) {
    return (
      <View style={[styles.centre, { backgroundColor: c.fond }]}>
        <Stack.Screen options={{ title: "Erreur" }} />
        <EtatVide icone="cloud-offline-outline" texte={erreur} />
        <BoutonPrincipal libelle="Réessayer" onPress={recharger} />
      </View>
    );
  }

  if (!produit) {
    return (
      <View style={[styles.centre, { backgroundColor: c.fond }]}>
        <Stack.Screen options={{ title: "Introuvable" }} />
        <EtatVide
          icone="help-circle-outline"
          texte={`Aucun produit pour le code ${code}`}
        />
      </View>
    );
  }

  const couleurNutri = produit.nutriscore
    ? COULEURS_NUTRISCORE[produit.nutriscore]
    : undefined;

  const ajouter = () => {
    dispatch({
      type: "ajouter",
      id: Date.now().toString(),
      nom: produit.nom,
      rayon: rayon,
      codeBarres: code,
      image: produit.image,
    });
    router.back();
  };

  return (
    <View style={[styles.fiche, { backgroundColor: c.fond }]}>
      <Stack.Screen options={{ title: produit.nom }} />

      {produit.image ? (
        <Image
          source={produit.image}
          contentFit="contain"
          style={styles.image}
        />
      ) : (
        <Ionicons name="image-outline" size={96} color={c.texteDoux} />
      )}

      <Text style={[styles.nom, { color: c.texte }]}>{produit.nom}</Text>
      {produit.marque && (
        <Text style={[styles.marque, { color: c.texteDoux }]}>
          {produit.marque}
        </Text>
      )}

      {couleurNutri && (
        <View style={[styles.nutri, { backgroundColor: couleurNutri }]}>
          <Text style={styles.lettreNutri}>
            Nutri-Score {produit.nutriscore?.toUpperCase()}
          </Text>
        </View>
      )}

      <View style={styles.blocRayon}>
        <Text style={[styles.question, { color: c.texte }]}>
          Dans quel rayon ?
        </Text>
        <ChoixRayon valeur={rayon} onChange={setRayon} />
      </View>

      <BoutonPrincipal libelle="Ajouter à la liste" onPress={ajouter} />
    </View>
  );
}

const styles = StyleSheet.create({
  centre: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: espacements.m,
  },
  fiche: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: espacements.l,
    gap: espacements.m,
  },
  image: { width: 200, height: 200 },
  nom: { fontSize: tailles.titre, fontWeight: "700", textAlign: "center" },
  marque: { fontSize: tailles.normal },
  nutri: {
    paddingHorizontal: espacements.m,
    paddingVertical: espacements.s,
    borderRadius: 999,
  },
  lettreNutri: { color: "#FFFFFF", fontWeight: "700" },
  blocRayon: { alignSelf: "stretch", gap: espacements.s },
  question: {
    fontSize: tailles.normal,
    fontWeight: "600",
    paddingHorizontal: espacements.m,
  },
});
