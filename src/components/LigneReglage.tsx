import { useCouleurs } from "@/hooks/useCouleurs";
import { espacements, tailles } from "@/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import type { ComponentProps, ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type LigneReglageProps = {
  icone: ComponentProps<typeof MaterialCommunityIcons>["name"];
  titre: string;
  sousTitre?: string;
  droite?: ReactNode;
  onPress?: () => void;
  derniere?: boolean;
};

export default function LigneReglage({
  icone,
  titre,
  sousTitre,
  droite,
  onPress,
  derniere,
}: LigneReglageProps) {
  const c = useCouleurs();
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? "button" : undefined}
      style={({ pressed }) => [
        styles.ligne,
        pressed && { backgroundColor: c.fond },
      ]}
    >
      <View style={[styles.pastille, { backgroundColor: c.accentDoux }]}>
        <MaterialCommunityIcons name={icone} size={20} color={c.accent} />
      </View>
      <View
        style={[
          styles.contenu,
          !derniere && {
            borderBottomColor: c.bordure,
            borderBottomWidth: StyleSheet.hairlineWidth,
          },
        ]}
      >
        <View style={styles.textes}>
          <Text style={[styles.titre, { color: c.texte }]}>{titre}</Text>
          {sousTitre && (
            <Text
              style={[styles.sousTitre, { color: c.texteDoux }]}
              numberOfLines={1}
            >
              {sousTitre}
            </Text>
          )}
        </View>
        {droite}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  ligne: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: espacements.m,
    gap: espacements.m,
  },
  pastille: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  contenu: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: espacements.s,
    paddingVertical: espacements.m,
    paddingRight: espacements.m,
  },
  textes: { flex: 1, gap: 2 },
  titre: { fontSize: tailles.normal, fontWeight: "600" },
  sousTitre: { fontSize: tailles.petit },
});
