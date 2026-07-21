import { StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import { BoutonDiscret, BoutonPlein } from '../components/Bouton';
import { colors, spacing, type } from '../theme';

/**
 * Déclarer une cigarette. Le compteur repart vraiment de zéro, donc on
 * demande confirmation.
 *
 * Le ton compte particulièrement ici : pas de « dommage », pas de
 * « recommence », pas de point d'exclamation. On note un fait, on dit ce que
 * ça change, et on continue.
 */
export default function RechuteScreen({ onConfirmer, onAnnuler }) {
  return (
    <Ecran defilable>
      <View style={styles.entete}>
        <Orb color={colors.cendre} size={96} breath={8000} amplitude={0.4} />
      </View>

      <Text style={styles.titre}>Tu as fumé.</Text>
      <Text style={styles.corps}>
        Le compteur va repartir de zéro, et les mesures de ton corps aussi.
        Ce n'est pas pour te punir. C'est ce qui vient vraiment de se passer
        dans ton sang.
      </Text>
      <Text style={styles.corps}>
        On garde tout le reste. Les envies que tu as traversées ne
        s'effacent pas.
      </Text>

      <BoutonPlein onPress={onConfirmer} teinte={colors.ambre} style={styles.action}>
        Repartir de zéro
      </BoutonPlein>

      <BoutonDiscret onPress={onAnnuler}>Non, annuler</BoutonDiscret>
    </Ecran>
  );
}

const styles = StyleSheet.create({
  entete: {
    alignItems: 'center',
    marginTop: spacing.xxl,
    marginBottom: spacing.md,
  },
  titre: {
    ...type.question,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  corps: {
    ...type.murmure,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  action: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
});
