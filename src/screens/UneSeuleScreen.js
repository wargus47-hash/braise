import { StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import { BoutonDiscret, BoutonPlein, Lien } from '../components/Bouton';
import { formaterDuree, indicateursCorporels } from '../bodyMetrics';
import { alpha, colors, spacing, type } from '../theme';

/**
 * « Juste une. »
 *
 * Ce qui met fin aux longues séries n'est pas une envie : c'est une pensée,
 * et elle arrive quand tout va bien. Le reste de l'app ne peut rien pour ce
 * moment-là — il n'y a ni pic à traverser ni émotion à décharger, donc rien
 * qui pousse à ouvrir un protocole.
 *
 * Cet écran ne fait qu'une chose : poser côte à côte ce que la personne
 * regarde en ce moment et ce que la phrase propose. Aucun avertissement,
 * aucune dramatisation, et surtout aucun jugement — quelqu'un qui fume
 * quand même doit pouvoir le déclarer d'ici sans se sentir plus mal.
 */
export default function UneSeuleScreen({ profil, onFermer, onCapturer, onDeclarerRechute }) {
  const duree = formaterDuree(profil.dateArret);
  const indicateurs = indicateursCorporels(profil.dateArret);

  return (
    <Ecran defilable>
      <View style={styles.entete}>
        <Orb color={colors.ambre} size={96} breath={7000} amplitude={0.5} />
      </View>

      <Text style={styles.titre}>« Juste une. »</Text>

      <Text style={styles.corps}>
        Cette phrase n'arrive presque jamais dans un mauvais moment. Elle
        arrive quand ça va bien, quand l'envie a disparu du paysage — et
        c'est exactement ce qui la rend crédible.
      </Text>

      <Text style={styles.corps}>
        Les récepteurs, eux, gardent la trace. Une seule suffit à la
        réveiller. C'est pour ça que « juste une » ne reste presque jamais
        une.
      </Text>

      <View style={styles.encadre}>
        <Text style={styles.encadreEtiquette}>Ce qui repartirait de zéro</Text>
        <Text style={styles.encadreDuree}>{duree}</Text>
        <View style={styles.mesures}>
          {indicateurs.map((indicateur) => (
            <Text key={indicateur.id} style={styles.mesure}>
              {indicateur.nom.toLowerCase()} —{' '}
              <Text style={{ color: indicateur.teinte }}>
                {indicateur.valeur >= 0.995
                  ? 'normalisé'
                  : `${Math.round(indicateur.valeur * 100)} %`}
              </Text>
            </Text>
          ))}
        </View>
      </View>

      <Text style={styles.corps}>
        Ce n'est pas une mise en garde. C'est juste ce que tu regardes en ce
        moment, posé à côté de ce que la phrase te propose. La décision reste
        la tienne.
      </Text>

      <BoutonPlein onPress={onFermer} teinte={colors.sauge} style={styles.action}>
        Je referme
      </BoutonPlein>

      <BoutonDiscret onPress={onCapturer} teinte={colors.ambre} style={styles.action}>
        En fait, c'est une envie
      </BoutonDiscret>

      <Lien onPress={onDeclarerRechute} style={styles.rechute}>
        J'ai fumé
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
    marginBottom: spacing.lg,
  },
  corps: {
    ...type.murmure,
    marginBottom: spacing.md,
  },
  encadre: {
    borderWidth: 1,
    borderColor: alpha(colors.or, 0.3),
    borderRadius: 16,
    padding: spacing.md,
    backgroundColor: colors.charbonClair,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  encadreEtiquette: {
    ...type.etiquette,
    color: colors.or,
    marginBottom: spacing.xs,
  },
  encadreDuree: {
    fontFamily: type.question.fontFamily,
    fontSize: 28,
    lineHeight: 38,
    color: colors.ivoire,
    marginBottom: spacing.sm,
  },
  mesures: {
    gap: 2,
  },
  mesure: {
    ...type.corps,
    fontSize: 13,
  },
  action: {
    marginBottom: spacing.sm,
  },
  rechute: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
});
