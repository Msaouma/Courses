export const couleurs = {
  clair: {
    fond: "#F4F5F7",
    surface: "#FFFFFF",
    texte: "#14171F",
    texteDoux: "#4B5563",
    bordure: "#D1D5DB",
    accent: "#1D4ED8",
    danger: "#B42318",
    surAccent: "#FFFFFF",
    accentDoux: "#E0E7FF",
    desactive: "#E5E7EB",
  },
  sombre: {
    fond: "#0F1115",
    surface: "#1A1D23",
    texte: "#F3F4F6",
    texteDoux: "#9CA3AF",
    bordure: "#2D323B",
    accent: "#60A5FA",
    danger: "#F87171",
    surAccent: "#0F1115",
    accentDoux: "#1E2A4A",
    desactive: "#2D323B",
  },
};

export const espacements = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
};

export const tailles = {
  petit: 13,
  normal: 16,
  titre: 24,
};

export const arrondis = { petit: 8, moyen: 14, grand: 20, pilule: 999 };

export type Couleurs = typeof couleurs.clair;
