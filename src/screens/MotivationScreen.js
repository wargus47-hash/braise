import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import { BoutonPlein, Lien } from '../components/Bouton';
import { QUESTIONS, composerMotivation } from '../motivation';
import { alpha, colors, spacing, type } from '../theme';

/**
 * L'entretien de motivation.
 *
 * Une question par écran, avec la réponse précédente rappelée au-dessus pour
 * qu'on voie qu'on descend d'un cran. On peut partir à chaque étape :
 * quelqu'un qui installe l'app en pleine envie ne doit pas être retenu ici.
 *
 * La dernière question est préremplie avec la réponse précédente, pour
 * tailler dedans plutôt que d'affronter une page blanche.
 */
export default function MotivationScreen({ motivation, onTerminer, onPasser, revision = false }) {
  const [index, setIndex] = useState(0);
  const [reponses, setReponses] = useState({});

  const question = QUESTIONS[index];
  const precedente = index > 0 ? QUESTIONS[index - 1] : null;
  const dernier = index === QUESTIONS.length - 1;

  const valeur =
    reponses[question.id] ??
    (question.prerempliDepuis ? (reponses[question.prerempliDepuis] ?? '') : '');

  const ecrire = (texte) => setReponses((avant) => ({ ...avant, [question.id]: texte }));

  const avancer = () => {
    if (!valeur.trim()) return;
    if (!dernier) {
      // On fige la valeur préremplie éventuelle avant de passer à la suite.
      setReponses((avant) => ({ ...avant, [question.id]: valeur }));
      setIndex(index + 1);
      return;
    }
    onTerminer(composerMotivation({ ...reponses, [question.id]: valeur }, motivation));
  };

  return (
    <KeyboardAvoidingView
      style={styles.plein}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Ecran defilable>
        <View style={styles.entete}>
          <Orb color={colors.ambre} size={72} breath={7000} amplitude={0.5} />
        </View>

        {index === 0 ? (
          <Text style={styles.intro}>
            {revision
              ? "Ce qui te poussait au début n'est pas forcément ce qui te porte aujourd'hui. On refait le tour, ça prend deux minutes."
              : "Avant de commencer, deux minutes pour poser pourquoi. C'est ce qui tient quand la volonté ne suffit plus."}
          </Text>
        ) : null}

        <View style={styles.etapes}>
          {QUESTIONS.map((q, i) => (
            <View
              key={q.id}
              style={[
                styles.jalon,
                i === index && styles.jalonActif,
                i < index && styles.jalonPasse,
              ]}
            />
          ))}
        </View>

        {precedente && reponses[precedente.id] ? (
          <View style={styles.rappel}>
            <Text style={styles.rappelEtiquette}>Tu as écrit</Text>
            <Text style={styles.rappelTexte}>{reponses[precedente.id]}</Text>
          </View>
        ) : null}

        <Text style={styles.question}>{question.titre}</Text>
        <Text style={styles.aide}>{question.aide}</Text>

        <TextInput
          key={question.id}
          style={styles.champ}
          value={valeur}
          onChangeText={ecrire}
          placeholder={question.exemple}
          placeholderTextColor={alpha(colors.cendre, 0.45)}
          multiline
          textAlignVertical="top"
          autoCorrect
          selectionColor={colors.braise}
        />

        <BoutonPlein
          onPress={avancer}
          teinte={colors.ambre}
          style={[styles.action, !valeur.trim() && styles.actionEteinte]}
        >
          {dernier ? 'Garder cette phrase' : 'Continuer'}
        </BoutonPlein>

        <Lien onPress={onPasser} style={styles.passer}>
          {revision ? 'Laisser comme avant' : 'Plus tard, je veux juste commencer'}
        </Lien>
      </Ecran>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  plein: {
    flex: 1,
  },
  entete: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  intro: {
    ...type.murmure,
    textAlign: 'center',
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.sm,
  },
  etapes: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginBottom: spacing.lg,
  },
  jalon: {
    width: 22,
    height: 3,
    borderRadius: 2,
    backgroundColor: alpha(colors.cendre, 0.22),
  },
  jalonActif: {
    backgroundColor: colors.ambre,
  },
  jalonPasse: {
    backgroundColor: alpha(colors.ambre, 0.5),
  },
  rappel: {
    borderLeftWidth: 2,
    borderLeftColor: alpha(colors.ambre, 0.45),
    paddingLeft: spacing.sm + 2,
    marginBottom: spacing.lg,
  },
  rappelEtiquette: {
    ...type.etiquette,
    marginBottom: 4,
  },
  rappelTexte: {
    ...type.murmure,
    fontSize: 15,
    lineHeight: 22,
    color: alpha(colors.ivoire, 0.8),
  },
  question: {
    ...type.question,
    fontSize: 26,
    lineHeight: 35,
  },
  aide: {
    ...type.corps,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  champ: {
    minHeight: 128,
    borderWidth: 1,
    borderColor: colors.charbonBord,
    borderRadius: 14,
    backgroundColor: colors.charbonClair,
    padding: spacing.md,
    fontFamily: type.murmure.fontFamily,
    fontSize: 17,
    lineHeight: 26,
    color: colors.ivoire,
    marginBottom: spacing.lg,
  },
  action: {
    marginBottom: spacing.md,
  },
  actionEteinte: {
    opacity: 0.35,
  },
  passer: {
    marginBottom: spacing.lg,
  },
});
