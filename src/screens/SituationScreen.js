import { StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import { BoutonPlein, Lien } from '../components/Bouton';
import { alpha, colors, spacing, type } from '../theme';

/**
 * Se préparer à être avec des fumeurs.
 *
 * POURQUOI. La recherche est nette : être entouré de fumeurs est la première
 * cause de rechute, devant le stress. Pas par faiblesse, parce que c'est le
 * moment le plus piégeux. Les protocoles agissent dans l'instant de l'envie ;
 * celui-ci agit AVANT, en préparant la situation. C'est de l'intention de
 * mise en œuvre : décider à froid ce qu'on fera à chaud.
 *
 * Il réutilise la sagesse du protocole « Les autres », mais comme une
 * répétition tranquille, pas comme une décharge.
 */
export default function SituationScreen({ onPret }) {
  return (
    <Ecran defilable>
      <View style={styles.entete}>
        <Orb color={colors.ambre} size={84} breath={6000} amplitude={0.7} />
      </View>

      <Text style={styles.titre}>Tu vas être avec des fumeurs.</Text>
      <Text style={styles.intro}>
        C'est le moment le plus piégeux, et c'est la première cause de rechute.
        Pas parce que tu es faible, parce que tout est là pour te faire allumer.
        Deux minutes pour t'y préparer à froid.
      </Text>

      <View style={styles.etapes}>
        <View style={[styles.etape, { borderLeftColor: alpha(colors.sauge, 0.6) }]}>
          <Text style={styles.etapeNumero}>Ta phrase</Text>
          <Text style={styles.etapeTitre}>« Je ne fume pas. »</Text>
          <Text style={styles.etapeTexte}>
            Pas « j'essaie d'arrêter ». La première ferme la question, la seconde
            l'ouvre. Dis-la une fois, calmement, et passe à autre chose.
          </Text>
        </View>

        <View style={[styles.etape, { borderLeftColor: alpha(colors.ambre, 0.6) }]}>
          <Text style={styles.etapeNumero}>Tes mains</Text>
          <Text style={styles.etapeTitre}>Occupe-les.</Text>
          <Text style={styles.etapeTexte}>
            Un verre, tes clés, tes doigts croisés. Le geste comptait autant que
            la fumée : donne-lui autre chose à faire.
          </Text>
        </View>

        <View style={[styles.etape, { borderLeftColor: alpha(colors.braise, 0.6) }]}>
          <Text style={styles.etapeNumero}>L'alcool</Text>
          <Text style={styles.etapeTitre}>Vas-y doucement.</Text>
          <Text style={styles.etapeTexte}>
            C'est lui qui fait craquer le plus vite. Un verre dans la main, oui ;
            le troisième qui décide à ta place, c'est là que ça se joue.
          </Text>
        </View>

        <View style={[styles.etape, { borderLeftColor: alpha(colors.sauge, 0.6) }]}>
          <Text style={styles.etapeNumero}>Reste</Text>
          <Text style={styles.etapeTitre}>Ne quitte pas le groupe.</Text>
          <Text style={styles.etapeTexte}>
            Tu n'as pas à t'écarter pour tenir. Ce que tu venais chercher, c'est
            la pause et les gens. Tout ça reste à toi. C'est juste la cigarette
            qui n'y est plus.
          </Text>
        </View>
      </View>

      <Text style={styles.cloture}>
        Et si une envie monte quand même, tu sais quoi faire : tu l'ouvres, tu la
        laisses passer.
      </Text>

      <BoutonPlein onPress={onPret} teinte={colors.sauge} style={styles.action}>
        Je suis prêt
      </BoutonPlein>

      <Lien onPress={onPret} style={styles.retour}>
        Revenir
      </Lien>
    </Ecran>
  );
}

const styles = StyleSheet.create({
  entete: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  titre: {
    ...type.question,
    marginTop: spacing.sm,
  },
  intro: {
    ...type.murmure,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  etapes: {
    gap: spacing.md,
  },
  etape: {
    borderLeftWidth: 2,
    paddingLeft: spacing.md,
  },
  etapeNumero: {
    ...type.etiquette,
    marginBottom: spacing.xs,
  },
  etapeTitre: {
    ...type.consigne,
    fontSize: 21,
    lineHeight: 28,
    marginBottom: spacing.xs,
  },
  etapeTexte: {
    ...type.corps,
    lineHeight: 22,
  },
  cloture: {
    ...type.murmure,
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  action: {
    marginBottom: spacing.sm,
  },
  retour: {
    marginBottom: spacing.lg,
  },
});
