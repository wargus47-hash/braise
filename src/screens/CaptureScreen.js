import { StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import Intensite from '../components/Intensite';
import { Lien } from '../components/Bouton';
import { colors, spacing, type } from '../theme';

/**
 * Le moment de la capture. L'envie est là, elle est chaude : la braise est
 * rouge et respire vite. On ne demande qu'une chose, et le choix fait
 * avancer tout seul. Pas de bouton « suivant » à chercher.
 */
export default function CaptureScreen({ onChoisir, onAbandonner }) {
  return (
    <Ecran defilable>
      <View style={styles.entete}>
        <Orb color={colors.braise} size={110} breath={2800} amplitude={1.1} />
      </View>

      <Text style={styles.titre}>Elle est là.</Text>
      <Text style={styles.sous}>
        Pour l'instant, tu n'as rien d'autre à faire que la regarder.
      </Text>

      <Text style={styles.question}>Elle est forte comment ?</Text>

      <View style={styles.choix}>
        <Intensite onChoisir={onChoisir} />
      </View>

      <Lien onPress={onAbandonner} style={styles.retour}>
        Finalement, ça va
      </Lien>
    </Ecran>
  );
}

const styles = StyleSheet.create({
  entete: {
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  titre: {
    ...type.question,
    textAlign: 'center',
  },
  sous: {
    ...type.murmure,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
  },
  question: {
    ...type.etiquette,
    marginBottom: spacing.sm,
  },
  choix: {
    marginBottom: spacing.lg,
  },
  retour: {
    marginBottom: spacing.lg,
  },
});
