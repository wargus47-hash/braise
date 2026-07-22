/**
 * Ce que les envies traversées disent, avec les chiffres de la personne.
 *
 * L'app relève une intensité avant et après chaque exercice depuis le
 * premier jour, et n'en faisait rien à part une phrase sur l'écran de fin.
 * C'est pourtant la seule preuve non discutable que le protocole agit, et
 * elle a l'avantage d'être la sienne et pas une moyenne de brochure.
 *
 * Règle de fond : on ne farde jamais le résultat. Si la moyenne ne baisse
 * pas, on le dit, et on propose autre chose.
 */

/** En dessous, un écart moyen ne veut rien dire. */
const MINIMUM = 3;

/** Au-delà, on ne regarde plus : le passé lointain n'informe pas le présent. */
const FENETRE = 10;

export function bilanDesEnvies(envies) {
  // Les séances préventives n'ont pas d'intensité de départ : elles ne
  // peuvent ni nourrir une moyenne ni compter comme une envie traversée,
  // puisqu'il n'y avait pas d'envie.
  const utilisables = (envies ?? []).filter(
    (envie) =>
      envie.dechargeTerminee &&
      !envie.preventif &&
      Number.isFinite(envie.avant) &&
      Number.isFinite(envie.apres)
  );

  const traversees = (envies ?? []).filter(
    (envie) => envie.dechargeTerminee && !envie.preventif
  ).length;

  const preventives = (envies ?? []).filter(
    (envie) => envie.dechargeTerminee && envie.preventif
  ).length;
  const retenues = utilisables.slice(0, FENETRE);

  if (retenues.length < MINIMUM) {
    return {
      traversees,
      preventives,
      mesurees: retenues.length,
      assezDeDonnees: false,
      baisse: null,
    };
  }

  const somme = retenues.reduce((total, envie) => total + (envie.avant - envie.apres), 0);
  const baisse = somme / retenues.length;

  return {
    traversees,
    preventives,
    mesurees: retenues.length,
    assezDeDonnees: true,
    baisse,
    // Arrondi à un cran, parce que l'échelle n'en compte que cinq et qu'une
    // décimale donnerait une fausse impression de précision.
    baisseArrondie: Math.round(baisse),
  };
}

/** La phrase à afficher, ou null quand il n'y a rien d'honnête à dire. */
export function phraseDuBilan(bilan) {
  if (!bilan.assezDeDonnees) return null;

  const { baisseArrondie, mesurees } = bilan;
  const surTes = `Sur tes ${mesurees} dernières envies`;

  if (baisseArrondie >= 2) {
    return `${surTes}, l'envie a baissé de ${baisseArrondie} crans en moyenne pendant les 90 secondes.`;
  }
  if (baisseArrondie === 1) {
    return `${surTes}, l'envie a baissé d'un cran en moyenne pendant les 90 secondes.`;
  }
  if (bilan.baisse > 0) {
    return `${surTes}, l'envie baisse un peu à chaque fois. C'est petit, mais ça va dans le bon sens.`;
  }
  if (baisseArrondie === 0) {
    return `${surTes}, l'envie ne baisse pas vraiment. Essaie de choisir une autre cause la prochaine fois : c'est souvent qu'on n'a pas visé juste.`;
  }
  return `${surTes}, l'envie monte plutôt qu'elle ne descend. Ça arrive quand ce qu'il y a derrière est plus lourd que l'envie elle-même.`;
}
