import { colors } from './theme';

/**
 * Où on en est dans la difficulté.
 *
 * Le tableau de bord corporel ne montre que la réparation : des courbes qui
 * montent. C'est vrai, et c'est insuffisant. Quelqu'un au deuxième jour voit
 * « monoxyde de carbone normalisé » pendant qu'il traverse le pire moment du
 * sevrage — l'app a l'air de ne pas savoir où il est.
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
    titre: "Le corps commence à peine à s'en apercevoir.",
    corps:
      "Les premiers signes arrivent en quelques heures. Ce que tu ressens maintenant n'est pas encore le plus dur — autant le savoir tout de suite plutôt que d'être surpris demain.",
    teinte: colors.braise,
  },
  {
    id: 'pic',
    depuis: 1,
    etiquette: 'Le pic',
    titre: 'Tu es dans le plus dur.',
    corps:
      "L'intensité maximale du manque physique se situe autour du deuxième et du troisième jour. Ce que tu traverses en ce moment est le maximum de ce que tu traverseras. À partir d'ici, ça descend.",
    teinte: colors.braise,
  },
  {
    id: 'premiere-semaine',
    depuis: 4,
    etiquette: 'Fin de la première semaine',
    titre: 'Le passage le plus étroit.',
    corps:
      "Le corps finit d'éliminer la nicotine. C'est aussi la fenêtre où les reprises sont les plus fréquentes — pas parce que l'envie est la plus forte, mais parce qu'elle dure depuis assez longtemps pour user.",
    teinte: colors.ambre,
  },
  {
    id: 'sortie-physique',
    depuis: 8,
    etiquette: 'Le manque physique s\'efface',
    titre: 'Le corps a presque fini sa part.',
    corps:
      "La dépendance physique s'estompe sur deux à quatre semaines. Ce qui déclenche à partir d'ici est de moins en moins chimique et de plus en plus contextuel : des lieux, des gestes, des gens.",
    teinte: colors.ambre,
  },
  {
    id: 'contextuel',
    depuis: 21,
    etiquette: 'Le terrain contextuel',
    titre: 'Ce qui reste est fait d\'associations.',
    corps:
      "Le café, la pause, la voiture, la fin du repas. C'est plus long à défaire que le manque physique, mais beaucoup moins douloureux — et c'est exactement ce sur quoi les protocoles travaillent.",
    teinte: colors.sauge,
  },
  {
    id: 'vigilance',
    depuis: 90,
    etiquette: 'La vigilance discrète',
    titre: 'Le risque a changé de forme.',
    corps:
      "Il ne ressemble plus à une envie. Il ressemble à « j'en fume une, je gère ». C'est la phrase qui précède le plus souvent une reprise complète, et elle arrive quand tout va bien.",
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

export const MENTION_CHRONOLOGIE =
  "Repères moyens issus de sources spécialisées sur le sevrage. Le rythme de chacun varie.";
