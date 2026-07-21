import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import Intensite, { motPourNiveau } from '../components/Intensite';
import { BoutonDiscret, BoutonPlein, Lien } from '../components/Bouton';
import { SEUIL_INTENSE } from '../protocols';
import { colors, spacing, type } from '../theme';

/**
 * Après les 90 secondes.
 *
 * On ne félicite pas, on ne demande pas comment la personne « se sent » —
 * on relève une intensité, et on la met à côté de celle du début. Le
 * constat parle tout seul, dans un sens comme dans l'autre.
 *
 * Si l'envie tient encore haut, on ne renvoie pas au tableau de bord :
 * une envie forte dure souvent plus de 90 secondes, et l'action par défaut
 * doit être de repartir pour un tour, pas de refermer l'app.
 */
export default function ApresScreen({
  emotion,
  avant,
  onFermer,
  onReprendre,
  onChangerEmotion,
  onDeclarerRechute,
}) {
  const [apres, setApres] = useState(null);

  if (apres === null) {
    return (
      <Ecran defilable>
        <View style={styles.entete}>
          <Orb color={colors.sauge} size={104} breath={7500} amplitude={0.6} />
        </View>

        <Text style={styles.titre}>C'est passé.</Text>
        <Text style={styles.sous}>{emotion.apres}</Text>

        <Text style={styles.question}>Et maintenant, elle est où ?</Text>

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
            Reprendre 90 secondes
          </BoutonPlein>

          <BoutonDiscret
            onPress={() => onChangerEmotion(apres)}
            style={styles.actionSecondaire}
          >
            Changer d'émotion
          </BoutonDiscret>

          <Lien onPress={() => onFermer(apres)} style={styles.retour}>
            Revenir au tableau de bord
          </Lien>
        </>
      ) : (
        <BoutonPlein
          onPress={() => onFermer(apres)}
          teinte={colors.sauge}
          style={styles.action}
        >
          Revenir
        </BoutonPlein>
      )}

      <Lien onPress={() => onDeclarerRechute(apres)} style={styles.rechute}>
        J'ai fumé quand même
      </Lien>
    </Ecran>
  );
}

function titrePour(ecart) {
  if (ecart >= 2) return 'Elle est nettement retombée.';
  if (ecart === 1) return "Elle a baissé d'un cran.";
  if (ecart === 0) return "Elle est au même endroit.";
  return "Elle est montée.";
}

function constatPour(ecart, apres) {
  // Quand ça tient encore haut, le constat sert à préparer la reprise, pas
  // à commenter un résultat.
  if (apres >= SEUIL_INTENSE) {
    if (ecart > 0) {
      return "Ça a bougé, mais c'est encore haut. Un pic d'envie dure trois à cinq minutes : quatre-vingt-dix secondes, c'est un tiers du chemin. Le second tour n'est pas un rattrapage, c'est la suite.";
    }
    if (ecart === 0) {
      return "Ça tient — et c'est attendu. Un pic dure trois à cinq minutes, on en est à quatre-vingt-dix secondes. Soit il faut un deuxième tour, soit on n'a pas visé la bonne émotion.";
    }
    return "Ça monte. C'est ce qui arrive quand ce qui est dessous est plus gros que l'envie. Un pic met trois à cinq minutes à redescendre : c'est précisément là qu'un second tour change quelque chose.";
  }

  if (ecart >= 2) {
    return "Le corps a décroché sans cigarette. C'est exactement ce qu'on cherchait à savoir : il en est capable.";
  }
  if (ecart === 1) {
    return "Un cran, c'est peu et c'est suffisant. Une envie qui redescend ne remonte pas au même niveau.";
  }
  if (ecart === 0) {
    return "Ça arrive. Le protocole n'a pas mordu cette fois — ça ne dit rien de la prochaine.";
  }
  return "Ça peut monter avant de redescendre, surtout quand ce qui est dessous est plus gros que l'envie. Rien n'est raté ici.";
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
