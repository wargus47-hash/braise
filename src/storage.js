import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOTIVATION_VIDE } from './motivation';

/**
 * Stockage local. Tout reste sur l'appareil pour cette phase, aucune donnée
 * ne sort. Les clés sont versionnées pour pouvoir migrer sans rien perdre le
 * jour où on branchera une synchronisation.
 */

const CLE_PROFIL = 'braise:v1:profil';
const CLE_ENVIES = 'braise:v1:envies';
const CLE_RECHUTES = 'braise:v1:rechutes';
const CLE_REGLAGES = 'braise:v1:reglages';
const CLE_MOTIVATION = 'braise:v1:motivation';
const CLE_CROYANCES = 'braise:v1:croyances';

/** L'état de la vérité du jour : quel jour, quel index, lesquelles sont lues. */
const CROYANCES_VIDE = { jour: null, index: -1, lues: [] };

/** Combien de temps on peut revenir sur une rechute déclarée. */
export const DELAI_ANNULATION_MS = 60 * 60 * 1000;

const ETAT_VIDE = {
  profil: null, // { dateArret: ISO, creeLe: ISO }
  envies: [],
  rechutes: [],
  reglages: { son: false }, // le son est coupé par défaut, voir src/signal.js
  motivation: MOTIVATION_VIDE,
  croyances: CROYANCES_VIDE,
};

async function lireJSON(cle, defaut) {
  try {
    const brut = await AsyncStorage.getItem(cle);
    if (!brut) return defaut;
    return JSON.parse(brut);
  } catch (erreur) {
    console.warn(`Braise : lecture impossible de ${cle}`, erreur);
    return defaut;
  }
}

async function ecrireJSON(cle, valeur) {
  try {
    await AsyncStorage.setItem(cle, JSON.stringify(valeur));
  } catch (erreur) {
    console.warn(`Braise : écriture impossible de ${cle}`, erreur);
  }
}

/** Tout l'état persistant, en une lecture. */
export async function chargerEtat() {
  const [profil, envies, rechutes, reglages, motivation, croyances] = await Promise.all([
    lireJSON(CLE_PROFIL, ETAT_VIDE.profil),
    lireJSON(CLE_ENVIES, ETAT_VIDE.envies),
    lireJSON(CLE_RECHUTES, ETAT_VIDE.rechutes),
    lireJSON(CLE_REGLAGES, ETAT_VIDE.reglages),
    lireJSON(CLE_MOTIVATION, ETAT_VIDE.motivation),
    lireJSON(CLE_CROYANCES, ETAT_VIDE.croyances),
  ]);
  return {
    profil,
    envies,
    rechutes,
    reglages: { ...ETAT_VIDE.reglages, ...reglages },
    motivation: { ...MOTIVATION_VIDE, ...motivation },
    croyances: { ...CROYANCES_VIDE, ...croyances },
  };
}

/** L'état de la vérité du jour (rotation et croyances lues). */
export async function enregistrerCroyances(croyances) {
  await ecrireJSON(CLE_CROYANCES, croyances);
  return croyances;
}

/** Les préférences, pour l'instant uniquement le son pendant les exercices. */
export async function enregistrerReglages(reglages) {
  await ecrireJSON(CLE_REGLAGES, reglages);
  return reglages;
}

/**
 * La motivation. Elle n'est jamais écrasée : composerMotivation archive la
 * précédente, parce que ce qui poussait quelqu'un au jour 1 reste une trace
 * utile même quand ce n'est plus ce qui le porte.
 */
export async function enregistrerMotivation(motivation) {
  await ecrireJSON(CLE_MOTIVATION, motivation);
  return motivation;
}

/** On ne propose la révision qu'une fois. Ce drapeau s'en souvient. */
export async function marquerRevisionProposee(motivation) {
  const suivante = { ...motivation, revisionProposee: true };
  await ecrireJSON(CLE_MOTIVATION, suivante);
  return suivante;
}

/** Premier lancement : on pose la date et l'heure d'arrêt. */
export async function definirDateArret(dateArret) {
  const profil = {
    dateArret: new Date(dateArret).toISOString(),
    creeLe: new Date().toISOString(),
  };
  await ecrireJSON(CLE_PROFIL, profil);
  return profil;
}

/**
 * Une envie capturée. Elle est écrite dès le choix de l'émotion, avant même
 * la décharge. Si l'app est fermée en plein protocole, le moment reste
 * enregistré.
 */
export async function enregistrerEnvie({ emotion, avant, preventif = false }) {
  const envies = await lireJSON(CLE_ENVIES, []);
  const envie = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    quand: new Date().toISOString(),
    emotion,
    avant,
    apres: null,
    dechargeTerminee: false,
    // Une séance faite avant que l'envie arrive. Elle ne compte ni dans les
    // envies traversées ni dans les statistiques, faute d'intensité de départ.
    preventif,
  };
  const suivantes = [envie, ...envies];
  await ecrireJSON(CLE_ENVIES, suivantes);
  return { envie, envies: suivantes };
}

/** Fin de protocole : on referme l'envie avec l'intensité d'après. */
export async function cloturerEnvie(id, { apres, dechargeTerminee = true }) {
  const envies = await lireJSON(CLE_ENVIES, []);
  const suivantes = envies.map((envie) =>
    envie.id === id ? { ...envie, apres, dechargeTerminee } : envie
  );
  await ecrireJSON(CLE_ENVIES, suivantes);
  return suivantes;
}

/**
 * Une cigarette fumée. Le compteur repart de cette cigarette-là, parce que
 * les données du corps repartent réellement de là elles aussi. On garde
 * l'historique : rien n'est effacé, seul le point de départ bouge.
 */
export async function declarerRechute(quand = new Date()) {
  const [rechutes, profil] = await Promise.all([
    lireJSON(CLE_RECHUTES, []),
    lireJSON(CLE_PROFIL, null),
  ]);

  const horodatage = new Date(quand).toISOString();

  // On garde la date d'arrêt qu'on écrase. Sans elle, un appui malheureux
  // effacerait pour toujours un compteur de plusieurs mois, et c'est
  // exactement ce qui se passait avant.
  const suivantes = [
    { quand: horodatage, dateArretPrecedente: profil?.dateArret ?? null },
    ...rechutes,
  ];
  const profilSuivant = { ...(profil ?? {}), dateArret: horodatage };

  await Promise.all([
    ecrireJSON(CLE_RECHUTES, suivantes),
    ecrireJSON(CLE_PROFIL, profilSuivant),
  ]);

  return { rechutes: suivantes, profil: profilSuivant };
}

/**
 * Revenir sur la dernière rechute déclarée, et rendre au compteur la date
 * qu'il avait avant. Rien ne remplace la possibilité de se tromper.
 *
 * Les rechutes enregistrées avant l'existence de ce champ n'ont pas de date
 * précédente : dans ce cas on refuse plutôt que d'inventer une valeur.
 */
export async function annulerDerniereRechute() {
  const [rechutes, profil] = await Promise.all([
    lireJSON(CLE_RECHUTES, []),
    lireJSON(CLE_PROFIL, null),
  ]);

  const derniere = rechutes[0];
  if (!derniere?.dateArretPrecedente) return null;

  const suivantes = rechutes.slice(1);
  const profilSuivant = { ...(profil ?? {}), dateArret: derniere.dateArretPrecedente };

  await Promise.all([
    ecrireJSON(CLE_RECHUTES, suivantes),
    ecrireJSON(CLE_PROFIL, profilSuivant),
  ]);

  return { rechutes: suivantes, profil: profilSuivant };
}

/** Peut-on encore revenir sur la dernière rechute ? */
export function rechuteAnnulable(rechutes, maintenant = Date.now()) {
  const derniere = rechutes?.[0];
  if (!derniere?.dateArretPrecedente) return false;
  return maintenant - new Date(derniere.quand).getTime() < DELAI_ANNULATION_MS;
}

/** Repartir de zéro, pour les tests et pour l'utilisateur qui le demande. */
export async function toutEffacer() {
  await AsyncStorage.multiRemove([
    CLE_PROFIL,
    CLE_ENVIES,
    CLE_RECHUTES,
    CLE_REGLAGES,
    CLE_MOTIVATION,
    CLE_CROYANCES,
  ]);
  return ETAT_VIDE;
}
