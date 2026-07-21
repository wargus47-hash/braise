import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import Jauge from '../components/Jauge';
import Phase from '../components/Phase';
import { BoutonPlein, Lien } from '../components/Bouton';
import {
  MENTION_ESTIMATION,
  formaterDuree,
  indicateursCorporels,
} from '../bodyMetrics';
import { MENTION_CHRONOLOGIE, PHASES, phaseDuSevrage } from '../sevrage';
import { alpha, colors, spacing, type } from '../theme';

// Renseigné au moment de la construction du site. Vide en développement.
const VERSION = process.env.EXPO_PUBLIC_BUILD ?? '';

/**
 * L'accueil, qui sert aussi de tableau de bord.
 * Un seul geste possible en grand : dire qu'une envie est là.
 */
export default function AccueilScreen({
  profil,
  envies,
  onCapturer,
  onUneSeule,
  onDeclarerRechute,
}) {
  const [instant, setInstant] = useState(Date.now());

  // Le compteur avance tout seul tant que l'écran est ouvert.
  useEffect(() => {
    const battement = setInterval(() => setInstant(Date.now()), 15000);
    return () => clearInterval(battement);
  }, []);

  const indicateurs = indicateursCorporels(profil.dateArret, instant);
  const phase = phaseDuSevrage(profil.dateArret, instant);
  const traversees = envies.filter((envie) => envie.dechargeTerminee).length;

  return (
    <Ecran defilable>
      <View style={styles.entete}>
        <Orb color={colors.sauge} size={104} breath={7000} amplitude={0.7} />
      </View>

      {/* Pas « sans fumer depuis ». Tant que la situation est décrite par ce
          qui manque, l'arrêt reste vécu comme une privation. Et c'est cette
          façon de voir, plus que l'envie, qui finit par céder. */}
      <Text style={styles.etiquette}>Ton corps travaille depuis</Text>
      <Text style={styles.compteur}>{formaterDuree(profil.dateArret, instant)}</Text>

      <BoutonPlein onPress={onCapturer} style={styles.action}>
        J'ai une envie
      </BoutonPlein>

      {traversees > 0 ? (
        <Text style={styles.traversees}>
          {traversees} envie{traversees > 1 ? 's' : ''} traversée
          {traversees > 1 ? 's' : ''} jusqu'au bout
        </Text>
      ) : (
        <Text style={styles.traversees}>
          Tu n'as pas encore traversé d'envie. La première viendra.
        </Text>
      )}

      <View style={styles.separateur} />

      <Text style={styles.section}>Où tu en es</Text>
      <Phase phases={PHASES} indexActuel={phase.index} />
      <Text style={styles.mention}>{MENTION_CHRONOLOGIE}</Text>

      {/* Disponible tout le temps, pas seulement dans la dernière phase.
          La pensée « juste une » n'attend pas trois mois pour arriver. */}
      <Lien onPress={onUneSeule} teinte={colors.ambre} style={styles.uneSeule}>
        Je me dis que je pourrais en fumer une
      </Lien>

      <View style={styles.separateur} />

      <Text style={styles.section}>Ton corps</Text>

      {indicateurs.map((indicateur) => (
        <Jauge key={indicateur.id} {...indicateur} />
      ))}

      <Text style={styles.mention}>{MENTION_ESTIMATION}</Text>

      <Lien onPress={onDeclarerRechute} style={styles.rechute}>
        J'ai fumé une cigarette
      </Lien>

      {/* Repère de version : pendant qu'on itère, le téléphone garde parfois
          une ancienne page en mémoire, et on finit par tester une version qui
          n'existe plus. Cette ligne dit laquelle est affichée. */}
      {VERSION ? <Text style={styles.version}>Version du {VERSION}</Text> : null}
    </Ecran>
  );
}

const styles = StyleSheet.create({
  entete: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  etiquette: {
    ...type.etiquette,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  compteur: {
    fontFamily: type.question.fontFamily,
    fontSize: 40,
    lineHeight: 52,
    color: colors.ivoire,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  action: {
    marginBottom: spacing.sm,
  },
  traversees: {
    ...type.corps,
    fontSize: 13,
    textAlign: 'center',
  },
  separateur: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.charbonBord,
    marginVertical: spacing.lg,
  },
  section: {
    ...type.etiquette,
    marginBottom: spacing.sm,
  },
  mention: {
    ...type.corps,
    fontSize: 12,
    lineHeight: 18,
    marginTop: spacing.md,
  },
  uneSeule: {
    marginTop: spacing.md,
  },
  rechute: {
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  version: {
    ...type.corps,
    fontSize: 11,
    color: alpha(colors.cendre, 0.5),
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});
