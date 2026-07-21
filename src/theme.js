/**
 * Identité visuelle de Braise.
 * Toute couleur, tout espacement, toute taille de texte part d'ici.
 */

export const colors = {
  charbon: '#14110F', // fond, la nuit, le calme de base
  braise: '#FF6B35', // l'envie, l'urgence, le moment chaud
  ambre: '#D98B4A', // la traversée, la décharge en cours
  sauge: '#5B8A8A', // l'apaisement, l'après
  cendre: '#8B8378', // le texte secondaire, le neutre
  or: '#C9A227', // les données du corps, la preuve tangible

  // Dérivés : jamais de nouvelle teinte, seulement des variations des six.
  charbonClair: '#1E1A17', // surfaces posées sur le fond
  charbonBord: '#2A2521', // filets et séparateurs
  ivoire: '#F2EDE7', // le texte principal
};

/** Teinte transparente à partir d'un hexadécimal de la palette. */
export function alpha(hex, opacity) {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

/**
 * Fraunces pour l'émotion et l'instant présent, Inter pour les données
 * et l'interface froide.
 */
export const fonts = {
  serif: 'Fraunces_400Regular',
  serifLight: 'Fraunces_300Light',
  sans: 'Inter_400Regular',
  sansMedium: 'Inter_500Medium',
  sansSemiBold: 'Inter_600SemiBold',
};

export const spacing = {
  xs: 6,
  sm: 12,
  md: 20,
  lg: 32,
  xl: 48,
  xxl: 72,
};

export const type = {
  // Émotionnel, en Fraunces
  question: {
    fontFamily: fonts.serifLight,
    fontSize: 30,
    lineHeight: 40,
    color: colors.ivoire,
  },
  consigne: {
    fontFamily: fonts.serifLight,
    fontSize: 25,
    lineHeight: 36,
    color: colors.ivoire,
  },
  murmure: {
    fontFamily: fonts.serif,
    fontSize: 17,
    lineHeight: 27,
    color: colors.cendre,
  },

  // Interface et données, en Inter
  titre: {
    fontFamily: fonts.sansMedium,
    fontSize: 15,
    letterSpacing: 0.4,
    color: colors.ivoire,
  },
  etiquette: {
    fontFamily: fonts.sansMedium,
    fontSize: 11,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colors.cendre,
  },
  corps: {
    fontFamily: fonts.sans,
    fontSize: 15,
    lineHeight: 23,
    color: colors.cendre,
  },
  chiffre: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 15,
    color: colors.or,
    fontVariant: ['tabular-nums'],
  },
};

/** Largeur max du contenu. L'app reste une colonne, même sur un écran large. */
export const MAX_WIDTH = 460;
