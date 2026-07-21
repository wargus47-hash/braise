import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import { Lien, vibrer } from '../components/Bouton';
import { EMOTIONS } from '../protocols';
import { alpha, colors, spacing, type } from '../theme';

/**
 * Le choix de l'émotion déclenchante.
 *
 * On ne demande pas de bien choisir — il n'y a pas de bonne réponse, et
 * hésiter au milieu d'une envie serait le pire moment pour ça. Six cartes,
 * une phrase chacune, et l'app passe à la suite au premier appui.
 */
export default function EmotionScreen({ onChoisir, onRetour }) {
  return (
    <Ecran defilable>
      <Text style={styles.titre}>Qu'est-ce qu'il y a en dessous ?</Text>
      <Text style={styles.sous}>
        Ne cherche pas la bonne réponse. La première qui vient est la bonne.
      </Text>

      <View style={styles.grille}>
        {EMOTIONS.map((emotion, index) => {
          // Une carte orpheline en fin de grille prend toute la largeur.
          // Ça tombe bien : la dernière est « Épuisement », qui n'est pas une
          // émotion mais un état, et mérite d'être posée à part.
          const orpheline =
            index === EMOTIONS.length - 1 && EMOTIONS.length % 2 === 1;

          return (
          <Pressable
            key={emotion.id}
            onPress={() => {
              vibrer();
              onChoisir(emotion);
            }}
            style={({ pressed }) => [
              styles.carte,
              orpheline && styles.cartePleine,
              {
                borderColor: pressed ? emotion.teinte : colors.charbonBord,
                backgroundColor: pressed
                  ? alpha(emotion.teinte, 0.1)
                  : colors.charbonClair,
              },
            ]}
          >
            <View style={[styles.point, { backgroundColor: emotion.teinte }]} />
            <Text style={styles.nom}>{emotion.nom}</Text>
            <Text style={styles.accroche}>{emotion.accroche}</Text>
          </Pressable>
          );
        })}
      </View>

      <Lien onPress={onRetour} style={styles.retour}>
        Revenir
      </Lien>
    </Ecran>
  );
}

const styles = StyleSheet.create({
  titre: {
    ...type.question,
    marginTop: spacing.xl,
  },
  sous: {
    ...type.corps,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  grille: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  carte: {
    width: '48.5%',
    minHeight: 122,
    borderRadius: 16,
    borderWidth: 1,
    padding: spacing.sm + 2,
    marginBottom: spacing.sm,
    justifyContent: 'flex-end',
  },
  cartePleine: {
    width: '100%',
    minHeight: 96,
  },
  point: {
    width: 8,
    height: 8,
    borderRadius: 4,
    position: 'absolute',
    top: spacing.sm + 4,
    left: spacing.sm + 4,
  },
  nom: {
    fontFamily: type.consigne.fontFamily,
    fontSize: 19,
    color: colors.ivoire,
  },
  accroche: {
    ...type.corps,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 3,
  },
  retour: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
});
