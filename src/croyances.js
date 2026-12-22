import { colors } from './theme';

/**
 * Le grand monstre.
 *
 * POURQUOI CE FICHIER EXISTE.
 * Braise savait traiter l'envie du moment (le petit monstre, le manque
 * physique). Il ne touchait pas à ce qui fait vraiment rechuter : les
 * croyances. « La cigarette me détend », « elle m'aide à me concentrer »,
 * « j'y arriverai jamais ». Tant que ces phrases tiennent, l'envie revient,
 * parce qu'une part de la personne pense encore perdre quelque chose.
 *
 * Ce fichier démine ces croyances, une par une.
 *
 * CE QU'ON PREND D'ALLEN CARR, ET CE QU'ON LAISSE.
 * On prend sa psychologie, validée par le bon sens et par le recadrage :
 * arrêter n'est pas un sacrifice, et la plupart des « bienfaits » de la
 * cigarette ne sont que le soulagement du manque qu'elle a elle-même créé.
 * Sa méthode est recommandée par le NICE britannique pour le NHS.
 *
 * On LAISSE deux choses, parce que la science les contredit et qu'elles
 * peuvent nuire : Carr nie la dépendance physique (elle est réelle, juste
 * modérée), et il s'oppose aux substituts. Or les substituts augmentent les
 * chances d'arrêt de moitié. Braise ne dira jamais à quelqu'un de lâcher ses
 * patchs. La croyance « aide » ci-dessous corrige explicitement ce point.
 *
 * RÈGLE D'ÉCRITURE : comme partout, phrases courtes, mots de tous les jours,
 * jamais de morale. On ne dit pas « tu as tort de croire ça ». On explique
 * d'où vient l'illusion, puis ce qui est vrai.
 *
 * Un champ `lien` relie la croyance à un protocole, pour pouvoir la faire
 * revenir au bon moment plus tard.
 */

export const CROYANCES = [
  {
    id: 'detente',
    lien: 'stress',
    teinte: colors.braise,
    croyance: 'La cigarette me détend.',
    origine:
      "Entre deux cigarettes, le manque monte doucement et te met sous tension. La suivante le fait taire. Ce soulagement, tu l'appelles détente.",
    verite:
      "La nicotine est un excitant : elle accélère le cœur et serre les vaisseaux. Elle ne te détend pas, elle crée la tension qu'elle vient ensuite calmer. Les études le montrent : le stress des fumeurs baisse après l'arrêt, il ne monte pas.",
    retiens: "Ce que tu prends pour du calme, c'est juste le manque qui s'arrête.",
  },
  {
    id: 'concentration',
    lien: 'ennui',
    teinte: colors.ambre,
    croyance: "Elle m'aide à me concentrer.",
    origine:
      "Quand le manque monte, il te distrait sans que tu t'en rendes compte. La cigarette enlève cette distraction, et tu crois qu'elle t'aide à réfléchir.",
    verite:
      "C'est le manque qui t'empêchait de te concentrer, pas son absence. Le trou de concentration fait partie du sevrage, et il se referme en quelques semaines. Après, ta tête fonctionne au moins aussi bien qu'avant.",
    retiens: "Elle rebouche un trou qu'elle a creusé elle-même.",
  },
  {
    id: 'plaisir',
    lien: 'plaisir',
    teinte: colors.sauge,
    croyance: "C'est un vrai plaisir de fumer.",
    origine:
      "Ta toute première cigarette avait mauvais goût, ton corps l'a rejetée. Le plaisir que tu ressens aujourd'hui, c'est surtout le soulagement du manque, posé sur un bon moment.",
    verite:
      "Ton cerveau mélange deux choses : le bon moment, et l'arrêt du manque. Le bon moment, lui, était déjà là. La cigarette s'y est juste accrochée. Enlève-la, le moment reste bon.",
    retiens: "Le plaisir était là avant elle.",
  },
  {
    id: 'bequille',
    lien: 'vide',
    teinte: colors.braise,
    croyance: "C'est ma béquille dans les moments durs.",
    origine:
      "Dans un moment difficile, tu allumes, le manque s'arrête, tu te sens un peu mieux. Tu crois que la cigarette t'a soutenu.",
    verite:
      "Elle n'a rien réglé du moment dur. Elle a juste ajouté, puis retiré, un petit manque. Le problème qui te pesait est toujours là. La cigarette, c'est le problème déguisé en solution.",
    retiens: "Une fausse amie qui te vend le soulagement d'un mal qu'elle te donne.",
  },
  {
    id: 'volonte',
    lien: null,
    teinte: colors.or,
    croyance: "Arrêter demande une volonté que je n'ai pas.",
    origine:
      "On t'a toujours dit qu'arrêter, c'est se priver et tenir bon. Alors tu attends d'avoir une volonté énorme avant de te lancer.",
    verite:
      "Tu n'as pas besoin de volonté pour arrêter de te faire du mal. Le manque du corps est faible, à peine une gêne. Le vrai poids, c'est de croire que tu perds quelque chose. Quand tu vois que tu ne perds rien, il n'y a plus rien à tenir.",
    retiens: "On ne tient pas bon contre un ennemi qui n'existe pas.",
  },
  {
    id: 'difficile',
    lien: null,
    teinte: colors.ambre,
    croyance: 'Le manque est insupportable.',
    origine:
      "Tu te souviens d'arrêts ratés, pleins de souffrance. Mais cette souffrance venait surtout de te sentir privé, pas de ton corps.",
    verite:
      "Le manque physique de nicotine ressemble à une petite faim qui va et vient. Il est le plus fort les trois premiers jours, puis il s'efface en deux à quatre semaines. Ce qui dure, ce n'est pas le corps, c'est la tête qui réclame.",
    retiens: "Le corps lâche vite. C'est la croyance qui s'accroche.",
  },
  {
    id: 'une-seule',
    lien: null,
    teinte: colors.braise,
    croyance: "Une seule, de temps en temps, ne fait rien.",
    origine:
      "Quand tu es libre depuis un moment, une cigarette semble sans danger. C'est exactement là qu'est le piège.",
    verite:
      "Une seule réveille le petit monstre endormi, et tout repart. Le « fumeur occasionnel » tranquille n'existe pas : il y a des gens qui luttent sans arrêt contre la deuxième. Une, c'est le début d'un paquet.",
    retiens: "Il n'y a pas de « juste une ». Il n'y a que la première.",
  },
  {
    id: 'identite',
    lien: 'sociale',
    teinte: colors.sauge,
    croyance: 'Fumer fait partie de qui je suis.',
    origine:
      "Tu fumes depuis si longtemps que tu ne te vois plus sans. La cigarette s'est collée à ton image.",
    verite:
      "Tu n'es pas né fumeur. C'est une habitude qui s'est installée, pas une part de toi. Dis « je ne fume pas » plutôt que « j'essaie d'arrêter » : la première phrase ferme la question, la seconde la laisse ouverte.",
    retiens: "Tu n'es pas un fumeur. Tu es quelqu'un qui a fumé.",
  },
  {
    id: 'rechute',
    lien: null,
    teinte: colors.sauge,
    croyance: "J'ai déjà rechuté, donc je n'y arriverai pas.",
    origine:
      "Chaque arrêt raté ressemble à une preuve que tu n'en es pas capable. Mais ce n'est pas ce que ça veut dire.",
    verite:
      "La plupart des gens qui ont arrêté pour de bon ont rechuté plusieurs fois avant. Ce n'est pas un échec, c'est le chemin normal. Chaque tentative t'apprend ce qui t'a fait craquer, et te rapproche.",
    retiens: "Rechuter n'est pas échouer. C'est s'entraîner.",
  },
  {
    id: 'aide',
    lien: null,
    teinte: colors.or,
    croyance: "Les patchs, les gommes, c'est tricher ou ça ne marche pas.",
    origine:
      "Certains pensent qu'arrêter « à la dure » est la seule vraie façon. D'autres croient que les substituts sont inutiles. Les deux se trompent.",
    verite:
      "Les substituts ne sont pas de la triche, et ils augmentent tes chances d'arrêt de moitié. Ils calment le manque du corps pendant que ta tête se libère de la cigarette. Si une aide te sert, prends-la. Le but, c'est d'être libre, pas de l'être « à la dure ».",
    retiens: "Ce qui t'aide à être libre n'est jamais de la triche.",
  },
];

/** Le sceau du jour, pour ne changer la vérité du jour qu'une fois par jour. */
function jourSceau(maintenant) {
  return new Date(maintenant).toISOString().slice(0, 10);
}

/**
 * La vérité du jour. Elle tourne : une nouvelle chaque jour, dans l'ordre,
 * donc on voit toutes les croyances avant d'en revoir une.
 *
 * Renvoie la croyance choisie, l'état à persister, et si cet état a changé
 * (pour n'écrire sur le disque que les jours où c'est utile).
 */
export function croyanceDuJour(etat, maintenant = Date.now()) {
  const jour = jourSceau(maintenant);
  const index = etat?.index ?? -1;

  if (etat?.jour === jour && index >= 0) {
    return { croyance: CROYANCES[index % CROYANCES.length], etat, change: false };
  }

  const suivant = (index + 1) % CROYANCES.length;
  const etatSuivant = { ...etat, jour, index: suivant, lues: etat?.lues ?? [] };
  return { croyance: CROYANCES[suivant], etat: etatSuivant, change: true };
}

/** Marque une croyance comme lue, sans doublon. */
export function marquerLue(etat, id) {
  const lues = etat?.lues ?? [];
  if (lues.includes(id)) return etat;
  return { ...etat, lues: [...lues, id] };
}

/** Combien de croyances ont été lues au moins une fois. */
export function nombreLues(etat) {
  return etat?.lues?.length ?? 0;
}

export function toutesLues(etat) {
  return nombreLues(etat) >= CROYANCES.length;
}

/** Trouve la croyance qui démonte ce que ce protocole vient de traiter. */
export function croyancePourEmotion(emotionId) {
  return CROYANCES.find((c) => c.lien === emotionId) ?? null;
}
