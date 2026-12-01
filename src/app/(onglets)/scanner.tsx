import BoutonPrincipal from "@/components/BoutonPrincipal";
import EtatVide from "@/components/EtatVide";
import { useCouleurs } from "@/hooks/useCouleurs";
import { espacements, tailles } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Haptics from "expo-haptics";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Scanner() {
  const c = useCouleurs();
  const [permission, demanderPermission] = useCameraPermissions();
  const dejaScanne = useRef(false);
  const [visible, setVisible] = useState(false);
  useFocusEffect(
    useCallback(() => {
      setVisible(true);
      dejaScanne.current = false;
      return () => setVisible(false);
    }, []),
  );
  const [lampe, setLampe] = useState(false);

  useEffect(() => {
    if (visible) dejaScanne.current = false;
  }, [visible]);

  const surScan = (code: string) => {
    if (dejaScanne.current) return;
    dejaScanne.current = true;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setLampe(false);
    router.push(`/produit/${code}`);
  };

  if (!permission) {
    return (
      <View style={[styles.centre, { backgroundColor: c.fond }]}>
        <ActivityIndicator size="large" color={c.accent} />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={[styles.centre, { backgroundColor: c.fond }]}>
        <EtatVide
          icone="camera-outline"
          texte="Pour scanner un produit, Courses a besoin de l'appareil photo."
        />
        {permission.canAskAgain ? (
          <BoutonPrincipal
            libelle="Autoriser la caméra"
            onPress={demanderPermission}
          />
        ) : (
          <BoutonPrincipal
            libelle="Ouvrir les Réglages"
            onPress={() => Linking.openSettings()}
          />
        )}
      </View>
    );
  }

  return (
    <View style={styles.ecran}>
      {visible && (
        <CameraView
          style={StyleSheet.absoluteFill}
          enableTorch={lampe}
          barcodeScannerSettings={{
            barcodeTypes: ["ean13", "ean8", "upc_a", "upc_e"],
          }}
          onBarcodeScanned={({ data }) => surScan(data)}
        />
      )}

      {/* Le cadre de visée, par-dessus la caméra */}
      <View style={styles.calque} pointerEvents="none">
        <View style={styles.cadre} />
        <Text style={styles.consigne}>Place le code-barres dans le cadre</Text>
      </View>

      {/* La lampe */}
      <Pressable
        onPress={() => setLampe((l) => !l)}
        accessibilityRole="button"
        accessibilityLabel={lampe ? "Éteindre la lampe" : "Allumer la lampe"}
        style={[styles.boutonLampe, lampe && { backgroundColor: c.accent }]}
      >
        <Ionicons
          name={lampe ? "flashlight" : "flashlight-outline"}
          size={24}
          color="#FFFFFF"
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: "#000000" },
  centre: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: espacements.m,
    padding: espacements.l,
  },
  calque: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
    gap: espacements.m,
  },
  cadre: {
    width: 260,
    height: 160,
    borderWidth: 3,
    borderColor: "#FFFFFF",
    borderRadius: 16,
  },
  consigne: { color: "#FFFFFF", fontSize: tailles.normal, fontWeight: "600" },
  boutonLampe: {
    position: "absolute",
    bottom: espacements.xl,
    alignSelf: "center",
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
});
