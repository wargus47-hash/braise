import { StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import Intensite from '../components/Intensite';
import { Lien } from '../components/Bouton';
import { alpha, colors, spacing, type } from '../theme';

/**
 * Le moment de la capture. L'envie est là, elle est chaude : la braise est
 * rouge et respire vite. On ne demande qu'une chose, et le choix fait
 * avancer tout seul. Pas de bouton « suivant » à chercher.
 */
export default function CaptureScreen({ motivation, onChoisir, onAbandonner }) {
  // La raison revient ici, juste avant la décharge, et jamais pendant.
  // Pendant les 90 secondes on gère l'émotion, pas la raison : rappeler à
  // quelqu'un pourquoi il tient au milieu d'un exercice le sort de son corps
  // et le remet dans sa tête, ce qui est exactement l'inverse du but.
  const phrase = motivation?.phrase?.trim();

  return (
    <Ecran defilable>
      <View style={styles.entete}>
        <Orb color={colors.braise} size={110} breath={2800} amplitude={1.1} />
      </View>

      <Text style={styles.titre}>Elle est là.</Text>
      <Text style={styles.sous}>
        Pour l'instant, tu n'as rien d'autre à faire que la regarder.
      </Text>

      {phrase ? (
        <View style={styles.raison}>
          <Text style={styles.raisonEtiquette}>Tu fais ça pour</Text>
          <Text style={styles.raisonTexte}>{phrase}</Text>
        </View>
      ) : null}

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
  raison: {
    borderLeftWidth: 2,
    borderLeftColor: alpha(colors.ambre, 0.5),
    paddingLeft: spacing.sm + 2,
    marginBottom: spacing.lg,
  },
  raisonEtiquette: {
    ...type.etiquette,
    marginBottom: 4,
  },
  raisonTexte: {
    ...type.murmure,
    fontSize: 16,
    lineHeight: 24,
    color: alpha(colors.ivoire, 0.85),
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
