import { Pressable, StyleSheet, Text, View } from 'react-native';
import { alpha, colors, spacing, type } from '../theme';
import { vibrer } from './Bouton';

/**
 * Cinq niveaux, pas dix. Au moment où l'envie est là, choisir doit prendre
 * une seconde. Ça ne doit pas devenir une note qu'on se donne.
 */
export const NIVEAUX = [
  { niveau: 1, mot: 'Petite envie', teinte: colors.sauge },
  { niveau: 2, mot: 'Ça me gêne un peu', teinte: colors.sauge },
  { niveau: 3, mot: "C'est dur", teinte: colors.ambre },
  { niveau: 4, mot: "C'est très dur", teinte: colors.ambre },
  { niveau: 5, mot: 'Je ne pense plus qu\'à ça', teinte: colors.braise },
];

export function motPourNiveau(niveau) {
  return NIVEAUX.find((n) => n.niveau === niveau)?.mot ?? '?';
}

export default function Intensite({ valeur, onChoisir }) {
  return (
    <View>
      {NIVEAUX.map(({ niveau, mot, teinte }) => {
        const choisi = valeur === niveau;
        return (
          <Pressable
            key={niveau}
            onPress={() => {
              vibrer();
              onChoisir?.(niveau);
            }}
            style={({ pressed }) => [
              styles.rangee,
              {
                borderColor: choisi ? teinte : colors.charbonBord,
                backgroundColor: choisi
                  ? alpha(teinte, 0.12)
                  : pressed
                    ? colors.charbonClair
                    : 'transparent',
              },
            ]}
          >
            <View style={styles.barres}>
              {NIVEAUX.map(({ niveau: n }) => (
                <View
                  key={n}
                  style={[
                    styles.barre,
                    {
                      backgroundColor:
                        n <= niveau ? teinte : alpha(colors.cendre, 0.18),
                      opacity: n <= niveau ? 1 : 0.7,
                    },
                  ]}
                />
              ))}
            </View>
            <Text style={[styles.mot, choisi && { color: colors.ivoire }]}>{mot}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  rangee: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: spacing.xs + 2,
  },
  barres: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
    width: 34,
    marginRight: spacing.md,
  },
  barre: {
    width: 4,
    height: 14,
    borderRadius: 2,
  },
  mot: {
    ...type.corps,
    color: colors.cendre,
    flexShrink: 1,
  },
});
