import { StyleSheet, Text, View } from "react-native";

export default function Scanner() {
  return (
    <View style={styles.container}>
      <Text>Scanner</Text>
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
