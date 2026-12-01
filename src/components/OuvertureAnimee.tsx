import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text } from "react-native";

type OuvertureAnimeeProps = { onFin: () => void };

const FOND = "#1D4ED8";

export default function OuvertureAnimee({ onFin }: OuvertureAnimeeProps) {
  // Trois valeurs animées, gardées d'un rendu à l'autre
  const echelle = useRef(new Animated.Value(0.6)).current;
  const opaciteLogo = useRef(new Animated.Value(0)).current;
  const opaciteFond = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      // 1. Le logo apparaît en grandissant, avec un rebond
      Animated.parallel([
        Animated.timing(opaciteLogo, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(echelle, {
          toValue: 1,
          friction: 4,
          useNativeDriver: true,
        }),
      ]),
      // 2. Une courte pause, pour qu'on le voie
      Animated.delay(400),
      // 3. Tout l'écran s'efface en fondu
      Animated.timing(opaciteFond, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => onFin());
  }, []);

  return (
    <Animated.View
      style={[styles.fond, { opacity: opaciteFond }]}
      pointerEvents="none"
    >
      <Animated.View
        style={[
          styles.cercle,
          { opacity: opaciteLogo, transform: [{ scale: echelle }] },
        ]}
      >
        <MaterialCommunityIcons name="shopping" size={64} color={FOND} />
      </Animated.View>
      <Animated.View style={{ opacity: opaciteLogo }}>
        <Text style={styles.nom}>Courses</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fond: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: FOND,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  cercle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  nom: { color: "#FFFFFF", fontSize: 28, fontWeight: "800" },
});
