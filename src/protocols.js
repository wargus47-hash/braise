import { colors } from './theme';

/**
 * Les huit déclencheurs et leur protocole de 90 secondes.
 *
 * RÈGLE D'ÉCRITURE, à respecter pour toute modification de ce fichier.
 * Ces textes s'affichent pendant que la personne est en train de craquer.
 * Elle ne lit pas bien à ce moment-là. Donc :
 *   des phrases courtes, une idée par phrase ;
 *   des mots de tous les jours, jamais de vocabulaire médical ;
 *   si un mot compliqué est indispensable, il est expliqué juste après ;
 *   on tutoie, on ne fait pas la morale, on ne félicite pas ;
 *   on ne dit jamais à quelqu'un ce qu'il doit ressentir.
 * Le test : est-ce qu'un enfant de six ans comprendrait la consigne ?
 *
 * L'EXERCICE COMMENCE À LA PREMIÈRE SECONDE. C'est la règle la plus
 * importante du fichier, et elle vient de deux retours de test successifs.
 * Il n'y a aucun pas d'introduction : le premier pas est déjà un geste. La
 * phrase qui explique ce qui se passe vit dans le `corps` de ce premier
 * pas, où elle se lit pendant qu'on agit au lieu de faire attendre.
 * Ne réintroduis pas de pas d'ouverture, même court.
 *
 * CE QUE CHAQUE PROTOCOLE VISE.
 * Sept états différents poussent au même geste, et ils n'ont pas la même
 * cause. Le protocole s'attaque à la cause, pas à l'envie en général.
 * Conséquence importante : ralentir la respiration est mauvais pour
 * l'ennui, qui a besoin d'être réveillé et pas calmé.
 *
 * LE COUPE-FEU.
 * Au-delà de SEUIL_INTENSE, le protocole est précédé du `coupeFeu`. Quand
 * l'envie est trop forte, demander de réfléchir ou de chercher ne marche
 * pas : on fait d'abord redescendre. Il s'ajoute au début et le dernier pas
 * est rogné d'autant, pour que le total reste à 90 secondes. Le dernier pas
 * doit donc rester assez long pour supporter ce rognage.
 *
 * Un pas de protocole :
 *   duree     secondes
 *   titre     la consigne, courte
 *   corps     le détail, une ou deux phrases
 *   teinte    couleur de la braise pendant ce pas
 *   souffle   durée d'une respiration de la braise, en millisecondes
 *   amplitude ampleur du mouvement de la braise (0 immobile, 1 ample)
 *   guide     facultatif, voir ci-dessous
 *
 * LE GUIDE.
 * Personne ne devine qu'il faut suivre le rond, il ressemble à une
 * décoration. Quand un pas demande un rythme précis, il porte donc un
 * `guide`, et la braise cesse de respirer dans son coin : elle grossit et
 * rétrécit exactement sur ce rythme, affiche le mot à faire en son centre,
 * et compte les secondes qui restent.
 *
 *   guide: { cycle: [ { mot, ouvre, duree }, ... ] }
 *     mot    ce qui s'affiche dans la braise
 *     ouvre  true la braise grossit, false elle rétrécit
 *     duree  secondes
 *
 * La somme du cycle doit diviser la durée du pas, sinon la dernière
 * répétition est coupée au milieu. Une vérification le contrôle plus bas.
 *
 * Le raisonnement complet est dans docs/protocoles.md.
 */

/** Au-delà de cette intensité, on fait précéder le protocole du coupe-feu. */
export const SEUIL_INTENSE = 4;

export const EMOTIONS = [
  {
    id: 'stress',
    nom: 'Stress',
    accroche: 'Je suis sous pression',
    teinte: colors.braise,
    // `mecanisme` ne s'affiche pas. C'est la note pour qui modifie le fichier.
    mecanisme:
      "Le corps est en alerte. Le moyen le plus rapide et le plus sûr de le faire redescendre est de souffler plus longtemps qu'on ne prend l'air.",
    apres: "Ton corps est un peu redescendu. C'est tout ce qu'on voulait.",

    coupeFeu: {
      duree: 8,
      titre: 'Trop fort pour respirer tout de suite.',
      corps: "Va mettre de l'eau froide sur tes poignets et ta nuque.",
      teinte: colors.braise,
      souffle: 2400,
      amplitude: 1.2,
    },

    etapes: [
      {
        duree: 40,
        titre: 'Suis le rond avec ta respiration.',
        corps:
          "Ton corps est en alerte. Prends l'air par le nez quand le rond grossit, souffle par la bouche quand il rétrécit.",
        teinte: colors.ambre,
        souffle: 10000,
        amplitude: 1,
        guide: {
          cycle: [
            { mot: "Prends l'air", ouvre: true, duree: 3 },
            { mot: 'Souffle', ouvre: false, duree: 7 },
          ],
        },
      },
      {
        duree: 24,
        titre: 'Desserre les dents. Baisse les épaules.',
        corps: 'Elles étaient plus hautes que tu ne croyais. Continue à suivre le rond.',
        teinte: colors.ambre,
        souffle: 7500,
        amplitude: 0.8,
        guide: {
          cycle: [
            { mot: "Prends l'air", ouvre: true, duree: 4 },
            { mot: 'Souffle', ouvre: false, duree: 8 },
          ],
        },
      },
      {
        duree: 26,
        titre: 'Tu le sens où, maintenant ?',
        corps: "Ne change rien. Regarde juste si c'est toujours au même endroit.",
        teinte: colors.sauge,
        souffle: 6500,
        amplitude: 0.6,
      },
    ],
  },

  {
    id: 'ennui',
    nom: 'Ennui',
    accroche: "Je m'ennuie",
    teinte: colors.ambre,
    mecanisme:
      "La tête cherche quelque chose à faire et ne trouve pas. Ce n'est pas un manque de calme, c'est un manque d'occupation. Ralentir la respiration aggrave.",
    apres: "Ta tête a trouvé quelque chose à faire. C'est ce qu'elle demandait.",

    coupeFeu: {
      duree: 6,
      titre: 'Lève-toi. Tout de suite.',
      corps: 'Avant même de lire la suite.',
      teinte: colors.braise,
      souffle: 2000,
      amplitude: 1.3,
    },

    etapes: [
      {
        duree: 36,
        titre: 'Bouge vite, sans réfléchir.',
        corps:
          "Ta tête cherche à s'occuper. Secoue tes mains comme pour les sécher. Monte sur la pointe des pieds, puis redescends.",
        teinte: colors.braise,
        souffle: 1500,
        amplitude: 1.3,
      },
      {
        duree: 26,
        titre: 'Maintenant, un petit jeu.',
        corps:
          'Trouve trois choses autour de toi qui ont exactement la même couleur. Pas presque la même. La même.',
        teinte: colors.ambre,
        souffle: 4000,
        amplitude: 0.9,
      },
      {
        duree: 14,
        titre: 'Respire normalement.',
        corps: "Ta tête a eu ce qu'elle voulait : quelque chose à faire.",
        teinte: colors.sauge,
        souffle: 5500,
        amplitude: 0.7,
      },
      {
        duree: 14,
        titre: "Ton envie, c'était de l'énergie sans rien à faire avec.",
        corps: 'Regarde si elle est encore là.',
        teinte: colors.sauge,
        souffle: 7000,
        amplitude: 0.5,
      },
    ],
  },

  {
    id: 'colere',
    nom: 'Colère',
    accroche: 'Je suis énervé',
    teinte: colors.braise,
    mecanisme:
      "Le corps est monté très haut et la tête tourne en boucle. Crier ou taper entretient la colère au lieu de la faire partir. Dans l'exercice des poings, c'est le moment où on lâche qui travaille, pas le serrage.",
    apres: "Ton corps est redescendu. Ce qui t'a énervé est toujours là, par contre.",

    coupeFeu: {
      duree: 8,
      titre: 'Trop haut pour un exercice.',
      corps: "Va mettre de l'eau froide sur tes poignets et ta nuque.",
      teinte: colors.braise,
      souffle: 2200,
      amplitude: 1.3,
    },

    etapes: [
      {
        duree: 40,
        titre: 'Serre les poings, puis lâche tout.',
        corps:
          "Il y a beaucoup d'énergie là-dedans. Tu serres quand le rond rétrécit, tu lâches quand il grossit. C'est le moment où tu lâches qui compte.",
        teinte: colors.braise,
        souffle: 5000,
        amplitude: 1.1,
        guide: {
          cycle: [
            { mot: 'Serre', ouvre: false, duree: 5 },
            { mot: 'Lâche', ouvre: true, duree: 5 },
          ],
        },
      },
      {
        duree: 36,
        titre: "Souffle plus longtemps que tu ne prends l'air.",
        corps: 'Sans forcer, sans bruit. Suis le rond, il compte pour toi.',
        teinte: colors.ambre,
        souffle: 7000,
        amplitude: 0.9,
        guide: {
          cycle: [
            { mot: "Prends l'air", ouvre: true, duree: 4 },
            { mot: 'Souffle', ouvre: false, duree: 8 },
          ],
        },
      },
      {
        duree: 14,
        titre: 'Laisse tes bras pendre. Épaules basses.',
        corps:
          "Tu es peut-être encore en colère. Mais tu n'as pas eu besoin d'une cigarette.",
        teinte: colors.sauge,
        souffle: 6500,
        amplitude: 0.6,
      },
    ],
  },

  {
    id: 'vide',
    nom: 'Vide',
    accroche: 'Je ne sens rien',
    teinte: colors.cendre,
    mecanisme:
      "Le corps s'est mis à distance. Le secouer ne marche pas. Il faut refaire sentir, par le contact et par un regard lent autour de soi.",
    apres: "Tu t'es un peu rapproché de toi. On ne demandait pas plus.",

    coupeFeu: {
      duree: 8,
      titre: 'Commence tout petit.',
      corps: 'Pose tes deux pieds bien à plat par terre. Appuie.',
      teinte: colors.cendre,
      souffle: 8000,
      amplitude: 0.35,
    },

    etapes: [
      {
        duree: 38,
        titre: "Mets une main sur ton cœur et l'autre sur ton ventre.",
        corps:
          "Ton corps s'est éloigné de toi. Laisse tes mains là. Sens leur chaleur à travers tes vêtements.",
        teinte: colors.ambre,
        souffle: 8000,
        amplitude: 0.5,
      },
      {
        duree: 32,
        titre: 'Tourne la tête très lentement.',
        corps:
          "Laisse tes yeux s'arrêter où ils veulent. Dis le nom de quatre choses que tu vois, tout bas ou dans ta tête.",
        teinte: colors.ambre,
        souffle: 7000,
        amplitude: 0.6,
      },
      {
        duree: 20,
        titre: 'Tu es là, dans cette pièce, à cette heure.',
        corps: "Le vide n'est pas parti. Mais tu es un peu moins loin.",
        teinte: colors.sauge,
        souffle: 7500,
        amplitude: 0.5,
      },
    ],
  },

  {
    id: 'sociale',
    nom: 'Les autres',
    accroche: 'Je suis avec des gens qui fument',
    teinte: colors.ambre,
    mecanisme:
      "L'endroit et les gens déclenchent le geste. Interdire ne suffit pas : il faut remplacer le geste, avoir une phrase prête, et surtout garder la pause. C'est en s'écartant du groupe qu'on transforme l'arrêt en perte.",
    apres: "La pause a eu lieu. La cigarette, non. C'est elle qui était en trop.",

    coupeFeu: {
      duree: 6,
      titre: "S'il y a un verre d'alcool, pose-le.",
      corps: "C'est ce qui fait craquer le plus vite.",
      teinte: colors.braise,
      souffle: 3500,
      amplitude: 1.1,
    },

    etapes: [
      {
        duree: 30,
        titre: 'Elle te donnait quoi, exactement ?',
        corps:
          "Ce n'est pas ton corps qui réclame, c'est l'endroit et les gens. La pause ? Ta place dans le groupe ? Une raison de sortir ? Les mains occupées ?",
        teinte: colors.ambre,
        souffle: 5000,
        amplitude: 0.9,
      },
      {
        duree: 26,
        titre: 'Occupe tes mains, et reste avec les autres.',
        corps:
          "Tes clés, une bouteille d'eau, tes doigts croisés. Ce que tu venais chercher ici, c'est la pause et les gens. La cigarette était juste l'excuse.",
        teinte: colors.ambre,
        souffle: 5500,
        amplitude: 0.8,
      },
      {
        duree: 20,
        titre: 'Prépare ta phrase, une fois pour toutes.',
        corps:
          "Dis : je ne fume pas. Pas : j'essaie d'arrêter. La première ferme la discussion, la deuxième l'ouvre.",
        teinte: colors.sauge,
        souffle: 6500,
        amplitude: 0.7,
      },
      {
        duree: 14,
        titre: "Ce que tu aimais, ce n'était pas la cigarette.",
        corps: "C'était la pause. Elle est toujours à toi.",
        teinte: colors.sauge,
        souffle: 7500,
        amplitude: 0.5,
      },
    ],
  },

  {
    id: 'automatique',
    nom: 'Habitude',
    accroche: 'Ma main est partie toute seule',
    teinte: colors.cendre,
    mecanisme:
      "Un geste déclenché par un signal, fait sans y penser. L'interrompre ne suffit pas : il faut repérer le signal et préparer une phrase du type si ça, alors ça.",
    apres:
      "Tu as vu ce qui déclenche, et tu as prévu autre chose. C'est comme ça qu'une habitude s'efface.",

    coupeFeu: {
      duree: 6,
      titre: 'Si tu as le paquet en main, pose-le.',
      corps: 'Juste assez loin pour ne pas le reprendre sans y penser.',
      teinte: colors.braise,
      souffle: 2800,
      amplitude: 1,
    },

    etapes: [
      {
        duree: 26,
        titre: 'Ne fais rien du tout.',
        corps:
          "Ta main est partie avant toi. C'est une habitude, pas une envie. Ne bouge pas : il faut un blanc pour la voir arriver.",
        teinte: colors.cendre,
        souffle: 9000,
        amplitude: 0.3,
      },
      {
        duree: 26,
        titre: 'Tu faisais quoi, juste avant ?',
        corps:
          'Tu as posé ton café. Tu as rangé ton téléphone. Tu as fermé la portière. Le geste arrive toujours après quelque chose.',
        teinte: colors.ambre,
        souffle: 6000,
        amplitude: 0.7,
      },
      {
        duree: 26,
        titre: 'Maintenant, dis cette phrase.',
        corps:
          "La prochaine fois que ça arrive, je fais ceci. Dis-la en entier, avec tes vrais mots. C'est cette phrase-là qui marche, pas les bonnes résolutions.",
        teinte: colors.ambre,
        souffle: 5000,
        amplitude: 0.9,
      },
      {
        duree: 12,
        titre: "L'habitude est coupée une fois.",
        corps: "Il faudra recommencer. C'est comme ça qu'elle s'efface.",
        teinte: colors.sauge,
        souffle: 7000,
        amplitude: 0.5,
      },
    ],
  },

  {
    id: 'epuisement',
    nom: 'Fatigue',
    accroche: 'Je suis trop fatigué',
    teinte: colors.cendre,
    mecanisme:
      "Ce n'est pas le manque, c'est la réserve d'énergie qui est vide. Un protocole exigeant aggraverait ce qu'il prétend soigner. Celui-ci demande le moins possible, et c'est voulu.",
    apres: "Tu n'as rien eu à te retenir de faire. C'était tout le but.",

    coupeFeu: {
      duree: 10,
      titre: "Tu n'as même pas à choisir.",
      corps: 'Pose ton téléphone sur tes genoux et ne le tiens plus. Regarde la braise.',
      teinte: colors.cendre,
      souffle: 9000,
      amplitude: 0.25,
    },

    etapes: [
      {
        duree: 44,
        titre: 'Ne fais rien de plus que respirer.',
        corps:
          "Tu n'as pas craqué, tu es vide. Ce n'est pas pareil. Pas d'exercice, pas de comptage. Laisse l'air entrer et sortir comme il veut.",
        teinte: colors.cendre,
        souffle: 8000,
        amplitude: 0.4,
      },
      {
        duree: 28,
        titre: 'Assieds-toi, ou appuie-toi quelque part.',
        corps:
          "Ton corps se fatigue moins quand quelque chose le porte. C'est tout ce qu'on te demande.",
        teinte: colors.ambre,
        souffle: 8000,
        amplitude: 0.45,
      },
      {
        duree: 18,
        titre: "Ton envie, c'était une demande d'énergie.",
        corps: "Tu n'en trouveras pas ici. Et elle passera quand même.",
        teinte: colors.sauge,
        souffle: 7500,
        amplitude: 0.4,
      },
    ],
  },

  {
    id: 'plaisir',
    nom: 'Plaisir',
    accroche: 'Là, tout de suite, je me sens bien',
    teinte: colors.sauge,
    // Le seul protocole où l'envie n'arrive pas dans une difficulté. La
    // cigarette ne crée pas ce plaisir : elle s'y est accrochée. Un petit
    // manque commence dans le bon moment, la cigarette le soulage, et ce
    // soulagement se confond avec le plaisir. Le levier n'est donc pas de
    // faire redescendre quoi que ce soit (ce serait casser le moment) mais
    // de séparer le plaisir de la cigarette et de voir qu'il tient sans elle.
    // Ni guide respiratoire ni coupe-feu : il n'y a rien à faire chuter, et
    // imposer un rythme reviendrait à interrompre un moment de calme.
    mecanisme:
      "Association apprise entre un moment agréable et la cigarette. Ce n'est pas un manque à combler ni une émotion à décharger. On ne casse rien, on sépare le plaisir de la cigarette et on constate que le moment tient tout seul.",
    apres: "Le bon moment a tenu tout seul. La cigarette n'y était pour rien.",

    etapes: [
      {
        duree: 22,
        titre: 'Regarde ce qui est bon, là.',
        corps:
          "Cette envie n'est pas un manque, tu te sens bien. Alors ne bouge pas. Trouve ce qui rend ce moment agréable : la chaleur, le calme, le goût de ton café.",
        teinte: colors.ambre,
        souffle: 7000,
        amplitude: 0.6,
      },
      {
        duree: 24,
        titre: 'Reste dedans, sans rien allumer.',
        corps:
          "Prends ton temps, le moment est à toi. La cigarette n'y ajoute rien. Elle s'est juste mise au milieu.",
        teinte: colors.sauge,
        souffle: 7500,
        amplitude: 0.55,
      },
      {
        duree: 24,
        titre: 'Ce moment était bon avant elle.',
        corps:
          "La cigarette n'a pas rendu ça agréable, c'était déjà là. Elle a juste appris à venir se poser à ce moment-là.",
        teinte: colors.sauge,
        souffle: 8000,
        amplitude: 0.5,
      },
      {
        duree: 20,
        titre: 'Il est toujours là.',
        corps: "Toujours aussi bon. Et tu ne l'as pas coupé pour aller fumer.",
        teinte: colors.sauge,
        souffle: 8000,
        amplitude: 0.5,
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
 *
 * Au-delà du seuil, le coupe-feu se place devant et le dernier pas est
 * rogné d'autant. On préfère raccourcir la phrase de clôture plutôt que
 * l'exercice lui-même, et le total reste à 90 secondes par construction.
 */
export function protocolePour(emotion, intensite) {
  if (!emotion.coupeFeu || !intensite || intensite < SEUIL_INTENSE) {
    return emotion.etapes;
  }

  const dernier = emotion.etapes[emotion.etapes.length - 1];
  const rogne = { ...dernier, duree: dernier.duree - emotion.coupeFeu.duree };

  return [emotion.coupeFeu, ...emotion.etapes.slice(0, -1), rogne];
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

/**
 * Où en est le guide d'un pas, à une seconde donnée depuis son début.
 *
 * Renvoie le mot à afficher, le nombre de secondes qui restent dans la phase
 * en cours, et le numéro de la répétition. Personne ne devrait avoir à
 * compter ses respirations tout seul pendant qu'il essaie de ne pas fumer.
 */
export function guidageA(etape, secondeDansEtape) {
  const cycle = etape.guide?.cycle;
  if (!cycle || cycle.length === 0) return null;

  const dureeCycle = cycle.reduce((somme, phase) => somme + phase.duree, 0);
  if (dureeCycle <= 0) return null;

  const repetitions = Math.max(1, Math.floor(etape.duree / dureeCycle));
  const ecoule = Math.max(0, Math.min(secondeDansEtape, etape.duree));
  const numero = Math.min(repetitions, Math.floor(ecoule / dureeCycle) + 1);

  let position = ecoule % dureeCycle;
  for (let index = 0; index < cycle.length; index += 1) {
    const phase = cycle[index];
    if (position < phase.duree) {
      return {
        mot: phase.mot,
        ouvre: phase.ouvre,
        duree: phase.duree,
        reste: Math.max(1, Math.ceil(phase.duree - position)),
        numero,
        repetitions,
        cle: `${numero}-${index}`,
      };
    }
    position -= phase.duree;
  }

  return null;
}

if (__DEV__) {
  /** Le dernier pas doit rester lisible une fois rogné par le coupe-feu. */
  const RESTE_MINIMUM = 4;

  EMOTIONS.forEach((emotion) => {
    [
      ['normale', emotion.etapes],
      ['intense', protocolePour(emotion, SEUIL_INTENSE)],
    ].forEach(([variante, etapes]) => {
      const total = etapes.reduce((somme, etape) => somme + etape.duree, 0);
      if (total !== DUREE_PROTOCOLE) {
        console.warn(
          `Protocole ${emotion.nom} (${variante}) : ${total}s au lieu de ${DUREE_PROTOCOLE}s.`
        );
      }
    });

    // Aucun pas d'ouverture : le premier pas doit être un geste, pas une
    // explication. On le vérifie par sa durée, un pas très court ne pouvant
    // rien contenir d'autre qu'une phrase à lire.
    const premier = emotion.etapes[0];
    if (premier.duree < 20) {
      console.warn(
        `Protocole ${emotion.nom} : le premier pas ne dure que ${premier.duree}s. ` +
          `L'exercice doit commencer à la première seconde, pas après une introduction.`
      );
    }

    const dernier = emotion.etapes[emotion.etapes.length - 1];
    if (emotion.coupeFeu) {
      const reste = dernier.duree - emotion.coupeFeu.duree;
      if (reste < RESTE_MINIMUM) {
        console.warn(
          `Protocole ${emotion.nom} : rogné par le coupe-feu, le dernier pas ` +
            `ne dure plus que ${reste}s.`
        );
      }
      if (dernier.guide) {
        console.warn(
          `Protocole ${emotion.nom} : le dernier pas porte un guide et sera ` +
            `rogné par le coupe-feu, ce qui couperait une répétition.`
        );
      }
    }

    // Un cycle qui ne divise pas la durée du pas coupe la dernière
    // répétition au milieu, ce qui est exactement ce qu'on veut éviter.
    [emotion.coupeFeu, ...emotion.etapes].filter(Boolean).forEach((etape) => {
      const cycle = etape.guide?.cycle;
      if (!cycle) return;
      const dureeCycle = cycle.reduce((somme, phase) => somme + phase.duree, 0);
      if (etape.duree % dureeCycle !== 0) {
        console.warn(
          `Protocole ${emotion.nom}, pas « ${etape.titre} » : cycle de ${dureeCycle}s ` +
            `dans un pas de ${etape.duree}s, la dernière répétition sera coupée.`
        );
      }
    });
  });
}
