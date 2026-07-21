import { colors } from './theme';

/**
 * Où on en est dans la difficulté.
 *
 * Le tableau de bord corporel ne montre que la réparation : des courbes qui
 * montent. C'est vrai, et c'est insuffisant. Quelqu'un au deuxième jour voit
 * « monoxyde de carbone normalisé » pendant qu'il traverse le pire moment du
 * sevrage. L'app a l'air de ne pas savoir où il en est.
 *
 * Ce module dit l'autre moitié : à quel endroit de la courbe de difficulté
 * se trouve la personne, et ce qui est normal à cet endroit-là. Savoir que
 * ce qu'on ressent est le maximum de ce qu'on ressentira change la façon de
 * le traverser.
 *
 * Les bornes viennent de la chronologie sur laquelle les sources
 * s'accordent : premiers signes en quelques heures, pic du manque physique
 * vers le deuxième ou troisième jour, première semaine la plus dense en
 * reprises, dépendance physique estompée sur deux à quatre semaines, et
 * ensuite un terrain purement contextuel. Détail et réserves dans
 * docs/protocoles.md.
 */

const JOUR = 1000 * 60 * 60 * 24;

export const PHASES = [
  {
    id: 'premieres-heures',
    depuis: 0,
    etiquette: 'Les premières heures',
    titre: "Ton corps commence juste à s'en rendre compte.",
    corps:
      "Les premiers signes arrivent en quelques heures. Ce que tu sens maintenant n'est pas encore le plus dur. Autant le savoir tout de suite.",
    teinte: colors.braise,
  },
  {
    id: 'pic',
    depuis: 1,
    etiquette: 'Le plus dur',
    titre: 'Tu es dans le pire moment.',
    corps:
      "Le manque est le plus fort le deuxième et le troisième jour. Ce que tu vis en ce moment, c'est le maximum. À partir de maintenant, ça descend.",
    teinte: colors.braise,
  },
  {
    id: 'premiere-semaine',
    depuis: 4,
    etiquette: 'La fin de la première semaine',
    titre: 'Le passage le plus serré.',
    corps:
      "Ton corps finit d'éliminer la nicotine. C'est aussi le moment où le plus de gens recommencent. Pas parce que l'envie est plus forte, mais parce qu'elle dure depuis assez longtemps pour fatiguer.",
    teinte: colors.ambre,
  },
  {
    id: 'sortie-physique',
    depuis: 8,
    etiquette: "Le manque s'en va",
    titre: 'Ton corps a presque fini son travail.',
    corps:
      "Le manque physique disparaît en deux à quatre semaines. Après ça, ce qui donne envie de fumer, ce sont surtout des endroits, des gestes et des gens.",
    teinte: colors.ambre,
  },
  {
    id: 'contextuel',
    depuis: 21,
    etiquette: 'Les habitudes',
    titre: 'Ce qui reste, ce sont des habitudes.',
    corps:
      "Le café, la pause, la voiture, la fin du repas. C'est plus long à défaire que le manque, mais c'est beaucoup moins dur. Et c'est exactement là-dessus que les 90 secondes travaillent.",
    teinte: colors.sauge,
  },
  {
    id: 'vigilance',
    depuis: 90,
    etiquette: 'Le piège de la confiance',
    titre: 'Le danger a changé de forme.',
    corps:
      "Ce n'est plus une envie. C'est une phrase : j'en fume une, je gère. C'est celle qui revient le plus souvent juste avant de tout recommencer. Et elle arrive quand tout va bien.",
    teinte: colors.sauge,
  },
];

/** La phase en cours, et sa position dans la séquence. */
export function phaseDuSevrage(dateArret, maintenant = Date.now()) {
  const jours = Math.max(0, (maintenant - new Date(dateArret).getTime()) / JOUR);

  let index = 0;
  PHASES.forEach((phase, i) => {
    if (jours >= phase.depuis) index = i;
  });

  return { ...PHASES[index], index, total: PHASES.length };
}

export const MENTION_CHRONOLOGIE = 'Ce sont des moyennes. Chacun va à son rythme.';
