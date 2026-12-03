import { useListe } from "@/context/ListeContext";
import { RAYONS } from "@/donnees/rayon";
import { useCouleurs } from "@/hooks/useCouleurs";
import { formaterPrix, totalArticles } from "@/outils/prix";
import { arrondis, espacements, tailles } from "@/theme";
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
      {/* Le résumé : une étiquette, puis le montant en grand */}
      <View style={styles.resume}>
        <Text style={[styles.etiquette, { color: c.texteDoux }]}>
          Total de ma liste
        </Text>
        <Text style={[styles.total, { color: c.texte }]}>
          {formaterPrix(totalListe)}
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
              {/* Couche 1 : l'ombre, et la carte qui s'enfonce au toucher */}
              <Pressable
                onPress={() => router.push(`/rayon/${r.id}`)}
                accessibilityRole="button"
                accessibilityLabel={`${r.nom}, ${restants} article${restants > 1 ? "s" : ""} à prendre`}
                style={({ pressed }) => [
                  styles.ombre,
                  { backgroundColor: c.surface },
                  pressed && styles.appuye,
                ]}
              >
                {/* Couche 2 : l'arrondi, qui coupe le bandeau */}
                <View style={styles.carte}>
                  <View style={[styles.visuel, { backgroundColor: r.couleur }]}>
                    <MaterialCommunityIcons
                      name={r.icone}
                      size={56}
                      color="#FFFFFF"
                    />
                    {restants > 0 && (
                      <View style={styles.badge}>
                        <Text style={[styles.texteBadge, { color: r.couleur }]}>
                          {restants}
                        </Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.infos}>
                    <Text
                      style={[styles.nom, { color: c.texte }]}
                      numberOfLines={1}
                    >
                      {r.nom}
                    </Text>
                    {restants === 0 ? (
                      <Text style={[styles.vide, { color: c.texteDoux }]}>
                        Rien à prendre
                      </Text>
                    ) : (
                      <Text style={[styles.prix, { color: c.texte }]}>
                        {formaterPrix(totalArticles(articles))}
                      </Text>
                    )}
                  </View>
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
  contenu: { padding: espacements.s, paddingBottom: espacements.xl },
  resume: { padding: espacements.s, paddingBottom: espacements.m },
  etiquette: {
    fontSize: tailles.petit,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  total: { fontSize: 34, fontWeight: "800", letterSpacing: -0.5 },
  chariot: { fontSize: tailles.normal },
  grille: { flexDirection: "row", flexWrap: "wrap" },
  case: { width: "50%", padding: espacements.s },
  ombre: {
    borderRadius: arrondis.grand,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  carte: { borderRadius: arrondis.grand, overflow: "hidden" },
  visuel: { height: 120, alignItems: "center", justifyContent: "center" },
  badge: {
    position: "absolute",
    top: espacements.s,
    right: espacements.s,
    minWidth: 26,
    height: 26,
    borderRadius: 13,
    paddingHorizontal: 6,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  texteBadge: { fontSize: tailles.petit, fontWeight: "800" },
  infos: { padding: espacements.m, gap: 2 },
  nom: { fontSize: tailles.normal, fontWeight: "700" },
  prix: { fontSize: tailles.titre, fontWeight: "800" },
  vide: { fontSize: tailles.petit, paddingVertical: 6 },
  appuye: { opacity: 0.85, transform: [{ scale: 0.97 }] },
});
