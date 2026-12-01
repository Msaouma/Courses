import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function OngletsLayout() {
  console.log("Bonjour !!!");
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Accueil",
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
        name="scanner"
        options={{
          title: "Scanner",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="barcode-outline"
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
      />
    </Tabs>
  );
}
