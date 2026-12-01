import { useListe } from "@/context/ListeContext";
import { RAYONS } from "@/donnees/rayon";
import { useCouleurs } from "@/hooks/useCouleurs";
import { formaterPrix, totalArticles } from "@/outils/prix";
import { espacements, tailles } from "@/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Accueil() {
  const { liste } = useListe();
  const c = useCouleurs();

  const totalListe = totalArticles(liste.articles);
  const totalChariot = totalArticles(liste.articles.filter((a) => a.coche));

  return (
    <ScrollView
      style={{ backgroundColor: c.fond }}
      contentContainerStyle={styles.contenu}
    >
      {/* Le résumé en haut */}
      <View style={styles.resume}>
        <Text style={[styles.total, { color: c.texte }]}>
          Total de la liste : {formaterPrix(totalListe)}
        </Text>
        <Text style={[styles.chariot, { color: c.texteDoux }]}>
          Dans le chariot : {formaterPrix(totalChariot)}
        </Text>
      </View>

      {/* La grille des rayons */}
      <View style={styles.grille}>
        {RAYONS.map((r) => {
          const articles = liste.articles.filter((a) => a.rayon === r.id);
          const restants = articles.filter((a) => !a.coche).length;
          return (
            <View key={r.id} style={styles.case}>
              <Pressable
                onPress={() => router.push(`/rayon/${r.id}`)}
                accessibilityRole="button"
                accessibilityLabel={`${r.nom}, ${restants} article${restants > 1 ? "s" : ""} à prendre`}
                style={({ pressed }) => [
                  styles.carte,
                  { backgroundColor: c.surface, borderColor: c.bordure },
                  pressed && styles.appuye,
                ]}
              >
                <View style={[styles.visuel, { backgroundColor: r.couleur }]}>
                  <MaterialCommunityIcons
                    name={r.icone}
                    size={56}
                    color="#FFFFFF"
                  />
                </View>
                <View style={styles.infos}>
                  <Text
                    style={[styles.nom, { color: c.texte }]}
                    numberOfLines={1}
                  >
                    {r.nom}
                  </Text>
                  <Text style={[styles.detail, { color: c.texteDoux }]}>
                    {restants === 0
                      ? "Rien à prendre"
                      : `${restants} à prendre`}
                  </Text>
                  <Text style={[styles.prix, { color: c.texte }]}>
                    {formaterPrix(totalArticles(articles))}
                  </Text>
                </View>
              </Pressable>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenu: { padding: espacements.s },
  resume: { padding: espacements.s, gap: espacements.xs },
  total: { fontSize: tailles.titre, fontWeight: "700" },
  chariot: { fontSize: tailles.normal },
  grille: { flexDirection: "row", flexWrap: "wrap" },
  case: { width: "50%", padding: espacements.s },
  carte: { borderRadius: 16, borderWidth: 1, overflow: "hidden" },
  visuel: { height: 110, alignItems: "center", justifyContent: "center" },
  infos: { padding: espacements.m, gap: 2 },
  nom: { fontSize: tailles.normal, fontWeight: "700" },
  detail: { fontSize: tailles.petit },
  prix: {
    fontSize: tailles.normal,
    fontWeight: "600",
    marginTop: espacements.xs,
  },
  appuye: { opacity: 0.7, transform: [{ scale: 0.97 }] },
});
