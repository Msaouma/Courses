import { useCouleurs } from "@/hooks/useCouleurs";
import { espacements } from "@/theme";
import { StyleSheet, Text, View } from "react-native";

export default function Scanner() {
  const c = useCouleurs();

  return (
    <View style={[styles.container, { backgroundColor: c.fond }]}>
      <Text>Scanner</Text>
    </View>
    // <View style={[styles.container, { backgroundColor: c.fond }]}>
    //   <Image
    //     style={styles.image}
    //     accessibilityLabel="Sweat zippé"
    //     source={{
    //       uri: "https://www.lecoqsportif.com/cdn/shop/files/1720440_1.jpg",
    //     }}
    //   />
    //   <Text style={[styles.nom, { color: c.texte }]}>Sweat zippé</Text>
    //   <Text style={[styles.prix, { color: c.texteDoux }]}>150,00 €</Text>
    //   <Pressable
    //     onPress={() => console.log("ajouter")}
    //     style={({ pressed }) => [
    //       styles.bouton,
    //       { backgroundColor: c.accent },
    //       pressed && styles.appuye,
    //     ]}
    //   >
    //     <Text style={[{ color: c.surAccent }]}>Panier</Text>
    //   </Pressable>
    // </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: espacements.xs,
  },
  // image: { width: 240, height: 240, resizeMode: "contain" },
  // bouton: {
  //   paddingHorizontal: espacements.m,
  //   paddingVertical: espacements.s,
  //   borderRadius: espacements.xs,
  //   marginTop: espacements.s,
  // },
  // appuye: { opacity: 0.7 },
  // nom: { fontSize: tailles.titre, fontWeight: 900 },
  // prix: { fontSize: tailles.petit, fontWeight: 400 },
  // textBouton: { fontSize: tailles.normal, fontWeight: 600 },
});
