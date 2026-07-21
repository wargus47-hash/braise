import { StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import { BoutonDiscret, BoutonPlein } from '../components/Bouton';
import { colors, spacing, type } from '../theme';

/**
 * Déclarer une cigarette. Le compteur repart de zéro — c'est une remise à
 * zéro réelle, donc on la confirme.
 *
 * Le ton compte particulièrement ici : pas de « dommage », pas de
 * « recommence », pas de point d'exclamation. On acte un fait, on dit ce que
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
        Le compteur va repartir de maintenant, et les mesures du corps avec lui —
        pas pour te punir, mais parce que c'est ce qui vient réellement de se
        passer dans ton sang.
      </Text>
      <Text style={styles.corps}>
        Tout le reste est gardé : les envies que tu as traversées ne
        s'effacent pas.
      </Text>

      <BoutonPlein onPress={onConfirmer} teinte={colors.ambre} style={styles.action}>
        Repartir de maintenant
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
