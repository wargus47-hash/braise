import { colors } from './theme';

/**
 * Les six émotions déclenchantes et leur protocole de décharge.
 *
 * Chaque protocole dure exactement 90 secondes, mais il n'a ni le même texte,
 * ni le même découpage, ni le même rythme d'orbe. C'est le point : on ne
 * décharge pas de la colère comme on décharge du vide.
 *
 * Sur le ton : on n'ordonne pas de ressentir quelque chose, on décrit ce que
 * le corps est en train de faire et on propose un geste. Jamais
 * d'encouragement, jamais de « tu peux le faire ».
 *
 * Un pas de protocole :
 *   duree     — secondes
 *   titre     — la consigne, en Fraunces, courte
 *   corps     — le détail, une ou deux phrases
 *   teinte    — couleur de l'orbe pendant ce pas
 *   souffle   — durée d'un cycle de respiration de l'orbe, en ms
 *   amplitude — ampleur du souffle de l'orbe (0 immobile, 1 ample)
 */

export const EMOTIONS = [
  {
    id: 'stress',
    nom: 'Stress',
    accroche: 'Ça serre, ça presse',
    teinte: colors.braise,
    lecture: 'Système nerveux en alerte. Le corps cherche une sortie rapide.',
    apres: "L'alerte est retombée d'un cran. C'est tout ce qu'on lui demandait.",
    etapes: [
      {
        duree: 12,
        titre: 'Ton corps est en alerte.',
        corps: "On ne va pas le calmer de force. On va lui donner par où redescendre.",
        teinte: colors.braise,
        souffle: 3600,
        amplitude: 1,
      },
      {
        duree: 30,
        titre: 'Inspire par le nez. Puis une deuxième petite inspiration par-dessus.',
        corps: 'Et souffle longuement par la bouche. Trois fois, sans te presser.',
        teinte: colors.ambre,
        souffle: 10000,
        amplitude: 1,
      },
      {
        duree: 28,
        titre: 'Desserre la mâchoire.',
        corps: 'Laisse tes épaules tomber de deux centimètres. Elles étaient plus haut que tu ne croyais.',
        teinte: colors.ambre,
        souffle: 7000,
        amplitude: 0.8,
      },
      {
        duree: 20,
        titre: 'Où est-ce que ça se tient, maintenant ?',
        corps: "Ne change rien. Regarde seulement si c'est encore au même endroit.",
        teinte: colors.sauge,
        souffle: 6500,
        amplitude: 0.6,
      },
    ],
  },

  {
    id: 'ennui',
    nom: 'Ennui',
    accroche: 'Rien à quoi me raccrocher',
    teinte: colors.ambre,
    lecture: "Manque de stimulation. Le circuit de la récompense tourne à vide.",
    apres: "L'énergie a trouvé une adresse. Elle n'avait besoin que de ça.",
    etapes: [
      {
        duree: 10,
        titre: "L'ennui, ce n'est pas rien à faire.",
        corps: "C'est un système qui réclame de l'intensité. La cigarette en donnait un peu.",
        teinte: colors.braise,
        souffle: 3000,
        amplitude: 1,
      },
      {
        duree: 25,
        titre: 'Secoue les mains.',
        corps: "Vite, comme si tu les séchais. Lève-toi si tu peux. Vingt-cinq secondes, c'est court.",
        teinte: colors.braise,
        souffle: 1500,
        amplitude: 1.3,
      },
      {
        duree: 25,
        titre: 'Maintenant, cherche.',
        corps: "Trois choses autour de toi que tu n'avais jamais vraiment regardées. Une texture, une trace, une couleur.",
        teinte: colors.ambre,
        souffle: 4000,
        amplitude: 0.9,
      },
      {
        duree: 18,
        titre: 'Respire normalement.',
        corps: 'Le corps a eu sa dose.',
        teinte: colors.sauge,
        souffle: 6000,
        amplitude: 0.7,
      },
      {
        duree: 12,
        titre: "C'était de l'énergie sans adresse.",
        corps: "Elle vient d'en trouver une.",
        teinte: colors.sauge,
        souffle: 7000,
        amplitude: 0.5,
      },
    ],
  },

  {
    id: 'colere',
    nom: 'Colère',
    accroche: 'Quelque chose est passé de travers',
    teinte: colors.braise,
    lecture: 'Énergie mobilisée sans sortie. Elle a besoin de passer par le muscle.',
    apres: "C'est passé par le corps. Ça n'est pas resté coincé, et ça n'a rien brûlé.",
    etapes: [
      {
        duree: 10,
        titre: 'Il y a de la force là-dedans.',
        corps: "On ne va pas l'éteindre. On va la faire sortir par le corps.",
        teinte: colors.braise,
        souffle: 2600,
        amplitude: 1.2,
      },
      {
        duree: 30,
        titre: 'Serre les poings. Fort.',
        corps: "Tiens cinq secondes, puis relâche d'un coup. Recommence. Trois fois.",
        teinte: colors.braise,
        souffle: 5000,
        amplitude: 1.3,
      },
      {
        duree: 24,
        titre: 'Souffle par la bouche, avec le son.',
        corps: 'Fort. Personne n\'écoute. Le bruit fait partie de la décharge.',
        teinte: colors.ambre,
        souffle: 4000,
        amplitude: 1,
      },
      {
        duree: 16,
        titre: 'Laisse tes bras pendre.',
        corps: 'Le corps redescend tout seul maintenant. Il sait faire.',
        teinte: colors.sauge,
        souffle: 6500,
        amplitude: 0.6,
      },
      {
        duree: 10,
        titre: 'Ça vient de passer par toi.',
        corps: 'Pas par une cigarette.',
        teinte: colors.sauge,
        souffle: 7500,
        amplitude: 0.4,
      },
    ],
  },

  {
    id: 'vide',
    nom: 'Vide',
    accroche: 'Rien, justement',
    teinte: colors.cendre,
    lecture: "Le corps s'est mis à distance. Il faut le rappeler, pas le secouer.",
    apres: 'Le contact est revenu, un peu. On ne demandait pas plus.',
    etapes: [
      {
        duree: 15,
        titre: "Le vide, ce n'est pas l'absence de quelque chose.",
        corps: "C'est souvent le corps qui s'est mis à distance. On va le rappeler doucement.",
        teinte: colors.cendre,
        souffle: 8000,
        amplitude: 0.4,
      },
      {
        duree: 30,
        titre: 'Pose une main sur ton sternum.',
        corps: "L'autre sur ton ventre. Reste là. Sens la chaleur de ta propre main à travers le tissu.",
        teinte: colors.ambre,
        souffle: 8000,
        amplitude: 0.5,
      },
      {
        duree: 25,
        titre: 'Regarde autour de toi, lentement.',
        corps: 'Nomme quatre choses. À voix basse, ou seulement dans ta tête.',
        teinte: colors.ambre,
        souffle: 7000,
        amplitude: 0.6,
      },
      {
        duree: 20,
        titre: 'Tu es là.',
        corps: "Ce n'est pas rien.",
        teinte: colors.sauge,
        souffle: 7500,
        amplitude: 0.5,
      },
    ],
  },

  {
    id: 'sociale',
    nom: 'Envie sociale',
    accroche: 'Les autres, le lieu, le moment',
    teinte: colors.ambre,
    lecture: "Réflexe de contexte. Ce n'est pas le manque, c'est la scène.",
    apres: "Tu es resté dans la scène sans le geste. C'est elle qui vient de changer.",
    etapes: [
      {
        duree: 12,
        titre: "Ce n'est pas ton corps qui réclame.",
        corps: 'Ce sont le moment, le lieu, les gens. La cigarette tenait une place ici.',
        teinte: colors.braise,
        souffle: 4000,
        amplitude: 1,
      },
      {
        duree: 26,
        titre: "Qu'est-ce qu'elle te donnait, exactement ?",
        corps: 'La pause ? La place dans le groupe ? Le geste, juste avoir les mains prises ?',
        teinte: colors.ambre,
        souffle: 5000,
        amplitude: 0.9,
      },
      {
        duree: 26,
        titre: 'Occupe tes mains.',
        corps: "Un verre, tes clés, tes doigts l'un contre l'autre. Le geste comptait autant que la fumée.",
        teinte: colors.ambre,
        souffle: 5500,
        amplitude: 0.8,
      },
      {
        duree: 16,
        titre: 'Trois respirations lentes.',
        corps: "Tu peux rester exactement où tu es. Tu n'as rien à quitter.",
        teinte: colors.sauge,
        souffle: 7000,
        amplitude: 0.7,
      },
      {
        duree: 10,
        titre: 'Tu es resté.',
        corps: 'Sans elle.',
        teinte: colors.sauge,
        souffle: 7500,
        amplitude: 0.5,
      },
    ],
  },

  {
    id: 'automatique',
    nom: 'Automatique',
    accroche: "Ma main y était déjà",
    teinte: colors.cendre,
    lecture: "Pas d'émotion dessous. Un geste qui s'est creusé tout seul.",
    apres: "Le geste a été interrompu une fois. C'est comme ça qu'un rail s'efface.",
    etapes: [
      {
        duree: 10,
        titre: 'Ta main est partie avant toi.',
        corps: "Ce n'est pas une envie. C'est un rail.",
        teinte: colors.braise,
        souffle: 3200,
        amplitude: 1,
      },
      {
        duree: 22,
        titre: 'Ne fais rien.',
        corps: 'Vraiment rien. Vingt-deux secondes.',
        teinte: colors.cendre,
        souffle: 9000,
        amplitude: 0.3,
      },
      {
        duree: 24,
        titre: 'Où étaient tes mains, juste avant ?',
        corps: 'Le geste vient toujours après quelque chose. Cherche ce qu\'il y avait avant.',
        teinte: colors.ambre,
        souffle: 6000,
        amplitude: 0.7,
      },
      {
        duree: 22,
        titre: 'Change une seule chose.',
        corps: 'Lève-toi, tourne-toi, change de pièce. Ce que tu veux, du moment que ça casse la suite.',
        teinte: colors.ambre,
        souffle: 5000,
        amplitude: 0.9,
      },
      {
        duree: 12,
        titre: 'Le rail est coupé.',
        corps: 'Il se recreusera. On le recoupera.',
        teinte: colors.sauge,
        souffle: 7000,
        amplitude: 0.5,
      },
    ],
  },
];

export const DUREE_PROTOCOLE = 90;

export function trouverEmotion(id) {
  return EMOTIONS.find((emotion) => emotion.id === id) ?? null;
}

/** Découpe le protocole en repères absolus, pour piloter le minuteur. */
export function jalons(emotion) {
  let ecoule = 0;
  return emotion.etapes.map((etape) => {
    const debut = ecoule;
    ecoule += etape.duree;
    return { ...etape, debut, fin: ecoule };
  });
}

/** L'étape en cours à la seconde donnée. */
export function etapeA(emotion, seconde) {
  const reperes = jalons(emotion);
  return reperes.find((repere) => seconde < repere.fin) ?? reperes[reperes.length - 1];
}

if (__DEV__) {
  EMOTIONS.forEach((emotion) => {
    const total = emotion.etapes.reduce((somme, etape) => somme + etape.duree, 0);
    if (total !== DUREE_PROTOCOLE) {
      console.warn(
        `Protocole « ${emotion.nom} » : ${total}s au lieu de ${DUREE_PROTOCOLE}s.`
      );
    }
  });
}
