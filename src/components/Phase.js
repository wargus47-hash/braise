import { StyleSheet, Text, View } from 'react-native';
import { alpha, colors, spacing, type } from '../theme';

/**
 * Où en est la personne dans la difficulté du sevrage.
 *
 * Volontairement placé au-dessus des mesures du corps : quand on est au
 * deuxième jour, savoir qu'on est dans le pic compte plus que de savoir que
 * le monoxyde de carbone est éliminé.
 */
export default function Phase({ etiquette, titre, corps, teinte, index, total }) {
  return (
    <View style={[styles.bloc, { borderColor: alpha(teinte, 0.35) }]}>
      <View style={styles.entete}>
        <Text style={[styles.etiquette, { color: teinte }]}>{etiquette}</Text>
        <View style={styles.jalons}>
          {Array.from({ length: total }, (_, i) => (
            <View
              key={i}
              style={[
                styles.jalon,
                i === index && [styles.jalonActif, { backgroundColor: teinte }],
                i < index && { backgroundColor: alpha(teinte, 0.45) },
              ]}
            />
          ))}
        </View>
      </View>

      <Text style={styles.titre}>{titre}</Text>
      <Text style={styles.corps}>{corps}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bloc: {
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.md,
    backgroundColor: colors.charbonClair,
  },
  entete: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  etiquette: {
    ...type.etiquette,
    flexShrink: 1,
    paddingRight: spacing.sm,
  },
  jalons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  jalon: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: alpha(colors.cendre, 0.25),
  },
  jalonActif: {
    width: 14,
    borderRadius: 3,
  },
  titre: {
    fontFamily: type.consigne.fontFamily,
    fontSize: 20,
    lineHeight: 28,
    color: colors.ivoire,
    marginBottom: spacing.xs,
  },
  corps: {
    ...type.corps,
    fontSize: 14,
    lineHeight: 21,
  },
});
