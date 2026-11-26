import { couleurs } from "@/theme";
import { useColorScheme } from "react-native";

export const useCouleurs = () => {
  const mode = useColorScheme();
  return mode === "dark" ? couleurs.sombre : couleurs.clair;
};
