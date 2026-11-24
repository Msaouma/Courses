import { StyleSheet, Text, View } from "react-native";

export default function Reglages() {
  return (
    <View style={styles.container}>
      <Text>Reglages</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
