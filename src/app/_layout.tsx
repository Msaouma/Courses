import OuvertureAnimee from "@/components/OuvertureAnimee";
import { ListeProvider } from "@/context/ListeContext";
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

  return (
    <ListeProvider>
      <Stack>
        <Stack.Screen name="(onglets)" options={{ headerShown: false }} />
      </Stack>
      {ouverture && <OuvertureAnimee onFin={() => setOuverture(false)} />}
    </ListeProvider>
  );
}
