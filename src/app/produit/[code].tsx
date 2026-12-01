import { Stack, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function FicheProduit() {
  const { code } = useLocalSearchParams<{ code: string }>();

  return (
    <View style={styles.ecran}>
      <Stack.Screen options={{ title: `Produit ${code}` }} />
      <Text>Code-barres : {code}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, alignItems: "center", justifyContent: "center" },
});
