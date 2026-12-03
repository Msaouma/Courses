import OuvertureAnimee from "@/components/OuvertureAnimee";
import { ListeProvider } from "@/context/ListeContext";
import { useCouleurs } from "@/hooks/useCouleurs";
import * as Notifications from "expo-notifications";
import { Stack } from "expo-router";
import { useState } from "react";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function RootLayout() {
  const [ouverture, setOuverture] = useState(true);
  const c = useCouleurs();

  return (
    <ListeProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: c.surface },
          headerTintColor: c.texte,
          headerShadowVisible: false,
          tabBarStyle: {
            backgroundColor: c.surface,
            borderTopColor: c.bordure,
          },
          tabBarActiveTintColor: c.accent,
          tabBarInactiveTintColor: c.texteDoux,
        }}
      >
        <Stack.Screen name="(onglets)" options={{ headerShown: false }} />
      </Stack>
      {ouverture && <OuvertureAnimee onFin={() => setOuverture(false)} />}
    </ListeProvider>
  );
}
