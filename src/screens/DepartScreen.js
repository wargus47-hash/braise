import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import { BoutonPlein, Lien } from '../components/Bouton';
import { alpha, colors, spacing, type } from '../theme';

/**
 * Premier lancement. Une seule question : depuis quand ?
 * Pas de questionnaire, pas de compte, pas d'objectif à déclarer.
 */

const CHOIX = [
  { id: 'maintenant', mot: 'Maintenant', detail: 'Ma liberté commence là', heures: 0 },
  { id: 'ce-matin', mot: 'Ce matin', detail: 'Déjà quelques heures de libre', heures: 8 },
  { id: 'hier', mot: 'Hier', detail: 'Un jour de liberté', heures: 24 },
  { id: 'semaine', mot: 'Il y a une semaine', detail: 'Une semaine de liberté', heures: 24 * 7 },
  { id: 'mois', mot: 'Il y a un mois', detail: 'Un mois de liberté', heures: 24 * 30 },
];

export default function DepartScreen({ onValider }) {
  const [choix, setChoix] = useState(null);

  const valider = () => {
    const option = CHOIX.find((c) => c.id === choix);
    if (!option) return;
    const date = new Date(Date.now() - option.heures * 3600 * 1000);
    onValider(date);
  };

  return (
    <Ecran defilable>
      <View style={styles.entete}>
        <Orb color={colors.braise} size={92} breath={6000} amplitude={0.8} />
      </View>

      <Text style={styles.nom}>Braise</Text>
      <Text style={styles.promesse}>
        Ton envie de fumer n'est pas ton ennemie. C'est une émotion qui veut
        sortir. Ici, on la laisse passer.
      </Text>

      <Text style={styles.question}>Depuis quand es-tu libre ?</Text>
      <Text style={styles.aide}>
        Le moment où tu as arrêté. Même à peu près, ça suffit : ça sert à
        savoir où en est ton corps.
      </Text>

      <View style={styles.liste}>
        {CHOIX.map((option) => {
          const actif = choix === option.id;
          return (
            <Pressable
              key={option.id}
              onPress={() => setChoix(option.id)}
              style={({ pressed }) => [
                styles.option,
                {
                  borderColor: actif ? colors.braise : colors.charbonBord,
                  backgroundColor: actif
                    ? alpha(colors.braise, 0.1)
                    : pressed
                      ? colors.charbonClair
                      : 'transparent',
                },
              ]}
            >
              <Text style={[styles.optionMot, actif && { color: colors.ivoire }]}>
                {option.mot}
              </Text>
              <Text style={styles.optionDetail}>{option.detail}</Text>
            </Pressable>
          );
        })}
      </View>

      <BoutonPlein onPress={valider} style={[styles.action, !choix && styles.actionEteinte]}>
        {choix === 'maintenant' ? 'Je suis libre' : 'Commencer'}
      </BoutonPlein>

      <Lien onPress={() => onValider(new Date())} style={styles.passer}>
        Je ne sais plus. Ma liberté commence maintenant.
      </Lien>
    </Ecran>
  );
}

const styles = StyleSheet.create({
  entete: {
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  nom: {
    fontFamily: type.question.fontFamily,
    fontSize: 34,
    letterSpacing: 1,
    color: colors.ivoire,
    textAlign: 'center',
  },
  promesse: {
    ...type.murmure,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.sm,
  },
  question: {
    ...type.question,
    fontSize: 25,
    lineHeight: 34,
  },
  aide: {
    ...type.corps,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  liste: {
    marginBottom: spacing.lg,
  },
  option: {
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: spacing.xs + 2,
  },
  optionMot: {
    ...type.titre,
    color: colors.cendre,
  },
  optionDetail: {
    ...type.corps,
    fontSize: 13,
    marginTop: 2,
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
