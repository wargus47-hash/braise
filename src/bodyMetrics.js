import { colors } from './theme';

/**
 * Le corps, en estimations.
 *
 * Ce sont des modèles de population, pas des mesures. On ne prétend rien
 * savoir de ce corps-là en particulier. D'où le ton prudent des libellés et
 * la mention affichée sous le tableau de bord.
 *
 * Les trois courbes reposent sur des ordres de grandeur documentés :
 *  1. carboxyhémoglobine : demi-vie d'environ 4 à 5 h à l'air libre, sang
 *    quasiment nettoyé en 24 h ;
 *  2. fonction respiratoire et cils bronchiques : amélioration progressive
 *    étalée sur 1 à 9 mois ;
 *  3. récepteurs nicotiniques : densité qui redescend vers celle d'un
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
      nom: 'Le gaz toxique dans ton sang',
      valeur: clamp(monoxyde),
      unite: 'est parti',
      teinte: colors.or,
      note: "La fumée met un gaz dans ton sang. Il prend la place de l'oxygène. Là, il s'en va.",
      echeance: 'Presque tout parti en 24 heures',
    },
    {
      id: 'souffle',
      nom: 'Ton souffle',
      valeur: clamp(souffle),
      unite: 'récupéré',
      teinte: colors.sauge,
      note: "Tes poumons ont de petits poils qui font le ménage. Ils repoussent. Si tu tousses, c'est bon signe : ça veut dire qu'ils se remettent à marcher.",
      echeance: 'Ça se joue sur 1 à 9 mois',
    },
    {
      id: 'dopamine',
      nom: 'Ton cerveau',
      valeur: clamp(dopamine),
      unite: 'réparé',
      teinte: colors.ambre,
      note: 'La cigarette avait pris le contrôle du plaisir dans ton cerveau. Il reprend sa place tout seul.',
      echeance: 'Presque normal vers 2 à 3 mois',
    },
  ];
}

function clamp(valeur) {
  if (!Number.isFinite(valeur)) return 0;
  return Math.min(1, Math.max(0, valeur));
}

/** « 3 jours, 4 h ». Le compteur, en toutes lettres et sans emphase. */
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
  "Ce sont des moyennes, pas des mesures prises sur toi.";
