import type { Liste } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CLE = "courses-liste";
const VERSION = 1;

export async function ecrireListe(liste: Liste): Promise<void> {
  const texte = JSON.stringify({ version: VERSION, liste });
  await AsyncStorage.setItem(CLE, texte);
}

export async function lireListe(): Promise<Liste | null> {
  const texte = await AsyncStorage.getItem(CLE);
  if (texte === null) return null;

  try {
    const donnees = JSON.parse(texte);
    if (donnees.version !== VERSION) return null;
    if (!Array.isArray(donnees.liste?.articles)) return null;
    return donnees.liste;
  } catch {
    return null;
  }
}
