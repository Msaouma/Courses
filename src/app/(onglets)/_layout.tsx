import { useCouleurs } from "@/hooks/useCouleurs";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import type { ComponentProps } from "react";
import { StyleSheet, View } from "react-native";

export default function OngletsLayout() {
  const c = useCouleurs();
  const icone =
    (nom: ComponentProps<typeof MaterialCommunityIcons>["name"]) =>
    ({ color, size }: { color: unknown; size: number }) => (
      <MaterialCommunityIcons
        name={nom}
        size={size}
        color={typeof color === "string" ? color : undefined}
      />
    );
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: c.surface },
        headerTintColor: c.texte,
        headerShadowVisible: false,
        tabBarStyle: { backgroundColor: c.surface, borderTopColor: c.bordure },
        tabBarActiveTintColor: c.accent,
        tabBarInactiveTintColor: c.texteDoux,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Rayons",
          tabBarIcon: icone("view-grid-outline"),
        }}
      />
      <Tabs.Screen
        name="scanner"
        options={{
          title: "Scanner",
          tabBarIconStyle: { width: 56, height: 56, marginTop: -2 },
          tabBarLabel: () => null,
          tabBarIcon: () => (
            <View style={styles.boutonScanner}>
              <MaterialCommunityIcons
                name="barcode-scan"
                size={28}
                color="#FFFFFF"
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="courses"
        options={{
          title: "Courses",
          tabBarIcon: icone("cart-outline"),
        }}
      />
      <Tabs.Screen
        name="reglages"
        options={{
          title: "Réglages",
          tabBarIcon: icone("cog-outline"),
        }}
      />
    </Tabs>
  );
}
const styles = StyleSheet.create({
  boutonScanner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#1D4ED8",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
});

{
  /* 
  <Tabs.Screen
        name="index"
        options={{
          title: "Rayons",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="grid-outline"
              color={typeof color === "string" ? color : undefined}
              size={size}
            />
          ),
        }}
      />
  <Tabs.Screen
        name="liste"
        options={{
          title: "Liste",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="list"
              color={typeof color === "string" ? color : undefined}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="reglages"
        options={{
          title: "Réglages",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="settings-outline"
              color={typeof color === "string" ? color : undefined}
              size={size}
            />
          ),
        }}
      /> */
}
