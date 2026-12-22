import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import Intensite, { motPourNiveau } from '../components/Intensite';
import { BoutonDiscret, BoutonPlein, Lien } from '../components/Bouton';
import { SEUIL_INTENSE } from '../protocols';
import { croyancePourEmotion } from '../croyances';
import { alpha, colors, spacing, type } from '../theme';

/**
 * Après les 90 secondes.
 *
 * On ne félicite pas, et on ne demande pas comment la personne « se sent ».
 * On relève une force, et on la met à côté de celle du début. Le constat
 * parle tout seul, dans un sens comme dans l'autre.
 *
 * Si l'envie est encore forte, on ne renvoie pas à l'accueil. Une envie
 * forte dure souvent plus de 90 secondes, donc le choix par défaut doit
 * être de repartir pour un tour, pas de fermer l'app.
 */
export default function ApresScreen({
  emotion,
  avant,
  preventif = false,
  onFermer,
  onReprendre,
  onChangerEmotion,
  onDeclarerRechute,
  onDeminer,
}) {
  const [apres, setApres] = useState(null);

  // La croyance que ce protocole vient de démentir, pour la faire revenir
  // juste après. Le moment est idéal : la personne vient de vivre que
  // l'envie passe sans cigarette, donc « la cigarette me détend » tombe
  // avec une preuve sous les yeux. Toutes les causes n'ont pas de croyance.
  const croyanceLiee = emotion ? croyancePourEmotion(emotion.id) : null;

  // Une séance préventive n'a pas d'intensité de départ : demander où en est
  // l'envie n'aurait pas de sens, puisqu'il n'y en avait pas.
  if (preventif) {
    return (
      <Ecran defilable>
        <View style={styles.entete}>
          <Orb color={colors.sauge} size={104} breath={7500} amplitude={0.6} />
        </View>

        <Text style={styles.titre}>C'est fait.</Text>
        <Text style={styles.sous}>
          Tu viens de faire le protocole sans en avoir besoin. C'est le seul
          moment où on peut s'entraîner au calme.
        </Text>

        <BoutonPlein onPress={() => onFermer(null)} teinte={colors.sauge} style={styles.action}>
          Revenir
        </BoutonPlein>
      </Ecran>
    );
  }

  if (apres === null) {
    return (
      <Ecran defilable>
        <View style={styles.entete}>
          <Orb color={colors.sauge} size={104} breath={7500} amplitude={0.6} />
        </View>

        <Text style={styles.titre}>C'est passé.</Text>
        <Text style={styles.sous}>{emotion.apres}</Text>

        <Text style={styles.question}>Et maintenant, elle est forte comment ?</Text>

        <View style={styles.choix}>
          <Intensite onChoisir={setApres} />
        </View>
      </Ecran>
    );
  }

  const ecart = avant - apres;

  return (
    <Ecran defilable>
      <View style={styles.entete}>
        <Orb
          color={ecart > 0 ? colors.sauge : colors.ambre}
          size={104}
          breath={7500}
          amplitude={0.6}
        />
      </View>

      <Text style={styles.constatTitre}>{titrePour(ecart)}</Text>

      <View style={styles.comparaison}>
        <View style={styles.colonneComparaison}>
          <Text style={styles.etiquette}>Avant</Text>
          <Text style={styles.mot}>{motPourNiveau(avant)}</Text>
        </View>
        <View style={styles.fleche}>
          <View style={styles.trait} />
        </View>
        <View style={styles.colonneComparaison}>
          <Text style={styles.etiquette}>Après</Text>
          <Text style={[styles.mot, { color: colors.ivoire }]}>
            {motPourNiveau(apres)}
          </Text>
        </View>
      </View>

      <Text style={styles.constat}>{constatPour(ecart, apres)}</Text>

      {apres >= SEUIL_INTENSE ? (
        <>
          <BoutonPlein
            onPress={() => onReprendre(apres)}
            teinte={colors.ambre}
            style={styles.action}
          >
            Refaire 90 secondes
          </BoutonPlein>

          <BoutonDiscret
            onPress={() => onChangerEmotion(apres)}
            style={styles.actionSecondaire}
          >
            Choisir une autre cause
          </BoutonDiscret>

          <Lien onPress={() => onFermer(apres)} style={styles.retour}>
            Revenir à l'accueil
          </Lien>
        </>
      ) : (
        <>
          {croyanceLiee && onDeminer ? (
            <View
              style={[
                styles.croyanceLiee,
                { borderColor: alpha(croyanceLiee.teinte, 0.4) },
              ]}
            >
              <Text style={styles.croyanceLieeEtiquette}>Au passage</Text>
              <Text style={[styles.croyanceLieeRetiens, { color: croyanceLiee.teinte }]}>
                {croyanceLiee.retiens}
              </Text>
              <Lien
                onPress={() => onDeminer(croyanceLiee.id, apres)}
                teinte={colors.cendre}
                style={styles.croyanceLieeLien}
              >
                Regarder pourquoi
              </Lien>
            </View>
          ) : null}

          <BoutonPlein
            onPress={() => onFermer(apres)}
            teinte={colors.sauge}
            style={styles.action}
          >
            Revenir
          </BoutonPlein>
        </>
      )}

      <Lien onPress={() => onDeclarerRechute(apres)} style={styles.rechute}>
        J'ai fumé quand même
      </Lien>
    </Ecran>
  );
}

function titrePour(ecart) {
  if (ecart >= 2) return 'Elle a beaucoup baissé.';
  if (ecart === 1) return 'Elle a un peu baissé.';
  if (ecart === 0) return "Elle n'a pas bougé.";
  return 'Elle a monté.';
}

function constatPour(ecart, apres) {
  // Quand l'envie est encore forte, le texte sert à préparer le tour
  // suivant, pas à commenter un résultat.
  if (apres >= SEUIL_INTENSE) {
    if (ecart > 0) {
      return "Ça a bougé, mais c'est encore fort. Une grosse envie dure trois à cinq minutes. Tu viens d'en faire un tiers. Le deuxième tour, c'est la suite normale.";
    }
    if (ecart === 0) {
      return "Ça tient, et c'est normal. Une grosse envie dure trois à cinq minutes, et tu viens d'en faire une et demie. Soit il faut un deuxième tour, soit on s'est trompé sur la cause.";
    }
    return "Ça monte. Ça arrive quand ce qu'il y a derrière est plus gros que l'envie. Une grosse envie met trois à cinq minutes à redescendre, donc un deuxième tour a toutes ses chances.";
  }

  if (ecart >= 2) {
    return "Ton corps est redescendu tout seul. C'est ça qu'on voulait savoir : il sait le faire.";
  }
  if (ecart === 1) {
    return "Un cran, c'est peu, et c'est déjà bien. Une envie qui redescend ne remonte pas aussi haut.";
  }
  if (ecart === 0) {
    return "Ça arrive. Ça n'a pas marché cette fois. Ça ne dit rien de la prochaine.";
  }
  return 'Une envie peut monter avant de redescendre, surtout quand ce qui est derrière est plus gros. Tu ne rates rien.';
}

const styles = StyleSheet.create({
  entete: {
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  titre: {
    ...type.question,
    textAlign: 'center',
  },
  sous: {
    ...type.murmure,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  question: {
    ...type.etiquette,
    marginBottom: spacing.sm,
  },
  choix: {
    marginBottom: spacing.lg,
  },
  constatTitre: {
    ...type.question,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  comparaison: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  colonneComparaison: {
    flex: 1,
  },
  etiquette: {
    ...type.etiquette,
    marginBottom: spacing.xs,
  },
  mot: {
    ...type.corps,
    fontSize: 16,
  },
  fleche: {
    width: spacing.lg,
    alignItems: 'center',
  },
  trait: {
    width: 18,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.charbonBord,
  },
  constat: {
    ...type.murmure,
    marginBottom: spacing.xl,
  },
  croyanceLiee: {
    borderWidth: 1,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  croyanceLieeEtiquette: {
    ...type.etiquette,
    marginBottom: spacing.xs,
  },
  croyanceLieeRetiens: {
    ...type.murmure,
    fontSize: 16,
    lineHeight: 24,
  },
  croyanceLieeLien: {
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
  },
  action: {
    marginBottom: spacing.md,
  },
  actionSecondaire: {
    marginBottom: spacing.md,
  },
  retour: {
    marginBottom: spacing.sm,
  },
  rechute: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
});
