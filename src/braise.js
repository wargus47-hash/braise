import { colors } from './theme';

/**
 * Les âges de la braise.
 *
 * L'idée de départ était de faire grandir un petit animal au fil des
 * réussites. L'intention est bonne, la forme non : un animal qu'on mérite
 * transforme l'arrêt en performance récompensée, ce qui est exactement le
 * cadrage qu'on a retiré de l'app. Et surtout, un animal qui maigrit ou
 * meurt quand on fume rend la rechute culpabilisante, au moment précis où
 * elle ne doit pas l'être.
 *
 * La braise fait la même chose sans aucun de ces défauts. Elle est déjà
 * là, elle porte déjà le nom de l'app, et sa métaphore est déjà celle
 * d'une transformation : ce qui reste quand le feu n'a plus de flamme,
 * encore chaud, mais qui ne consume plus rien.
 *
 * DEUX ENTRÉES, DEUX EFFETS DISTINCTS.
 *
 *   le temps sans fumer change sa couleur et son rythme. Elle part rouge
 *   et agitée, elle finit dorée et lente. Ça suit la vraie courbe du corps.
 *
 *   les envies traversées la font grandir. C'est la partie qui récompense
 *   un geste plutôt que le simple passage du temps.
 *
 * LA RÈGLE QUI COMPTE : ELLE NE MEURT JAMAIS.
 * Après une cigarette, elle redevient chaude, parce que c'est vrai. Mais
 * elle garde sa taille, parce que les envies traversées ne s'effacent pas.
 * C'est déjà la règle du stockage, elle devient une règle visible.
 */

const JOUR = 1000 * 60 * 60 * 24;

export const AGES = [
  {
    id: 'vive',
    depuis: 0,
    nom: 'Braise vive',
    description: "Elle brûle fort et vite. C'est normal, c'est le début.",
    teinte: colors.braise,
    souffle: 3400,
    amplitude: 1,
  },
  {
    id: 'haute',
    depuis: 1,
    nom: 'Braise haute',
    description: 'Elle est encore chaude, mais elle ne saute plus dans tous les sens.',
    teinte: colors.braise,
    souffle: 4600,
    amplitude: 0.95,
  },
  {
    id: 'tient',
    depuis: 4,
    nom: 'Braise qui tient',
    description: 'Elle commence à trouver son rythme.',
    teinte: colors.ambre,
    souffle: 5800,
    amplitude: 0.85,
  },
  {
    id: 'calme',
    depuis: 8,
    nom: 'Braise calme',
    description: 'Elle respire lentement. Elle chauffe sans se dépenser.',
    teinte: colors.ambre,
    souffle: 7000,
    amplitude: 0.75,
  },
  {
    id: 'douce',
    depuis: 21,
    nom: 'Braise douce',
    description: "Elle a viré. Ce n'est plus la même chaleur qu'au début.",
    teinte: colors.sauge,
    souffle: 8000,
    amplitude: 0.65,
  },
  {
    id: 'fond',
    depuis: 90,
    nom: 'Braise de fond',
    description: 'Elle est là, chaude et lente. Elle ne consume plus rien.',
    teinte: colors.or,
    souffle: 9200,
    amplitude: 0.55,
  },
];

/** Taille de départ, et ce que chaque envie traversée ajoute. */
const TAILLE_BASE = 96;
const GAIN_PAR_ENVIE = 1.4;
const TAILLE_MAX = 148;

export function tailleDeLaBraise(enviesTraversees) {
  const taille = TAILLE_BASE + (enviesTraversees ?? 0) * GAIN_PAR_ENVIE;
  return Math.round(Math.min(taille, TAILLE_MAX));
}

/** Combien d'envies encore avant qu'elle ait fini de grandir. */
export function enviesAvantTailleMax(enviesTraversees) {
  const manquantes = (TAILLE_MAX - TAILLE_BASE) / GAIN_PAR_ENVIE - (enviesTraversees ?? 0);
  return Math.max(0, Math.ceil(manquantes));
}

/**
 * L'état complet de la braise à un instant donné.
 * `enviesTraversees` survit aux rechutes, contrairement à la date d'arrêt.
 */
export function etatDeLaBraise(dateArret, enviesTraversees, maintenant = Date.now()) {
  const jours = Math.max(0, (maintenant - new Date(dateArret).getTime()) / JOUR);

  let index = 0;
  AGES.forEach((age, i) => {
    if (jours >= age.depuis) index = i;
  });

  const age = AGES[index];
  const suivant = AGES[index + 1] ?? null;
  const joursAvantSuivant = suivant ? Math.ceil(suivant.depuis - jours) : null;

  return {
    ...age,
    index,
    total: AGES.length,
    taille: tailleDeLaBraise(enviesTraversees),
    suivant,
    joursAvantSuivant,
  };
}

/** La phrase qui annonce le prochain changement, ou null à la fin. */
export function phraseDuProchainAge(etat) {
  if (!etat.suivant) return null;
  if (etat.joursAvantSuivant <= 0) return null;
  if (etat.joursAvantSuivant === 1) return 'Elle change demain.';
  return `Elle change dans ${etat.joursAvantSuivant} jours.`;
}
