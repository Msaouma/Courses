import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(onglets)" options={{ headerShown: false }} />
    </Stack>
  );
}
