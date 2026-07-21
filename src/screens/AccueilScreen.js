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
import { MENTION_CHRONOLOGIE, phaseDuSevrage } from '../sevrage';
import { colors, spacing, type } from '../theme';

/**
 * L'accueil, qui est aussi le tableau de bord corporel.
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

      {/* Pas « sans fumer depuis » : tant que l'état est défini par ce qui
          manque, l'arrêt reste vécu comme une privation — et c'est ce
          cadrage-là, plus que l'envie elle-même, qui finit par céder. */}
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
          Aucune envie traversée pour l'instant. La première viendra.
        </Text>
      )}

      <View style={styles.separateur} />

      <Text style={styles.section}>Où tu en es</Text>
      <Phase {...phase} />
      <Text style={styles.mention}>{MENTION_CHRONOLOGIE}</Text>

      {/* Disponible en permanence, et pas seulement dans la dernière phase :
          la pensée « juste une » n'attend pas trois mois pour arriver. */}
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
    marginBottom: spacing.lg,
  },
});
