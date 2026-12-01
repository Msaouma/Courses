import BoutonPrincipal from "@/components/BoutonPrincipal";
import { useListe } from "@/context/ListeContext";
import { MAGASINS } from "@/donnees/magasins";
import { useCouleurs } from "@/hooks/useCouleurs";
import { distanceEnMetres, formaterDistance } from "@/outils/distance";
import { activerRappel, desactiverRappel, rappelActif } from "@/outils/rappels";
import { espacements, tailles } from "@/theme";
import * as Location from "expo-location";
import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

// Demander la permission puis lire la position actuelle
async function obtenirPosition() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") {
    throw new Error(
      "Autorise la localisation dans les Réglages de ton iPhone pour utiliser cette fonction.",
    );
  }
  const position = await Location.getCurrentPositionAsync();
  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  };
}

// Transformer une adresse en coordonnées (géocodage)
async function coordonneesDe(adresse: string) {
  const resultats = await Location.geocodeAsync(adresse);
  if (resultats.length === 0) {
    throw new Error(
      "Adresse introuvable. Vérifie-la, ou ajoute la ville et le code postal.",
    );
  }
  const { latitude, longitude } = resultats[0];
  return { latitude, longitude };
}

// Transformer des coordonnées en adresse lisible (géocodage inverse)
async function adresseDe(coords: { latitude: number; longitude: number }) {
  const [lieu] = await Location.reverseGeocodeAsync(coords);
  if (!lieu) return undefined;
  const morceaux = [lieu.street, lieu.postalCode, lieu.city].filter(Boolean);
  return morceaux.length > 0 ? morceaux.join(", ") : undefined;
}

export default function Reglages() {
  const c = useCouleurs();
  const { liste, dispatch } = useListe();
  const [recherche, setRecherche] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const [nomMagasin, setNomMagasin] = useState("");
  const [adresseMagasin, setAdresseMagasin] = useState("");

  const [rappel, setRappel] = useState(false);
  const [erreurRappel, setErreurRappel] = useState<string | null>(null);

  useEffect(() => {
    rappelActif().then(setRappel);
  }, []);

  const magasin = liste.magasin;

  const basculerRappel = async (actif: boolean) => {
    setErreurRappel(null);
    if (actif) {
      const accorde = await activerRappel();
      if (!accorde) {
        setErreurRappel(
          "Autorise les notifications dans les Réglages de ton iPhone.",
        );
      }
      setRappel(accorde);
    } else {
      await desactiverRappel();
      setRappel(false);
    }
  };

  // A. Enregistrer le magasin à partir d'une adresse tapée
  const enregistrerAdresse = async () => {
    setRecherche(true);
    setErreur(null);
    try {
      const coords = await coordonneesDe(adresseMagasin.trim());
      dispatch({
        type: "definirMagasin",
        magasin: {
          id: Date.now().toString(),
          nom: nomMagasin.trim() || "Mon magasin",
          adresse: adresseMagasin.trim(),
          ...coords,
        },
      });
      setDistance(null);
      setNomMagasin("");
      setAdresseMagasin("");
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Adresse introuvable.");
    } finally {
      setRecherche(false);
    }
  };

  // B. Enregistrer le magasin à la position actuelle, avec son adresse retrouvée
  const enregistrerIci = async () => {
    setRecherche(true);
    setErreur(null);
    try {
      const ici = await obtenirPosition();
      const adresse = await adresseDe(ici);
      dispatch({
        type: "definirMagasin",
        magasin: {
          id: Date.now().toString(),
          nom: nomMagasin.trim() || "Mon magasin",
          adresse,
          ...ici,
        },
      });
      setDistance(0);
      setNomMagasin("");
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Position introuvable.");
    } finally {
      setRecherche(false);
    }
  };

  // C. Mesurer la distance jusqu'au magasin
  const mesurerDistance = async () => {
    if (!magasin) return;
    setRecherche(true);
    setErreur(null);
    try {
      const ici = await obtenirPosition();
      setDistance(distanceEnMetres(ici, magasin));
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Position introuvable.");
    } finally {
      setRecherche(false);
    }
  };

  const choisirLePlusProche = async () => {
    setRecherche(true);
    setErreur(null);
    try {
      const ici = await obtenirPosition();
      const tries = MAGASINS.map((m) => ({
        magasin: m,
        metres: distanceEnMetres(ici, m),
      })).sort((a, b) => a.metres - b.metres);
      dispatch({ type: "definirMagasin", magasin: tries[0].magasin });
      setDistance(tries[0].metres);
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Position introuvable.");
    } finally {
      setRecherche(false);
    }
  };

  const nbCoches = liste.articles.filter((a) => a.coche).length;

  const confirmerVidage = () => {
    Alert.alert(
      "Vider les articles cochés ?",
      `${nbCoches} article${nbCoches > 1 ? "s" : ""} seront retirés de la liste.`,
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Vider",
          style: "destructive",
          onPress: () => dispatch({ type: "viderCoches" }),
        },
      ],
    );
  };

  const styleChamp = [
    styles.champ,
    { color: c.texte, backgroundColor: c.fond, borderColor: c.bordure },
  ];

  return (
    <ScrollView
      style={{ backgroundColor: c.fond }}
      contentContainerStyle={styles.contenu}
      keyboardShouldPersistTaps="handled"
    >
      <View
        style={[
          styles.carte,
          { backgroundColor: c.surface, borderColor: c.bordure },
        ]}
      >
        <Text style={[styles.sousTitre, { color: c.texte }]}>Ma liste</Text>
        <Text style={[styles.texte, { color: c.texteDoux }]}>
          {nbCoches === 0
            ? "Aucun article coché."
            : `${nbCoches} article${nbCoches > 1 ? "s" : ""} dans le chariot.`}
        </Text>
        <BoutonPrincipal
          libelle="Vider les articles cochés"
          onPress={confirmerVidage}
          desactive={nbCoches === 0}
        />
      </View>
      <View
        style={[
          styles.carte,
          { backgroundColor: c.surface, borderColor: c.bordure },
        ]}
      >
        <Text style={[styles.titre, { color: c.texte }]}>Mon magasin</Text>

        {/* Le magasin enregistré */}
        {magasin ? (
          <View style={styles.bloc}>
            <Text style={[styles.nom, { color: c.texte }]}>{magasin.nom}</Text>
            {magasin.adresse && (
              <Text style={[styles.texte, { color: c.texteDoux }]}>
                {magasin.adresse}
              </Text>
            )}
          </View>
        ) : (
          <Text style={[styles.texte, { color: c.texteDoux }]}>
            Aucun magasin enregistré. Tape son adresse, ou va sur place et
            touche « Je suis à mon magasin ».
          </Text>
        )}

        {distance !== null && magasin && (
          <Text style={[styles.distance, { color: c.texte }]}>
            Tu es à {formaterDistance(distance)} de {magasin.nom}
          </Text>
        )}

        {erreur && (
          <Text style={[styles.texte, { color: c.danger }]}>{erreur}</Text>
        )}
        {recherche && <ActivityIndicator color={c.accent} />}

        {magasin && (
          <BoutonPrincipal
            libelle="Où suis-je ?"
            onPress={mesurerDistance}
            desactive={recherche}
          />
        )}
      </View>

      {MAGASINS.map((m) => {
        const choisi = magasin?.id === m.id;
        return (
          <Pressable
            key={m.id}
            onPress={() => dispatch({ type: "definirMagasin", magasin: m })}
            accessibilityRole="radio"
            accessibilityState={{ selected: choisi }}
            style={[
              styles.choix,
              { borderColor: choisi ? c.accent : c.bordure },
            ]}
          >
            <Text style={[styles.nom, { color: c.texte }]}>{m.nom}</Text>
            <Text style={[styles.texte, { color: c.texteDoux }]}>
              {m.adresse}
            </Text>
          </Pressable>
        );
      })}

      <View
        style={[
          styles.carte,
          { backgroundColor: c.surface, borderColor: c.bordure },
        ]}
      >
        <View style={styles.rangee}>
          <View style={styles.infosRappel}>
            <Text style={[styles.sousTitre, { color: c.texte }]}>
              Rappel de courses
            </Text>
            <Text style={[styles.texte, { color: c.texteDoux }]}>
              Tous les samedis à 10 h
            </Text>
          </View>
          <Switch
            value={rappel}
            onValueChange={basculerRappel}
            trackColor={{ true: c.accent, false: c.bordure }}
            accessibilityLabel="Rappel de courses du samedi"
          />
        </View>
        {erreurRappel && (
          <Text style={[styles.texte, { color: c.danger }]}>
            {erreurRappel}
          </Text>
        )}
      </View>
      {/* Enregistrer ou changer de magasin */}
      <View
        style={[
          styles.carte,
          { backgroundColor: c.surface, borderColor: c.bordure },
        ]}
      >
        <Text style={[styles.sousTitre, { color: c.texte }]}>
          {magasin ? "Changer de magasin" : "Enregistrer mon magasin"}
        </Text>

        <TextInput
          placeholder="Nom (ex. Carrefour Troyes)"
          placeholderTextColor={c.texteDoux}
          value={nomMagasin}
          onChangeText={setNomMagasin}
          style={styleChamp}
        />
        <TextInput
          placeholder="Adresse (rue, code postal, ville)"
          placeholderTextColor={c.texteDoux}
          value={adresseMagasin}
          onChangeText={setAdresseMagasin}
          onSubmitEditing={enregistrerAdresse}
          returnKeyType="done"
          style={styleChamp}
        />

        <BoutonPrincipal
          libelle="Enregistrer cette adresse"
          onPress={enregistrerAdresse}
          desactive={recherche || adresseMagasin.trim() === ""}
        />
        <BoutonPrincipal
          libelle="Je suis à mon magasin"
          onPress={enregistrerIci}
          desactive={recherche}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenu: { padding: espacements.m, gap: espacements.m },
  carte: {
    padding: espacements.m,
    gap: espacements.m,
    borderRadius: espacements.s,
    borderWidth: 1,
  },
  titre: { fontSize: tailles.titre, fontWeight: "700" },
  sousTitre: { fontSize: tailles.normal, fontWeight: "700" },
  bloc: { gap: espacements.xs },
  nom: { fontSize: tailles.normal, fontWeight: "600" },
  texte: { fontSize: tailles.normal },
  distance: { fontSize: tailles.normal, fontWeight: "600" },
  champ: {
    minHeight: 44,
    paddingHorizontal: espacements.m,
    borderWidth: 1,
    borderRadius: espacements.s,
    fontSize: tailles.normal,
  },
  choix: {
    padding: espacements.m,
    borderWidth: 2,
    borderRadius: espacements.s,
    gap: espacements.xs,
  },
  rangee: { flexDirection: "row", alignItems: "center", gap: espacements.m },
  infosRappel: { flex: 1, gap: espacements.xs },
});
