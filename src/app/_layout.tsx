import { ListeProvider } from "@/context/ListeContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <ListeProvider>
      <Stack>
        <Stack.Screen name="(onglets)" options={{ headerShown: false }} />
      </Stack>
    </ListeProvider>
  );
}
