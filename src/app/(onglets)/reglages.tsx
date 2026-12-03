import BoutonPrincipal from "@/components/BoutonPrincipal";
import LigneReglage from "@/components/LigneReglage";
import Section from "@/components/Section";
import { useListe } from "@/context/ListeContext";
import { MAGASINS } from "@/donnees/magasins";
import { useCouleurs } from "@/hooks/useCouleurs";
import { distanceEnMetres, formaterDistance } from "@/outils/distance";
import { activerRappel, desactiverRappel, rappelActif } from "@/outils/rappels";
import { arrondis, espacements, tailles } from "@/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

// Les trois fonctions « outils » ne changent pas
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
  const [ajoutOuvert, setAjoutOuvert] = useState(false);
  const [rappel, setRappel] = useState(false);
  const [erreurRappel, setErreurRappel] = useState<string | null>(null);

  useEffect(() => {
    rappelActif().then(setRappel);
  }, []);

  const magasin = liste.magasin;

  // Les magasins à afficher : ceux de départ, plus le magasin enregistré s'il n'en fait pas partie
  const magasinsAffiches =
    magasin && !MAGASINS.some((m) => m.id === magasin.id)
      ? [...MAGASINS, magasin]
      : MAGASINS;

  const basculerRappel = async (actif: boolean) => {
    setErreurRappel(null);
    if (actif) {
      const accorde = await activerRappel();
      if (!accorde)
        setErreurRappel(
          "Autorise les notifications dans les Réglages de ton iPhone.",
        );
      setRappel(accorde);
    } else {
      await desactiverRappel();
      setRappel(false);
    }
  };

  // Le schéma commun : chargement, travail, erreur, fin
  const avecRecherche = async (
    travail: () => Promise<void>,
    messageParDefaut: string,
  ) => {
    setRecherche(true);
    setErreur(null);
    try {
      await travail();
    } catch (err) {
      setErreur(err instanceof Error ? err.message : messageParDefaut);
    } finally {
      setRecherche(false);
    }
  };

  const fermerAjout = () => {
    setAjoutOuvert(false);
    setNomMagasin("");
    setAdresseMagasin("");
  };

  const enregistrerAdresse = () =>
    avecRecherche(async () => {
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
      fermerAjout();
    }, "Adresse introuvable.");

  const enregistrerIci = () =>
    avecRecherche(async () => {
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
      fermerAjout();
    }, "Position introuvable.");

  const mesurerDistance = () =>
    avecRecherche(async () => {
      if (!magasin) return;
      const ici = await obtenirPosition();
      setDistance(distanceEnMetres(ici, magasin));
    }, "Position introuvable.");

  const choisirLePlusProche = () =>
    avecRecherche(async () => {
      const ici = await obtenirPosition();
      const tries = MAGASINS.map((m) => ({
        magasin: m,
        metres: distanceEnMetres(ici, m),
      })).sort((a, b) => a.metres - b.metres);
      dispatch({ type: "definirMagasin", magasin: tries[0].magasin });
      setDistance(tries[0].metres);
    }, "Position introuvable.");

  const choisir = (m: (typeof magasinsAffiches)[number]) => {
    dispatch({ type: "definirMagasin", magasin: m });
    setDistance(null);
  };

  return (
    <>
      <ScrollView
        style={{ backgroundColor: c.fond }}
        contentContainerStyle={styles.contenu}
        keyboardShouldPersistTaps="handled"
      >
        {/* MON MAGASIN */}
        <Section titre="Mon magasin">
          {magasinsAffiches.map((m) => {
            const choisi = magasin?.id === m.id;
            const sousTitre =
              choisi && distance !== null
                ? `À ${formaterDistance(distance)} · ${m.adresse ?? ""}`
                : m.adresse;
            return (
              <LigneReglage
                key={m.id}
                icone="store-outline"
                titre={m.nom}
                sousTitre={sousTitre}
                onPress={() => choisir(m)}
                droite={
                  choisi && (
                    <MaterialCommunityIcons
                      name="check"
                      size={22}
                      color={c.accent}
                    />
                  )
                }
              />
            );
          })}
          <LigneReglage
            icone="map-marker-radius-outline"
            titre="Le plus proche"
            sousTitre="Choisir selon ma position"
            onPress={choisirLePlusProche}
          />
          {magasin && (
            <LigneReglage
              icone="crosshairs-gps"
              titre="Où suis-je ?"
              sousTitre={`Distance jusqu'à ${magasin.nom}`}
              onPress={mesurerDistance}
            />
          )}
          <LigneReglage
            icone="plus"
            titre="Ajouter un magasin"
            onPress={() => setAjoutOuvert(true)}
            derniere
          />
        </Section>

        {(recherche || erreur) && (
          <View style={styles.etat}>
            {recherche && <ActivityIndicator color={c.accent} />}
            {erreur && (
              <Text style={[styles.erreur, { color: c.danger }]}>{erreur}</Text>
            )}
          </View>
        )}

        {/* RAPPEL */}
        <Section titre="Rappel">
          <LigneReglage
            icone="bell-outline"
            titre="Rappel de courses"
            sousTitre="Tous les samedis à 10 h"
            droite={
              <Switch
                value={rappel}
                onValueChange={basculerRappel}
                trackColor={{ true: c.accent, false: c.bordure }}
                accessibilityLabel="Rappel de courses du samedi"
              />
            }
            derniere
          />
        </Section>
        {erreurRappel && (
          <Text style={[styles.erreur, { color: c.danger }]}>
            {erreurRappel}
          </Text>
        )}
      </ScrollView>

      {/* La fenêtre d'ajout d'un magasin */}
      <Modal
        visible={ajoutOuvert}
        transparent
        animationType="fade"
        onRequestClose={fermerAjout}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.voile}
        >
          <View style={[styles.fenetre, { backgroundColor: c.surface }]}>
            <Text style={[styles.titreFenetre, { color: c.texte }]}>
              Ajouter un magasin
            </Text>

            <TextInput
              placeholder="Nom (ex. Carrefour Troyes)"
              placeholderTextColor={c.texteDoux}
              value={nomMagasin}
              onChangeText={setNomMagasin}
              style={[
                styles.champ,
                { color: c.texte, backgroundColor: c.fond },
              ]}
            />
            <TextInput
              placeholder="Adresse (rue, code postal, ville)"
              placeholderTextColor={c.texteDoux}
              value={adresseMagasin}
              onChangeText={setAdresseMagasin}
              onSubmitEditing={enregistrerAdresse}
              returnKeyType="done"
              style={[
                styles.champ,
                { color: c.texte, backgroundColor: c.fond },
              ]}
            />

            {recherche && <ActivityIndicator color={c.accent} />}
            {erreur && (
              <Text style={[styles.erreur, { color: c.danger }]}>{erreur}</Text>
            )}

            <BoutonPrincipal
              libelle="Enregistrer cette adresse"
              icone="map-search-outline"
              onPress={enregistrerAdresse}
              desactive={recherche || adresseMagasin.trim() === ""}
              pleineLargeur
            />
            <BoutonPrincipal
              libelle="Je suis à ce magasin"
              icone="map-marker-outline"
              variante="secondaire"
              onPress={enregistrerIci}
              desactive={recherche}
              pleineLargeur
            />
            <BoutonPrincipal
              libelle="Annuler"
              variante="discret"
              onPress={fermerAjout}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  contenu: { padding: espacements.m, gap: espacements.l },
  etat: { alignItems: "center", gap: espacements.s },
  erreur: { fontSize: tailles.petit, paddingHorizontal: espacements.m },
  voile: {
    flex: 1,
    justifyContent: "center",
    padding: espacements.l,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  fenetre: {
    borderRadius: arrondis.grand,
    padding: espacements.l,
    gap: espacements.m,
  },
  titreFenetre: { fontSize: tailles.titre, fontWeight: "800" },
  champ: {
    minHeight: 48,
    paddingHorizontal: espacements.m,
    borderRadius: arrondis.moyen,
    fontSize: tailles.normal,
  },
});
