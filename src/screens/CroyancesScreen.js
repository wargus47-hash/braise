import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import { Lien, vibrer } from '../components/Bouton';
import { CROYANCES, nombreLues } from '../croyances';
import { alpha, colors, spacing, type } from '../theme';

/**
 * Le grand monstre : ce que la cigarette te fait croire.
 *
 * L'écran s'ouvre sur le modèle des deux monstres, pour que la personne ait
 * la carte mentale, puis il démine les croyances une par une. Chaque carte
 * est fermée au départ : on ne reçoit la vérité qu'après avoir choisi de
 * regarder la croyance en face.
 */
export default function CroyancesScreen({ croyances, aOuvrir, onLue, onFermer }) {
  const [ouverte, setOuverte] = useState(aOuvrir ?? null);
  const lues = nombreLues(croyances);

  // Une croyance ouverte depuis l'accueil (la vérité du jour) compte comme lue.
  useEffect(() => {
    if (aOuvrir) onLue?.(aOuvrir);
    // On ne la relit qu'une fois, à l'arrivée sur l'écran.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aOuvrir]);

  const basculer = (id) => {
    vibrer();
    if (ouverte === id) {
      setOuverte(null);
      return;
    }
    setOuverte(id);
    onLue?.(id);
  };

  return (
    <Ecran defilable>
      <Text style={styles.titre}>Ce que la cigarette te fait croire</Text>

      <Text style={styles.intro}>
        Deux choses te retiennent. Le petit monstre, c'est le manque dans ton
        corps : il est faible, et il meurt en quelques semaines. Le grand
        monstre, c'est tout ce que la cigarette t'a fait croire. C'est lui le
        plus coriace, et c'est lui qu'on démine ici.
      </Text>

      <Text style={styles.progres}>
        {lues === 0
          ? `${CROYANCES.length} croyances à regarder en face.`
          : lues >= CROYANCES.length
            ? 'Tu les as toutes regardées en face.'
            : `${lues} sur ${CROYANCES.length} déminées.`}
      </Text>

      <View style={styles.liste}>
        {CROYANCES.map((c) => {
          const estOuverte = ouverte === c.id;
          const dejaLue = (croyances?.lues ?? []).includes(c.id);
          return (
            <Pressable
              key={c.id}
              onPress={() => basculer(c.id)}
              style={({ pressed }) => [
                styles.carte,
                {
                  borderColor: estOuverte ? alpha(c.teinte, 0.5) : colors.charbonBord,
                  backgroundColor: pressed ? colors.charbonClair : 'transparent',
                },
              ]}
            >
              <View style={styles.enteteCarte}>
                <View
                  style={[
                    styles.puce,
                    {
                      backgroundColor: dejaLue ? alpha(c.teinte, 0.5) : 'transparent',
                      borderColor: c.teinte,
                    },
                  ]}
                />
                <Text style={styles.croyance}>« {c.croyance} »</Text>
              </View>

              {estOuverte ? (
                <View style={styles.corpsCarte}>
                  <Text style={styles.origine}>{c.origine}</Text>
                  <Text style={styles.verite}>{c.verite}</Text>
                  <Text style={[styles.retiens, { color: c.teinte }]}>{c.retiens}</Text>
                </View>
              ) : (
                <Text style={styles.invite}>Regarder pourquoi c'est faux</Text>
              )}
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.pied}>
        Tu n'as rien à apprendre par cœur. Relis-en une quand une envie insiste :
        souvent, c'est une de ces phrases qui parle sous l'envie.
      </Text>

      <Lien onPress={onFermer} style={styles.retour}>
        Revenir
      </Lien>
    </Ecran>
  );
}

const styles = StyleSheet.create({
  titre: {
    ...type.question,
    marginTop: spacing.lg,
  },
  intro: {
    ...type.murmure,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  progres: {
    ...type.etiquette,
    color: colors.ambre,
    marginBottom: spacing.md,
  },
  liste: {
    gap: spacing.sm,
  },
  carte: {
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.md,
  },
  enteteCarte: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  puce: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    marginRight: spacing.sm,
  },
  croyance: {
    fontFamily: type.consigne.fontFamily,
    fontSize: 19,
    lineHeight: 26,
    color: colors.ivoire,
    flexShrink: 1,
  },
  invite: {
    ...type.corps,
    fontSize: 13,
    color: alpha(colors.cendre, 0.8),
    marginTop: spacing.xs,
    marginLeft: spacing.md,
  },
  corpsCarte: {
    marginTop: spacing.sm,
    marginLeft: spacing.md,
  },
  origine: {
    ...type.corps,
    marginBottom: spacing.sm,
  },
  verite: {
    ...type.murmure,
    fontSize: 16,
    lineHeight: 25,
    color: alpha(colors.ivoire, 0.92),
    marginBottom: spacing.sm,
  },
  retiens: {
    fontFamily: type.consigne.fontFamily,
    fontSize: 17,
    lineHeight: 24,
  },
  pied: {
    ...type.corps,
    fontSize: 13,
    lineHeight: 20,
    marginTop: spacing.lg,
  },
  retour: {
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
});
