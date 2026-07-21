import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import Jauge from '../components/Jauge';
import Phase from '../components/Phase';
import { BoutonDiscret, BoutonPlein, Lien } from '../components/Bouton';
import { rechuteAnnulable } from '../storage';
import {
  MENTION_ESTIMATION,
  formaterDuree,
  indicateursCorporels,
} from '../bodyMetrics';
import { MENTION_CHRONOLOGIE, PHASES, phaseDuSevrage } from '../sevrage';
import { bilanDesEnvies, phraseDuBilan } from '../bilan';
import { enviesAvantTailleMax, etatDeLaBraise, phraseDuProchainAge } from '../braise';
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
  rechutes,
  onCapturer,
  onUneSeule,
  onDeclarerRechute,
  onAnnulerRechute,
}) {
  const [instant, setInstant] = useState(Date.now());

  // Le compteur avance tout seul tant que l'écran est ouvert.
  useEffect(() => {
    const battement = setInterval(() => setInstant(Date.now()), 15000);
    return () => clearInterval(battement);
  }, []);

  const indicateurs = indicateursCorporels(profil.dateArret, instant);
  const phase = phaseDuSevrage(profil.dateArret, instant);
  const annulable = rechuteAnnulable(rechutes, instant);
  const bilan = bilanDesEnvies(envies);
  const phrase = phraseDuBilan(bilan);
  const traversees = bilan.traversees;

  // La braise change de couleur avec le temps sans fumer, et grandit avec
  // les envies traversées. Une rechute la fait redevenir chaude, mais ne lui
  // reprend jamais sa taille.
  const braise = etatDeLaBraise(profil.dateArret, traversees, instant);
  const prochainAge = phraseDuProchainAge(braise);
  const enviesRestantes = enviesAvantTailleMax(traversees);

  return (
    <Ecran defilable>
      <View style={styles.entete}>
        <Orb
          color={braise.teinte}
          size={braise.taille}
          breath={braise.souffle}
          amplitude={braise.amplitude}
        />
      </View>

      <Text style={[styles.nomBraise, { color: braise.teinte }]}>{braise.nom}</Text>
      <Text style={styles.descriptionBraise}>
        {braise.description}
        {prochainAge ? ` ${prochainAge}` : ''}
      </Text>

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
          {traversees > 1 ? 's' : ''} jusqu'au bout.{' '}
          {enviesRestantes > 0
            ? `Chacune fait grandir ta braise, encore ${enviesRestantes}.`
            : 'Ta braise a fini de grandir.'}
        </Text>
      ) : (
        <Text style={styles.traversees}>
          Tu n'as pas encore traversé d'envie. La première fera grandir ta braise.
        </Text>
      )}

      {/* La preuve la plus solide qu'on puisse donner : ses propres chiffres,
          pas une moyenne de brochure. */}
      {phrase ? (
        <View style={styles.bilan}>
          {bilan.baisseArrondie > 0 ? (
            <Text style={styles.bilanChiffre}>
              {'−'}
              {bilan.baisseArrondie}
            </Text>
          ) : null}
          <Text style={styles.bilanTexte}>{phrase}</Text>
        </View>
      ) : null}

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

      {/* Une rechute déclarée par erreur effaçait un compteur de plusieurs
          mois, sans retour possible. On laisse une heure pour se reprendre. */}
      {annulable ? (
        <View style={styles.annulation}>
          <Text style={styles.annulationTexte}>
            Tu viens de déclarer une cigarette. Si c'était une fausse
            manipulation, tu peux encore revenir en arrière.
          </Text>
          <BoutonDiscret onPress={onAnnulerRechute} teinte={colors.sauge}>
            Annuler, je n'ai pas fumé
          </BoutonDiscret>
        </View>
      ) : null}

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
  nomBraise: {
    ...type.etiquette,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  descriptionBraise: {
    ...type.murmure,
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.sm,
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
  bilan: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: alpha(colors.or, 0.3),
    borderRadius: 14,
    backgroundColor: colors.charbonClair,
    padding: spacing.sm + 2,
    marginTop: spacing.md,
  },
  bilanChiffre: {
    fontFamily: type.question.fontFamily,
    fontSize: 34,
    lineHeight: 40,
    color: colors.or,
    marginRight: spacing.sm,
  },
  bilanTexte: {
    ...type.corps,
    fontSize: 13,
    lineHeight: 19,
    flexShrink: 1,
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
  annulation: {
    borderWidth: 1,
    borderColor: alpha(colors.sauge, 0.35),
    borderRadius: 14,
    backgroundColor: colors.charbonClair,
    padding: spacing.md,
    marginTop: spacing.xl,
  },
  annulationTexte: {
    ...type.corps,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: spacing.sm,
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
