import { EMOTIONS, trouverEmotion } from './protocols';
import { colors } from './theme';

/**
 * La cartographie des envies, phase 2.
 *
 * LA RÈGLE QUI GOUVERNE TOUT LE FICHIER.
 * Avec dix envies, on peut sortir « 80 % de tes dimanches sont du vide » à
 * partir de quatre points. C'est du bruit présenté comme une vérité, et pour
 * une app qui dit toujours quand ça ne marche pas, ce serait la pire des
 * trahisons. Trois garde-fous, appliqués partout :
 *
 *   rien ne s'affiche en dessous de MINIMUM_ANALYSE envies ;
 *   aucun constat ne sort d'une case qui compte moins de MINIMUM_CASE ;
 *   chaque constat dit sur combien d'observations il repose.
 *
 * On préfère ne rien dire à dire quelque chose de faux sur quelqu'un.
 *
 * CE QUE L'APP NE PEUT PAS SAVOIR.
 * Le dossier de vision parle de croiser sommeil, cycle et charge de stress.
 * L'app n'a accès à aucun des trois : ni capteur, ni serveur, ni permission.
 * La météo se fonde donc uniquement sur l'historique de la personne, ce qui
 * est moins riche mais entièrement vrai.
 */

/** En dessous, on n'affiche aucune analyse. */
export const MINIMUM_ANALYSE = 8;

/** Une case qui compte moins que ça ne produit jamais de constat. */
export const MINIMUM_CASE = 3;

export const MOMENTS = [
  { id: 'matin', nom: 'le matin', de: 5, a: 12 },
  { id: 'apresmidi', nom: "l'après-midi", de: 12, a: 18 },
  { id: 'soir', nom: 'le soir', de: 18, a: 23 },
  { id: 'nuit', nom: 'la nuit', de: 23, a: 5 },
];

export const JOURS = [
  { id: 0, nom: 'dimanche' },
  { id: 1, nom: 'lundi' },
  { id: 2, nom: 'mardi' },
  { id: 3, nom: 'mercredi' },
  { id: 4, nom: 'jeudi' },
  { id: 5, nom: 'vendredi' },
  { id: 6, nom: 'samedi' },
];

export function momentDe(date) {
  const heure = date.getHours();
  return (
    MOMENTS.find((m) => (m.de < m.a ? heure >= m.de && heure < m.a : heure >= m.de || heure < m.a))
      ?.id ?? 'soir'
  );
}

function compter(liste, cle) {
  const compte = new Map();
  liste.forEach((element) => {
    const valeur = cle(element);
    compte.set(valeur, (compte.get(valeur) ?? 0) + 1);
  });
  return compte;
}

function dominant(compte, total) {
  let meilleur = null;
  compte.forEach((effectif, valeur) => {
    if (!meilleur || effectif > meilleur.effectif) meilleur = { valeur, effectif };
  });
  if (!meilleur) return null;
  return { ...meilleur, part: total > 0 ? meilleur.effectif / total : 0 };
}

/**
 * Un mot pour dire la force d'une tendance, ou null quand il n'y a rien à
 * dire. On ne parle jamais de tendance sous MINIMUM_CASE observations.
 */
function force(part, effectif) {
  if (effectif < MINIMUM_CASE) return null;
  if (part >= 0.5) return 'surtout';
  if (part >= 0.34) return 'plutôt';
  return null;
}

export function analyserEnvies(envies, maintenant = Date.now()) {
  const utiles = (envies ?? []).filter((envie) => envie.quand && envie.emotion && !envie.preventif);

  const total = utiles.length;
  const manquantes = Math.max(0, MINIMUM_ANALYSE - total);

  const repartitionMoment = MOMENTS.map((moment) => ({
    ...moment,
    effectif: utiles.filter((e) => momentDe(new Date(e.quand)) === moment.id).length,
  }));

  const repartitionJour = JOURS.map((jour) => ({
    ...jour,
    effectif: utiles.filter((e) => new Date(e.quand).getDay() === jour.id).length,
  }));

  const repartitionCause = EMOTIONS.map((emotion) => ({
    id: emotion.id,
    nom: emotion.nom,
    teinte: emotion.teinte,
    effectif: utiles.filter((e) => e.emotion === emotion.id).length,
  }))
    .filter((c) => c.effectif > 0)
    .sort((a, b) => b.effectif - a.effectif);

  const efficacite = EMOTIONS.map((emotion) => {
    const mesurees = utiles.filter(
      (e) =>
        e.emotion === emotion.id &&
        e.dechargeTerminee &&
        Number.isFinite(e.avant) &&
        Number.isFinite(e.apres)
    );
    if (mesurees.length < MINIMUM_CASE) return null;
    const baisse =
      mesurees.reduce((somme, e) => somme + (e.avant - e.apres), 0) / mesurees.length;
    return { id: emotion.id, nom: emotion.nom, teinte: emotion.teinte, baisse, effectif: mesurees.length };
  })
    .filter(Boolean)
    .sort((a, b) => b.baisse - a.baisse);

  return {
    total,
    assezDeDonnees: total >= MINIMUM_ANALYSE,
    manquantes,
    repartitionMoment,
    repartitionJour,
    repartitionCause,
    efficacite,
    constats: total >= MINIMUM_ANALYSE ? construireConstats(utiles, total) : [],
  };
}

function construireConstats(utiles, total) {
  const constats = [];

  // Le moment de la journée
  const parMoment = dominant(compter(utiles, (e) => momentDe(new Date(e.quand))), total);
  const forceMoment = parMoment ? force(parMoment.part, parMoment.effectif) : null;
  if (forceMoment) {
    const moment = MOMENTS.find((m) => m.id === parMoment.valeur);
    constats.push({
      id: 'moment',
      titre: `Tes envies arrivent ${forceMoment} ${moment.nom}.`,
      detail: `${parMoment.effectif} fois sur ${total}.`,
      teinte: colors.ambre,
    });
  }

  // Le jour de la semaine
  const parJour = dominant(compter(utiles, (e) => new Date(e.quand).getDay()), total);
  if (parJour && parJour.effectif >= MINIMUM_CASE && parJour.part >= 0.25) {
    const jour = JOURS.find((j) => j.id === parJour.valeur);
    constats.push({
      id: 'jour',
      titre: `Le ${jour.nom} est ton jour le plus chargé.`,
      detail: `${parJour.effectif} envies sur ${total}.`,
      teinte: colors.ambre,
    });
  }

  // La cause la plus fréquente
  const parCause = dominant(compter(utiles, (e) => e.emotion), total);
  const forceCause = parCause ? force(parCause.part, parCause.effectif) : null;
  if (forceCause) {
    const emotion = trouverEmotion(parCause.valeur);
    constats.push({
      id: 'cause',
      titre: `Ce qui revient le plus souvent chez toi : ${emotion.nom.toLowerCase()}.`,
      detail: `${parCause.effectif} fois sur ${total}.`,
      teinte: emotion.teinte,
    });
  }

  // Le croisement jour et cause, le constat que personne ne voit tout seul.
  // Il demande plus de matière que les autres, parce qu'il découpe deux fois.
  if (parJour && parJour.effectif >= 4) {
    const duJour = utiles.filter((e) => new Date(e.quand).getDay() === parJour.valeur);
    const causeDuJour = dominant(compter(duJour, (e) => e.emotion), duJour.length);
    if (causeDuJour && causeDuJour.effectif >= MINIMUM_CASE && causeDuJour.part >= 0.5) {
      const jour = JOURS.find((j) => j.id === parJour.valeur);
      const emotion = trouverEmotion(causeDuJour.valeur);

      // Le contraste n'a de sens que si la cause du jour diffère de la cause
      // habituelle. C'est là qu'est l'information : ce jour-là, ce n'est pas
      // ce que tu crois.
      const habituelle =
        parCause && parCause.valeur !== causeDuJour.valeur
          ? trouverEmotion(parCause.valeur)
          : null;

      constats.push({
        id: 'jour-cause',
        titre: habituelle
          ? `Le ${jour.nom}, c'est ${emotion.nom.toLowerCase()}, pas ${habituelle.nom.toLowerCase()}.`
          : `Le ${jour.nom}, c'est presque toujours ${emotion.nom.toLowerCase()}.`,
        detail: `${causeDuJour.effectif} de tes ${duJour.length} envies du ${jour.nom}.`,
        teinte: emotion.teinte,
      });
    }
  }

  return constats;
}

/**
 * La météo du manque.
 *
 * Uniquement à partir de l'historique : l'app n'a ni le sommeil, ni le
 * cycle, ni la charge de stress. Elle dit seulement, quand c'est vrai, que
 * le jour en cours est un jour difficile chez cette personne.
 */
export function meteoDuJour(envies, maintenant = Date.now()) {
  const analyse = analyserEnvies(envies, maintenant);
  if (!analyse.assezDeDonnees) return null;

  const aujourdhui = new Date(maintenant).getDay();
  const duJour = (envies ?? []).filter(
    (e) => e.quand && e.emotion && !e.preventif && new Date(e.quand).getDay() === aujourdhui
  );

  if (duJour.length < MINIMUM_CASE) return null;

  // Le jour compte-t-il vraiment plus que la moyenne des sept ?
  const moyenne = analyse.total / 7;
  if (duJour.length < moyenne * 1.4) return null;

  const jour = JOURS.find((j) => j.id === aujourdhui);
  const cause = dominant(compter(duJour, (e) => e.emotion), duJour.length);
  const emotion = cause ? trouverEmotion(cause.valeur) : null;
  const causeSure = cause && cause.effectif >= MINIMUM_CASE && cause.part >= 0.5 ? emotion : null;

  const parMoment = dominant(compter(duJour, (e) => momentDe(new Date(e.quand))), duJour.length);
  const moment =
    parMoment && parMoment.effectif >= MINIMUM_CASE && parMoment.part >= 0.5
      ? MOMENTS.find((m) => m.id === parMoment.valeur)
      : null;

  return {
    jour,
    moment,
    cause: causeSure,
    effectif: duJour.length,
    total: analyse.total,
  };
}

/** La phrase de la météo, en une ligne. */
export function phraseMeteo(meteo) {
  if (!meteo) return null;
  const quand = meteo.moment ? `${meteo.jour.nom}, ${meteo.moment.nom}` : `${meteo.jour.nom}`;
  const base = `On est ${quand}. C'est un moment où tes envies reviennent souvent.`;
  if (!meteo.cause) return base;
  return `${base} Le plus souvent, c'est ${meteo.cause.nom.toLowerCase()}.`;
}
