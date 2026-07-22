/**
 * L'entretien de motivation, phase 0.
 *
 * POURQUOI IL EXISTE.
 * Gérer les envies ne répond pas à la question de fond : pourquoi cette
 * personne veut vraiment arrêter. Sans réponse précise, elle tient trois
 * semaines sur la volonté puis cède au premier vrai coup dur.
 *
 * POURQUOI CE N'EST PAS UN QUESTIONNAIRE.
 * Une case à cocher santé, argent ou famille ne produit que la réponse de
 * surface, et la réponse de surface ne tient pas. « Je veux être en forme »
 * ne pèse rien. « Je veux pouvoir monter les escaliers avec ma fille sans
 * m'arrêter au premier palier » pèse, parce que c'est une scène.
 *
 * COMMENT ON CREUSE SANS COMPRENDRE.
 * L'app ne lit pas ce qui est écrit, elle n'a ni serveur ni modèle de
 * langage. Elle n'en a pas besoin : les relances sont volontairement
 * génériques, et c'est précisément ce qui les rend efficaces. « Et qu'est-ce
 * que ça changerait, concrètement ? » fonctionne quelle que soit la réponse
 * qui précède. On descend d'un cran à chaque question, de la raison générale
 * vers une scène précise, puis vers une seule phrase.
 *
 * RÈGLE DE TON.
 * Aucune question n'est obligatoire, aucune réponse n'est jugée, et on peut
 * partir à n'importe quel moment. Quelqu'un qui installe l'app en pleine
 * envie ne doit pas être retenu par un entretien.
 */

/** Après ce délai, on propose une seule fois de revoir sa motivation. */
export const DELAI_REVISION_JOURS = 30;

export const QUESTIONS = [
  {
    id: 'raison',
    titre: 'Pourquoi tu veux arrêter ?',
    aide: "Écris ce qui te vient, même si ça te paraît banal. On creusera après.",
    exemple: 'Pour ma santé, pour mes enfants, pour ne plus être dépendant...',
  },
  {
    id: 'changement',
    titre: 'Et qu\'est-ce que ça changerait, concrètement ?',
    aide: "Pas l'idée générale. Un moment précis de ta vie qui serait différent.",
    exemple: "Je pourrais courir sans être essoufflé au bout de deux minutes...",
  },
  {
    id: 'scene',
    titre: 'Raconte ce moment comme s\'il était déjà là.',
    aide: 'Tu es où ? Tu fais quoi ? Il y a qui avec toi ?',
    exemple: "Je suis au parc avec ma fille, on court, je ne m'arrête pas...",
  },
  {
    id: 'phrase',
    titre: 'Garde une phrase, une seule.',
    aide: "Celle que tu voudrais relire un soir difficile. C'est elle qui reviendra dans l'app.",
    exemple: '',
    // On propose la réponse précédente, pour tailler dedans plutôt que de
    // repartir d'une page blanche.
    prerempliDepuis: 'scene',
  },
];

/** La motivation vide, avant tout entretien. */
export const MOTIVATION_VIDE = {
  phrase: '',
  reponses: {},
  creeLe: null,
  precedentes: [],
};

export function aUneMotivation(motivation) {
  return Boolean(motivation?.phrase?.trim());
}

/**
 * Faut-il proposer de revoir sa motivation ?
 * Une seule fois, passé le délai, et jamais si elle vient d'être écrite.
 */
export function revisionProposable(motivation, maintenant = Date.now()) {
  if (!aUneMotivation(motivation)) return false;
  if (motivation.revisionProposee) return false;

  const depuis = motivation.creeLe ? new Date(motivation.creeLe).getTime() : null;
  if (!depuis) return false;

  const jours = (maintenant - depuis) / (1000 * 60 * 60 * 24);
  return jours >= DELAI_REVISION_JOURS;
}

/** Combien de temps la phrase actuelle tient déjà. */
export function ageDeLaMotivation(motivation, maintenant = Date.now()) {
  if (!motivation?.creeLe) return null;
  const jours = Math.floor(
    (maintenant - new Date(motivation.creeLe).getTime()) / (1000 * 60 * 60 * 24)
  );
  return Math.max(0, jours);
}

/**
 * Construit la motivation à enregistrer, en archivant la précédente.
 * On n'écrase jamais : ce qui poussait quelqu'un au jour 1 reste une trace
 * utile même quand ce n'est plus ce qui le porte.
 */
export function composerMotivation(reponses, ancienne = MOTIVATION_VIDE) {
  const phrase = (reponses.phrase ?? '').trim();
  const precedentes = [...(ancienne.precedentes ?? [])];

  if (aUneMotivation(ancienne)) {
    precedentes.unshift({
      phrase: ancienne.phrase,
      creeLe: ancienne.creeLe,
      remplaceeLe: new Date().toISOString(),
    });
  }

  return {
    phrase,
    reponses,
    creeLe: new Date().toISOString(),
    precedentes,
    revisionProposee: false,
  };
}
