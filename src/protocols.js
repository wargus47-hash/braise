import { colors } from './theme';

/**
 * Les six émotions déclenchantes et leur protocole de décharge.
 *
 * ── Principe de conception ──────────────────────────────────────────────
 *
 * Chaque protocole dure 90 secondes, mais aucun ne fait la même chose,
 * parce qu'aucun de ces six états n'a le même mécanisme dessous. Un stress
 * est une activation trop haute : il faut la faire descendre. Un ennui est
 * une attention sans emploi : la faire descendre l'aggrave. Chaque
 * protocole vise le mécanisme de son état, pas « l'émotion » en général.
 *
 * Chaque protocole suit le même arc en quatre mouvements — arriver, agir
 * sur le mécanisme, revenir regarder, refermer. Le corps apprend la forme,
 * le contenu reste propre à chaque état.
 *
 * ── Deux entrées selon l'intensité ──────────────────────────────────────
 *
 * Au-delà de SEUIL_INTENSE, on n'attaque pas par du travail cognitif :
 * à ce niveau d'activation, demander à quelqu'un de nommer ou de chercher
 * ne fonctionne pas. Le premier pas est alors remplacé par un `coupeFeu`,
 * qui fait chuter l'activation d'abord et pose des questions ensuite.
 *
 * ── Sur le ton ──────────────────────────────────────────────────────────
 *
 * On ne dit jamais quoi ressentir. On décrit ce que le corps fait, on
 * propose un geste, on demande de regarder ce qui a bougé. Aucun
 * encouragement, aucune promesse, et jamais l'affirmation que c'est passé —
 * c'est à la personne de constater, pas à l'app de décréter.
 *
 * ── Un pas de protocole ─────────────────────────────────────────────────
 *   duree     — secondes
 *   titre     — la consigne, en Fraunces, courte
 *   corps     — le détail, une ou deux phrases
 *   teinte    — couleur de l'orbe pendant ce pas
 *   souffle   — durée d'un cycle de respiration de l'orbe, en ms
 *   amplitude — ampleur du souffle de l'orbe (0 immobile, 1 ample)
 *
 * Le raisonnement clinique derrière chaque choix est dans
 * docs/protocoles.md, avec les contre-indications.
 */

/** Au-delà de cette intensité, on ouvre par le coupe-feu. */
export const SEUIL_INTENSE = 4;

export const EMOTIONS = [
  {
    id: 'stress',
    nom: 'Stress',
    accroche: 'Ça serre, ça presse',
    teinte: colors.braise,
    // `mecanisme` n'est pas affiché : c'est la note de travail pour qui
    // édite le protocole.
    mecanisme:
      "Activation sympathique. Le levier le plus rapide et le plus fiable est l'expiration allongée.",
    apres: "L'alerte est retombée d'un cran. C'est tout ce qu'on lui demandait.",

    coupeFeu: {
      duree: 16,
      titre: 'Trop haut pour commencer par respirer.',
      corps:
        "Va au froid : eau froide sur les poignets, sur la nuque. Le rythme cardiaque redescend avant que tu aies décidé quoi que ce soit.",
      teinte: colors.braise,
      souffle: 2400,
      amplitude: 1.2,
    },

    etapes: [
      {
        duree: 16,
        titre: 'Ton corps est passé en alerte.',
        corps:
          "On ne va pas discuter avec l'alerte. On va agir sur ce qui la tient : ta respiration.",
        teinte: colors.braise,
        souffle: 3600,
        amplitude: 1,
      },
      {
        duree: 30,
        titre: 'Inspire par le nez. Puis, par-dessus, une petite inspiration de plus.',
        corps: 'Et souffle longuement par la bouche, jusqu\'au bout. Encore deux fois.',
        teinte: colors.ambre,
        souffle: 10000,
        amplitude: 1,
      },
      {
        duree: 24,
        titre: 'Desserre la mâchoire. Laisse les épaules tomber.',
        corps:
          "Elles étaient plus haut que tu ne croyais. Continue à souffler plus longtemps que tu n'inspires.",
        teinte: colors.ambre,
        souffle: 7500,
        amplitude: 0.8,
      },
      {
        duree: 20,
        titre: 'Où est-ce que ça se tient, maintenant ?',
        corps:
          "Ne cherche pas à le déplacer. Regarde seulement si c'est encore au même endroit qu'il y a une minute.",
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
    mecanisme:
      "Attention désengagée, pas sous-stimulation brute. Ralentir aggrave. Il faut une tâche solvable, pas du calme.",
    apres: "L'attention a retrouvé un emploi. C'est ce qu'elle réclamait.",

    coupeFeu: {
      duree: 14,
      titre: 'Ça tourne à vide et ça pousse fort.',
      corps:
        'Lève-toi. Maintenant, avant de lire la suite. Trente secondes debout changent plus que trente secondes de réflexion.',
      teinte: colors.braise,
      souffle: 2000,
      amplitude: 1.3,
    },

    etapes: [
      {
        duree: 14,
        titre: "L'ennui n'est pas le vide.",
        corps:
          "C'est de l'attention qui cherche où se poser sans y arriver. La cigarette lui donnait une tâche. On va lui en donner une autre.",
        teinte: colors.braise,
        souffle: 3000,
        amplitude: 1,
      },
      {
        duree: 24,
        titre: 'Bouge vite, sans réfléchir.',
        corps:
          'Secoue les mains comme si tu les séchais. Monte sur la pointe des pieds, redescends. Vingt secondes suffisent à relancer la machine.',
        teinte: colors.braise,
        souffle: 1500,
        amplitude: 1.3,
      },
      {
        duree: 28,
        titre: 'Maintenant, un défi minuscule.',
        corps:
          'Trouve trois choses autour de toi qui ont exactement la même couleur. Pas approchante — la même.',
        teinte: colors.ambre,
        souffle: 4000,
        amplitude: 0.9,
      },
      {
        duree: 14,
        titre: 'Reviens à ta respiration, sans la ralentir.',
        corps: "Le corps a eu ce qu'il demandait : quelque chose à faire.",
        teinte: colors.sauge,
        souffle: 5500,
        amplitude: 0.7,
      },
      {
        duree: 10,
        titre: "L'envie, c'était de l'attention sans emploi.",
        corps: "Regarde si elle est encore là maintenant qu'elle en a eu un.",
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
    mecanisme:
      "Activation haute plus rumination. Faire sortir en tapant ou en criant entretient la colère au lieu de l'évacuer — le levier qui marche est la baisse d'activation. Dans le relâchement musculaire, c'est le lâcher qui travaille, pas le serrage.",
    apres: "Le corps est redescendu. Ce qui a déclenché la colère, lui, est toujours à traiter.",

    coupeFeu: {
      duree: 14,
      titre: "C'est haut. Trop haut pour un exercice de respiration.",
      corps:
        "Va au froid : eau froide sur les poignets et la nuque, vingt secondes. C'est le raccourci le plus rapide vers le bas.",
      teinte: colors.braise,
      souffle: 2200,
      amplitude: 1.3,
    },

    etapes: [
      {
        duree: 14,
        titre: 'Il y a beaucoup d\'énergie là-dedans.',
        corps:
          "On ne va pas la faire exploser — ça ne fait que l'entretenir. On va la faire redescendre.",
        teinte: colors.braise,
        souffle: 2600,
        amplitude: 1.2,
      },
      {
        duree: 30,
        titre: 'Serre les poings, cinq secondes.',
        corps:
          "Puis lâche d'un coup, et laisse les mains ouvertes. C'est le lâcher qui travaille, pas le serrage. Encore deux fois.",
        teinte: colors.braise,
        souffle: 5000,
        amplitude: 1.1,
      },
      {
        duree: 26,
        titre: "Souffle plus longtemps que tu n'inspires.",
        corps:
          'Sans forcer, sans bruit. Quatre temps pour entrer, huit pour sortir. C\'est la sortie qui fait redescendre le cœur.',
        teinte: colors.ambre,
        souffle: 7000,
        amplitude: 0.9,
      },
      {
        duree: 12,
        titre: 'Laisse les bras pendre. Épaules basses.',
        corps: "Le corps sait redescendre seul, une fois qu'on arrête de le relancer.",
        teinte: colors.sauge,
        souffle: 6500,
        amplitude: 0.6,
      },
      {
        duree: 8,
        titre: 'La colère est peut-être encore là.',
        corps: "Mais elle n'a pas eu besoin d'une cigarette pour être tenue.",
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
    mecanisme:
      'Activation basse, contact au corps coupé. Secouer ne marche pas : il faut rétablir la sensation, par le contact et par une orientation lente.',
    apres: 'Le contact est revenu, un peu. On ne demandait pas plus.',

    coupeFeu: {
      duree: 16,
      titre: 'Quand c\'est très creux, commence par le plus simple.',
      corps:
        'Pose les deux pieds à plat. Appuie. Sens le sol qui pousse en retour. Un seul point de contact suffit pour commencer.',
      teinte: colors.cendre,
      souffle: 8000,
      amplitude: 0.35,
    },

    etapes: [
      {
        duree: 16,
        titre: "Le vide, ce n'est pas rien.",
        corps:
          "C'est souvent le corps qui s'est mis à distance. On ne va pas le secouer — on va le rappeler.",
        teinte: colors.cendre,
        souffle: 8000,
        amplitude: 0.4,
      },
      {
        duree: 28,
        titre: 'Une main sur le sternum, l\'autre sur le ventre.',
        corps:
          'Laisse-les là. Sens la chaleur passer à travers le tissu. Le corps répond à ton propre contact presque comme à celui de quelqu\'un d\'autre.',
        teinte: colors.ambre,
        souffle: 8000,
        amplitude: 0.5,
      },
      {
        duree: 26,
        titre: 'Tourne la tête lentement. Très lentement.',
        corps:
          "Laisse tes yeux s'arrêter où ils veulent. Nomme quatre choses, à voix basse ou dans ta tête.",
        teinte: colors.ambre,
        souffle: 7000,
        amplitude: 0.6,
      },
      {
        duree: 20,
        titre: 'Tu es là, dans cette pièce, à cette heure.',
        corps: "Le vide n'est pas parti. Mais tu n'es plus tout à fait au fond.",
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
    mecanisme:
      "Réflexe déclenché par le contexte, doublé d'une perte de rituel. Interdire le geste ne suffit pas : il lui faut un remplaçant, une phrase toute prête pour les autres, et surtout la pause conservée — c'est en se retirant du rituel qu'on transforme l'arrêt en perte sociale.",
    apres: "La pause a eu lieu, le geste non. C'est le geste qui était en trop.",

    coupeFeu: {
      duree: 12,
      titre: "S'il y a un verre dans le décor, commence par là.",
      corps:
        "L'alcool fait sauter les décisions plus vite que tout le reste. Pose-le quatre-vingt-dix secondes — tu le reprendras après.",
      teinte: colors.braise,
      souffle: 3500,
      amplitude: 1.1,
    },

    etapes: [
      {
        duree: 12,
        titre: "Ce n'est pas ton corps qui demande.",
        corps:
          "C'est le lieu, l'heure, les gens. La cigarette avait une fonction ici — on va la nommer avant de la remplacer.",
        teinte: colors.braise,
        souffle: 4000,
        amplitude: 1,
      },
      {
        duree: 24,
        titre: "Qu'est-ce qu'elle te donnait, ici précisément ?",
        corps:
          'La pause. La place dans le cercle. Le prétexte pour sortir. Les mains occupées. Prends celle qui est vraie.',
        teinte: colors.ambre,
        souffle: 5000,
        amplitude: 0.9,
      },
      {
        duree: 24,
        titre: 'Occupe tes mains, et ne quitte pas la pause.',
        corps:
          "Les clés, une bouteille d'eau, les doigts croisés. Ce que tu venais chercher ici, c'était l'arrêt et les gens — la cigarette n'était que le prétexte qui les rendait légitimes.",
        teinte: colors.ambre,
        souffle: 5500,
        amplitude: 0.8,
      },
      {
        duree: 18,
        titre: 'Prépare ta phrase, une seule fois.',
        corps:
          "« Je ne fume pas. » Pas « j'essaie d'arrêter ». La première ferme la question, la seconde l'ouvre.",
        teinte: colors.sauge,
        souffle: 6500,
        amplitude: 0.7,
      },
      {
        duree: 12,
        titre: "Le rituel n'était pas la cigarette.",
        corps: "C'était la pause. Elle t'appartient toujours.",
        teinte: colors.sauge,
        souffle: 7500,
        amplitude: 0.5,
      },
    ],
  },

  {
    id: 'automatique',
    nom: 'Automatique',
    accroche: 'Ma main y était déjà',
    teinte: colors.cendre,
    mecanisme:
      "Habitude déclenchée par un indice, hors conscience. Interrompre ne suffit pas : il faut repérer l'indice et poser un « si ça, alors ça » avec les vrais mots.",
    apres: "L'indice a été vu, et une réponse a été posée à sa place. C'est comme ça qu'un rail s'efface.",

    coupeFeu: {
      duree: 12,
      titre: 'Tu as peut-être déjà le paquet en main.',
      corps: 'Pose-le. Pas loin — juste hors de portée directe. Le reste devient plus facile après ce geste-là.',
      teinte: colors.braise,
      souffle: 2800,
      amplitude: 1,
    },

    etapes: [
      {
        duree: 12,
        titre: 'Ta main est partie avant toi.',
        corps: "Ce n'est pas une envie, c'est un rail. On va regarder où il commence.",
        teinte: colors.braise,
        souffle: 3200,
        amplitude: 1,
      },
      {
        duree: 20,
        titre: 'Ne fais rien pendant vingt secondes.',
        corps: 'Vraiment rien. Le rail a besoin d\'un blanc pour devenir visible.',
        teinte: colors.cendre,
        souffle: 9000,
        amplitude: 0.3,
      },
      {
        duree: 24,
        titre: "Qu'est-ce qu'il y avait juste avant ?",
        corps:
          'Le café posé. Le téléphone rangé. La portière qui claque. Le geste vient toujours après quelque chose — trouve ce quelque chose.',
        teinte: colors.ambre,
        souffle: 6000,
        amplitude: 0.7,
      },
      {
        duree: 22,
        titre: 'Maintenant, la phrase qui compte.',
        corps:
          '« La prochaine fois que ça arrive, je fais ça. » Dis-la en entier, avec les vrais mots. C\'est ce format-là qui tient, pas la bonne résolution.',
        teinte: colors.ambre,
        souffle: 5000,
        amplitude: 0.9,
      },
      {
        duree: 12,
        titre: 'Le rail est coupé une fois.',
        corps: "Il en faudra d'autres. C'est comme ça qu'il s'efface.",
        teinte: colors.sauge,
        souffle: 7000,
        amplitude: 0.5,
      },
    ],
  },

  {
    id: 'epuisement',
    nom: 'Épuisement',
    accroche: "Je n'ai plus de ressources",
    teinte: colors.cendre,
    mecanisme:
      "Fatigue mentale accumulée. Ce n'est pas le manque : c'est la capacité à décider qui est vide. Un protocole exigeant aggraverait l'état qu'il prétend traiter — celui-ci demande le moins possible, et c'est délibéré.",
    apres: "Tu n'as rien eu à tenir. C'était tout l'objectif.",

    coupeFeu: {
      duree: 20,
      titre: "Tu n'as même pas à choisir quoi faire.",
      corps:
        "Pose le téléphone sur tes genoux, écran vers toi, et ne le tiens plus. Regarde la braise. Il n'y a rien d'autre à faire pendant une minute et demie.",
      teinte: colors.cendre,
      souffle: 9000,
      amplitude: 0.25,
    },

    etapes: [
      {
        duree: 20,
        titre: "Tu n'as pas craqué. Tu es vide.",
        corps:
          "Ce n'est pas la même chose. Résister demande des ressources, et il n'en reste pas à cette heure-ci.",
        teinte: colors.cendre,
        souffle: 9000,
        amplitude: 0.3,
      },
      {
        duree: 30,
        titre: 'Ne fais rien de plus que respirer.',
        corps:
          "Pas d'exercice, pas de comptage, pas de rythme à suivre. Laisse l'air entrer et sortir comme il veut.",
        teinte: colors.cendre,
        souffle: 8000,
        amplitude: 0.4,
      },
      {
        duree: 24,
        titre: 'Si tu peux t\'asseoir ou t\'adosser, fais-le maintenant.',
        corps: "Le corps porte moins quand il est soutenu. C'est la seule chose qu'on te demande.",
        teinte: colors.ambre,
        souffle: 8000,
        amplitude: 0.45,
      },
      {
        duree: 16,
        titre: "L'envie était une demande d'énergie.",
        corps: "Elle ne sera pas satisfaite ici. Elle passera quand même.",
        teinte: colors.sauge,
        souffle: 7500,
        amplitude: 0.4,
      },
    ],
  },
];

export const DUREE_PROTOCOLE = 90;

export function trouverEmotion(id) {
  return EMOTIONS.find((emotion) => emotion.id === id) ?? null;
}

/**
 * Les pas à jouer, selon l'intensité relevée à la capture.
 * Au-delà du seuil, le premier pas laisse la place au coupe-feu.
 */
export function protocolePour(emotion, intensite) {
  if (!emotion.coupeFeu || !intensite || intensite < SEUIL_INTENSE) {
    return emotion.etapes;
  }
  return [emotion.coupeFeu, ...emotion.etapes.slice(1)];
}

/** Découpe un protocole en repères absolus, pour piloter le minuteur. */
export function jalons(etapes) {
  let ecoule = 0;
  return etapes.map((etape) => {
    const debut = ecoule;
    ecoule += etape.duree;
    return { ...etape, debut, fin: ecoule };
  });
}

if (__DEV__) {
  EMOTIONS.forEach((emotion) => {
    [
      ['normale', emotion.etapes],
      ['intense', protocolePour(emotion, SEUIL_INTENSE)],
    ].forEach(([variante, etapes]) => {
      const total = etapes.reduce((somme, etape) => somme + etape.duree, 0);
      if (total !== DUREE_PROTOCOLE) {
        console.warn(
          `Protocole « ${emotion.nom} » (${variante}) : ${total}s au lieu de ${DUREE_PROTOCOLE}s.`
        );
      }
    });

    if (emotion.coupeFeu && emotion.coupeFeu.duree !== emotion.etapes[0].duree) {
      console.warn(
        `Protocole « ${emotion.nom} » : le coupe-feu dure ${emotion.coupeFeu.duree}s, ` +
          `le pas qu'il remplace ${emotion.etapes[0].duree}s.`
      );
    }
  });
}
