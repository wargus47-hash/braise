import { colors } from './theme';

/**
 * Le corps, en estimations.
 *
 * Ce sont des modèles de population, pas des mesures. On ne prétend rien
 * savoir de ce corps-là en particulier — d'où le ton prudent des libellés et
 * la mention affichée sous le tableau de bord.
 *
 * Les trois courbes reposent sur des ordres de grandeur documentés :
 *  — carboxyhémoglobine : demi-vie d'environ 4 à 5 h à l'air libre, sang
 *    quasiment nettoyé en 24 h ;
 *  — fonction respiratoire et cils bronchiques : amélioration progressive
 *    étalée sur 1 à 9 mois ;
 *  — récepteurs nicotiniques : densité qui redescend vers celle d'un
 *    non-fumeur en 2 à 3 mois environ.
 */

const HEURE = 1000 * 60 * 60;
const JOUR = HEURE * 24;

/** Temps écoulé depuis l'arrêt, découpé pour l'affichage. */
export function tempsDepuis(dateArret, maintenant = Date.now()) {
  const depart = new Date(dateArret).getTime();
  const ecoule = Math.max(0, maintenant - depart);

  return {
    ms: ecoule,
    heures: ecoule / HEURE,
    jours: ecoule / JOUR,
    joursEntiers: Math.floor(ecoule / JOUR),
    heuresRestantes: Math.floor((ecoule % JOUR) / HEURE),
    minutesRestantes: Math.floor((ecoule % HEURE) / (1000 * 60)),
  };
}

/** Approche de 100 % sans jamais l'atteindre tout à fait. */
function montee(valeur, constante) {
  return 1 - Math.exp(-valeur / constante);
}

/**
 * Les trois indicateurs, à un instant donné.
 * Chaque valeur est une progression entre 0 et 1.
 */
export function indicateursCorporels(dateArret, maintenant = Date.now()) {
  const { heures, jours } = tempsDepuis(dateArret, maintenant);

  // Demi-vie de la carboxyhémoglobine ≈ 4,5 h à l'air libre.
  const monoxyde = 1 - Math.pow(0.5, heures / 4.5);

  // Souffle : gain progressif, l'essentiel acquis vers 3 à 9 mois.
  const souffle = montee(jours, 95);

  // Récepteurs nicotiniques : retour vers la normale en 2 à 3 mois.
  const dopamine = montee(jours, 30);

  return [
    {
      id: 'monoxyde',
      nom: 'Monoxyde de carbone',
      valeur: clamp(monoxyde),
      unite: 'éliminé',
      teinte: colors.or,
      note: "Le sang reprend la place qu'il donnait au CO pour l'oxygène.",
      echeance: 'Quasiment nettoyé en 24 h',
    },
    {
      id: 'souffle',
      nom: 'Capacité respiratoire',
      valeur: clamp(souffle),
      unite: 'du gain attendu',
      teinte: colors.sauge,
      note: "Les cils bronchiques repoussent et se remettent à évacuer. Une toux qui apparaît maintenant est le signe qu'ils fonctionnent, pas celui d'un problème.",
      echeance: "L'essentiel se joue sur 1 à 9 mois",
    },
    {
      id: 'dopamine',
      nom: 'Récepteurs dopaminergiques',
      valeur: clamp(dopamine),
      unite: 'de régénération',
      teinte: colors.ambre,
      note: "Les récepteurs nicotiniques redescendent vers le niveau d'un non-fumeur.",
      echeance: 'Retour à la normale vers 2 à 3 mois',
    },
  ];
}

function clamp(valeur) {
  if (!Number.isFinite(valeur)) return 0;
  return Math.min(1, Math.max(0, valeur));
}

/** « 3 jours, 4 h » — le compteur, en toutes lettres et sans emphase. */
export function formaterDuree(dateArret, maintenant = Date.now()) {
  const t = tempsDepuis(dateArret, maintenant);

  if (t.joursEntiers >= 1) {
    const jours = `${t.joursEntiers} jour${t.joursEntiers > 1 ? 's' : ''}`;
    return t.heuresRestantes > 0 ? `${jours}, ${t.heuresRestantes} h` : jours;
  }
  if (t.heuresRestantes >= 1) {
    return `${t.heuresRestantes} h ${String(t.minutesRestantes).padStart(2, '0')}`;
  }
  return `${t.minutesRestantes} min`;
}

export const MENTION_ESTIMATION =
  "Estimations calculées à partir de moyennes documentées, pas de mesures de ton corps.";
