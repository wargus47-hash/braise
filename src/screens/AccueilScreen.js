import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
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
import { aUneMotivation, ageDeLaMotivation, revisionProposable } from '../motivation';
import { MINIMUM_ANALYSE, analyserEnvies, meteoDuJour, phraseMeteo } from '../patterns';
import { CROYANCES, nombreLues } from '../croyances';
import { TRANSFERT_DISPONIBLE } from '../transfert';
import { alpha, colors, spacing, type } from '../theme';

// Renseigné au moment de la construction du site. Vide en développement.
const VERSION = process.env.EXPO_PUBLIC_BUILD ?? '';

const MOIS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

// Le jour de liberté, en toutes lettres. On n'utilise pas Intl, qui est
// incomplet sur certains moteurs mobiles.
function jourDeLiberte(dateArret) {
  const d = new Date(dateArret);
  return `${d.getDate()} ${MOIS[d.getMonth()]}`;
}

/**
 * L'accueil, qui sert aussi de tableau de bord.
 * Un seul geste possible en grand : dire qu'une envie est là.
 */
export default function AccueilScreen({
  profil,
  envies,
  rechutes,
  motivation,
  onCapturer,
  onUneSeule,
  onDeclarerRechute,
  onAnnulerRechute,
  onRevoirMotivation,
  onEcrireMotivation,
  onEcarterRevision,
  onVoirPatterns,
  onProtocolePreventif,
  onVoirDonnees,
  croyances,
  onVoirCroyances,
  onVoirSituation,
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
  const raison = aUneMotivation(motivation) ? motivation.phrase.trim() : null;
  const ageRaison = ageDeLaMotivation(motivation, instant);
  const aRevoir = revisionProposable(motivation, instant);

  const analyse = analyserEnvies(envies, instant);
  const meteo = meteoDuJour(envies, instant);

  // La braise grandit avec les protocoles menés au bout, préventifs compris :
  // le travail est le même, seule l'occasion diffère.
  const protocolesFaits = traversees + (bilan.preventives ?? 0);
  const braise = etatDeLaBraise(profil.dateArret, protocolesFaits, instant);
  const prochainAge = phraseDuProchainAge(braise);
  const enviesRestantes = enviesAvantTailleMax(protocolesFaits);

  // Le grand monstre : une croyance par jour, qui tourne. L'index est posé
  // au chargement de l'app ; ici on se contente de l'afficher.
  const veriteDuJour =
    croyances && croyances.index >= 0
      ? CROYANCES[croyances.index % CROYANCES.length]
      : CROYANCES[0];
  const croyancesLues = nombreLues(croyances);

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
      <Text style={styles.jourLiberte}>Jour de liberté : {jourDeLiberte(profil.dateArret)}</Text>

      {/* La météo du manque. Uniquement quand le jour en cours pèse vraiment
          plus lourd que les autres chez cette personne, et jamais sur une
          répartition plate. */}
      {meteo ? (
        <View style={styles.meteo}>
          <Text style={styles.meteoEtiquette}>Aujourd'hui</Text>
          <Text style={styles.meteoTexte}>{phraseMeteo(meteo)}</Text>
          <Text style={styles.meteoEffectif}>
            {meteo.effectif} de tes {meteo.total} envies sont tombées un{' '}
            {meteo.jour.nom}.
          </Text>
          {meteo.cause ? (
            <BoutonDiscret
              onPress={() => onProtocolePreventif(meteo.cause)}
              teinte={colors.ambre}
              style={styles.meteoAction}
            >
              Faire le protocole avant que ça monte
            </BoutonDiscret>
          ) : null}
        </View>
      ) : null}

      <BoutonPlein onPress={onCapturer} style={styles.action}>
        J'ai une envie
      </BoutonPlein>

      {traversees > 0 ? (
        <Text style={styles.traversees}>
          {traversees} envie{traversees > 1 ? 's' : ''} traversée
          {traversees > 1 ? 's' : ''} jusqu'au bout. Chaque fois, le petit monstre
          s'affame un peu plus, et ta braise grandit.
        </Text>
      ) : (
        <Text style={styles.traversees}>
          Tu n'as pas encore traversé d'envie. La première affamera le petit monstre.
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

      {/* Le grand monstre : une croyance par jour, à regarder en face. C'est
          la pièce qui transforme Braise d'un outil de crise en compagnon :
          elle travaille même quand aucune envie n'est là. */}
      <Text style={styles.section}>La vérité du jour</Text>
      <Pressable
        onPress={() => onVoirCroyances?.(veriteDuJour.id)}
        style={({ pressed }) => [
          styles.verite,
          {
            borderColor: alpha(veriteDuJour.teinte, 0.4),
            backgroundColor: pressed ? colors.charbonBord : colors.charbonClair,
          },
        ]}
      >
        <Text style={styles.veriteEtiquette}>Ce que la cigarette te fait croire</Text>
        <Text style={styles.veriteCroyance}>« {veriteDuJour.croyance} »</Text>
        <Text style={[styles.veriteRetiens, { color: veriteDuJour.teinte }]}>
          {veriteDuJour.retiens}
        </Text>
        <Text style={styles.veriteInvite}>Déminer cette croyance</Text>
      </Pressable>
      <Lien
        onPress={() => onVoirCroyances?.(null)}
        teinte={colors.cendre}
        style={styles.veriteLien}
      >
        {croyancesLues >= CROYANCES.length
          ? 'Revoir les croyances'
          : `Voir les ${CROYANCES.length} croyances`}
      </Lien>

      <View style={styles.separateur} />

      {/* Le contraste : ses propres mots posés à côté des données du corps.
          Une phrase à soi pèse plus qu'une citation d'app. */}
      <Text style={styles.section}>Pourquoi tu fais ça</Text>

      {raison ? (
        <View style={styles.raison}>
          <Text style={styles.raisonTexte}>{raison}</Text>
          <Text style={styles.raisonAge}>
            {ageRaison === 0
              ? "Écrit aujourd'hui."
              : ageRaison === 1
                ? 'Écrit hier.'
                : `Écrit il y a ${ageRaison} jours.`}
          </Text>
        </View>
      ) : (
        <View style={styles.raisonVide}>
          <Text style={styles.raisonVideTexte}>
            Tu n'as pas encore écrit pourquoi tu arrêtes. C'est ce qui tient
            quand la volonté ne suffit plus.
          </Text>
          <BoutonDiscret onPress={onEcrireMotivation} teinte={colors.ambre}>
            L'écrire maintenant
          </BoutonDiscret>
        </View>
      )}

      {aRevoir ? (
        <View style={styles.revision}>
          <Text style={styles.revisionTexte}>
            Ça fait un mois. Ce qui te poussait au début n'est pas forcément ce
            qui te porte aujourd'hui.
          </Text>
          <BoutonDiscret onPress={onRevoirMotivation} teinte={colors.ambre}>
            Revoir ma raison
          </BoutonDiscret>
          <Lien onPress={onEcarterRevision} style={styles.revisionRefus}>
            Non, elle est toujours juste
          </Lien>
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

      {/* Se préparer à froid à la cause de rechute numéro un. */}
      <Lien onPress={onVoirSituation} teinte={colors.sauge} style={styles.uneSeule}>
        Je vais être avec des fumeurs
      </Lien>

      <View style={styles.separateur} />

      <Text style={styles.section}>Ton corps</Text>

      {indicateurs.map((indicateur) => (
        <Jauge key={indicateur.id} {...indicateur} />
      ))}

      <Text style={styles.mention}>{MENTION_ESTIMATION}</Text>

      <View style={styles.separateur} />

      <Text style={styles.section}>Ce qu'on voit</Text>
      {analyse.assezDeDonnees ? (
        <>
          <Text style={styles.corpsSection}>
            {analyse.constats.length > 0
              ? analyse.constats[0].titre
              : "Tes envies sont réparties trop également pour en tirer une habitude."}
          </Text>
          <BoutonDiscret onPress={onVoirPatterns} teinte={colors.sauge}>
            Voir la carte de tes envies
          </BoutonDiscret>
        </>
      ) : (
        <Text style={styles.corpsSection}>
          Encore {analyse.manquantes} envie{analyse.manquantes > 1 ? 's' : ''} avant
          que l'app puisse voir des habitudes. En dessous de {MINIMUM_ANALYSE}, elle
          dirait n'importe quoi.
        </Text>
      )}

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
      {TRANSFERT_DISPONIBLE ? (
        <Lien onPress={onVoirDonnees} style={styles.donnees}>
          Enregistrer une copie de mes données
        </Lien>
      ) : null}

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
    marginBottom: spacing.xs,
  },
  jourLiberte: {
    ...type.corps,
    fontSize: 13,
    color: alpha(colors.or, 0.85),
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
  verite: {
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.md,
  },
  veriteEtiquette: {
    ...type.etiquette,
    marginBottom: spacing.xs,
  },
  veriteCroyance: {
    fontFamily: type.consigne.fontFamily,
    fontSize: 22,
    lineHeight: 30,
    color: colors.ivoire,
    marginBottom: spacing.xs,
  },
  veriteRetiens: {
    ...type.murmure,
    fontSize: 15,
    lineHeight: 23,
  },
  veriteInvite: {
    ...type.corps,
    fontSize: 13,
    color: alpha(colors.cendre, 0.85),
    marginTop: spacing.sm,
  },
  veriteLien: {
    marginTop: spacing.sm,
  },
  meteo: {
    borderWidth: 1,
    borderColor: alpha(colors.ambre, 0.35),
    borderRadius: 14,
    backgroundColor: colors.charbonClair,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  meteoEtiquette: {
    ...type.etiquette,
    color: colors.ambre,
    marginBottom: spacing.xs,
  },
  meteoTexte: {
    ...type.murmure,
    fontSize: 15,
    lineHeight: 23,
    color: alpha(colors.ivoire, 0.9),
  },
  meteoEffectif: {
    ...type.corps,
    fontSize: 12,
    color: alpha(colors.cendre, 0.75),
    marginTop: spacing.xs,
  },
  meteoAction: {
    marginTop: spacing.sm,
  },
  corpsSection: {
    ...type.corps,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: spacing.sm,
  },
  raison: {
    borderLeftWidth: 2,
    borderLeftColor: alpha(colors.ambre, 0.5),
    paddingLeft: spacing.md,
  },
  raisonTexte: {
    ...type.consigne,
    fontSize: 21,
    lineHeight: 31,
  },
  raisonAge: {
    ...type.corps,
    fontSize: 12,
    color: alpha(colors.cendre, 0.7),
    marginTop: spacing.xs,
  },
  raisonVide: {
    borderWidth: 1,
    borderColor: colors.charbonBord,
    borderRadius: 14,
    padding: spacing.md,
  },
  raisonVideTexte: {
    ...type.corps,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: spacing.sm,
  },
  revision: {
    borderWidth: 1,
    borderColor: alpha(colors.ambre, 0.3),
    borderRadius: 14,
    backgroundColor: colors.charbonClair,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  revisionTexte: {
    ...type.corps,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: spacing.sm,
  },
  revisionRefus: {
    marginTop: spacing.sm,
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
  donnees: {
    marginBottom: spacing.sm,
  },
  version: {
    ...type.corps,
    fontSize: 11,
    color: alpha(colors.cendre, 0.5),
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});
