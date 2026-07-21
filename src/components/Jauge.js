import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { alpha, colors, spacing, type } from '../theme';

/**
 * Une mesure du corps : un nom, un pourcentage, un trait qui se remplit.
 * Volontairement sobre : c'est la braise qui porte l'émotion, pas les chiffres.
 */
export default function Jauge({ nom, valeur, unite, note, echeance, teinte = colors.or }) {
  const remplissage = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(remplissage, {
      toValue: valeur,
      duration: 900,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [valeur, remplissage]);

  const largeur = remplissage.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.bloc}>
      <View style={styles.ligne}>
        <Text style={styles.nom}>{nom}</Text>
        <Text style={[type.chiffre, { color: teinte }]}>
          {formaterPourcentage(valeur)}
        </Text>
      </View>

      <View style={styles.rail}>
        <Animated.View
          style={[styles.jus, { width: largeur, backgroundColor: teinte }]}
        />
      </View>

      <Text style={styles.unite}>{unite}</Text>
      <Text style={styles.note}>{note}</Text>
      {echeance ? <Text style={styles.echeance}>{echeance}</Text> : null}
    </View>
  );
}

/**
 * On n'écrit jamais 100 % : le corps ne finit pas, et arrondir vers le haut
 * mentirait. Au-delà de 99,5 %, on dit simplement que c'est bon.
 */
function formaterPourcentage(valeur) {
  if (valeur >= 0.995) return "c'est bon";
  if (valeur < 0.01 && valeur > 0) return 'moins de 1 %';
  return `${Math.round(valeur * 100)} %`;
}

const styles = StyleSheet.create({
  bloc: {
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.charbonBord,
  },
  ligne: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: spacing.sm,
  },
  nom: {
    ...type.titre,
    flexShrink: 1,
    paddingRight: spacing.sm,
  },
  rail: {
    height: 3,
    borderRadius: 2,
    backgroundColor: alpha(colors.cendre, 0.16),
    overflow: 'hidden',
  },
  jus: {
    height: '100%',
    borderRadius: 2,
  },
  unite: {
    ...type.etiquette,
    marginTop: spacing.xs + 2,
  },
  note: {
    ...type.corps,
    fontSize: 14,
    lineHeight: 21,
    marginTop: spacing.xs,
  },
  echeance: {
    ...type.corps,
    fontSize: 12,
    lineHeight: 18,
    color: alpha(colors.cendre, 0.65),
    marginTop: 2,
  },
});
