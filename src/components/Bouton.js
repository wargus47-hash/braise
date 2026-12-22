import { Platform, Pressable, StyleSheet, Text } from 'react-native';
import * as Haptics from 'expo-haptics';
import { alpha, colors, fonts, spacing } from '../theme';

/** Un retour tactile discret. Silencieux sur le web, qui n'a pas de moteur. */
export function vibrer(style = Haptics.ImpactFeedbackStyle.Light) {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(style).catch(() => {});
}

/**
 * Bouton plein : l'action principale d'un écran, jamais plus d'un par écran.
 */
export function BoutonPlein({ children, onPress, teinte = colors.braise, style }) {
  return (
    <Pressable
      onPress={() => {
        vibrer(Haptics.ImpactFeedbackStyle.Medium);
        onPress?.();
      }}
      style={({ pressed }) => [
        styles.plein,
        {
          backgroundColor: teinte,
          opacity: pressed ? 0.9 : 1,
          transform: [{ scale: pressed ? 0.97 : 1 }],
        },
        style,
      ]}
    >
      <Text style={styles.texteplein}>{children}</Text>
    </Pressable>
  );
}

/**
 * Bouton discret : tout ce qui n'est pas l'action principale, comme revenir,
 * passer, déclarer. Un simple filet, jamais de couleur pleine.
 */
export function BoutonDiscret({ children, onPress, teinte = colors.cendre, style }) {
  return (
    <Pressable
      onPress={() => {
        vibrer();
        onPress?.();
      }}
      style={({ pressed }) => [
        styles.discret,
        {
          borderColor: alpha(teinte, pressed ? 0.6 : 0.28),
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
        style,
      ]}
    >
      <Text style={[styles.textediscret, { color: teinte }]}>{children}</Text>
    </Pressable>
  );
}

/** Lien nu, pour les gestes qu'on ne veut surtout pas mettre en avant. */
export function Lien({ children, onPress, teinte = colors.cendre, style }) {
  return (
    <Pressable
      onPress={() => {
        vibrer();
        onPress?.();
      }}
      style={({ pressed }) => [{ opacity: pressed ? 0.55 : 1 }, style]}
      hitSlop={12}
    >
      <Text style={[styles.lien, { color: teinte }]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  plein: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 999,
    alignItems: 'center',
  },
  texteplein: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 15,
    letterSpacing: 0.3,
    color: colors.charbon,
  },
  discret: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.lg,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
  },
  textediscret: {
    fontFamily: fonts.sansMedium,
    fontSize: 14,
    letterSpacing: 0.3,
  },
  lien: {
    fontFamily: fonts.sans,
    fontSize: 13,
    letterSpacing: 0.2,
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
});
