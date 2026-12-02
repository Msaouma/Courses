import { Alert } from "react-native";

export function confirmerSuppression(nom: string, supprimer: () => void) {
  Alert.alert("Supprimer cet article ?", nom, [
    { text: "Annuler", style: "cancel" },
    { text: "Supprimer", style: "destructive", onPress: supprimer },
  ]);
}
