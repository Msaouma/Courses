import { useListe } from "@/context/ListeContext";
import { StyleSheet, Text, View } from "react-native";

export default function Reglages() {
  const { liste } = useListe();

  return (
    <View style={styles.container}>
      <Text>Réglages</Text>
      <Text>Articles dans la liste : {liste.articles.length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});
