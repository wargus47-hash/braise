import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Stockage local. Tout reste sur l'appareil pour cette phase — aucune donnée
 * ne sort. Les clés sont versionnées pour pouvoir migrer sans rien perdre le
 * jour où on branchera une synchronisation.
 */

const CLE_PROFIL = 'braise:v1:profil';
const CLE_ENVIES = 'braise:v1:envies';
const CLE_RECHUTES = 'braise:v1:rechutes';

const ETAT_VIDE = {
  profil: null, // { dateArret: ISO, creeLe: ISO }
  envies: [],
  rechutes: [],
};

async function lireJSON(cle, defaut) {
  try {
    const brut = await AsyncStorage.getItem(cle);
    if (!brut) return defaut;
    return JSON.parse(brut);
  } catch (erreur) {
    console.warn(`Braise — lecture impossible de ${cle}`, erreur);
    return defaut;
  }
}

async function ecrireJSON(cle, valeur) {
  try {
    await AsyncStorage.setItem(cle, JSON.stringify(valeur));
  } catch (erreur) {
    console.warn(`Braise — écriture impossible de ${cle}`, erreur);
  }
}

/** Tout l'état persistant, en une lecture. */
export async function chargerEtat() {
  const [profil, envies, rechutes] = await Promise.all([
    lireJSON(CLE_PROFIL, ETAT_VIDE.profil),
    lireJSON(CLE_ENVIES, ETAT_VIDE.envies),
    lireJSON(CLE_RECHUTES, ETAT_VIDE.rechutes),
  ]);
  return { profil, envies, rechutes };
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
 * la décharge — si l'app est fermée en plein protocole, le moment reste
 * enregistré.
 */
export async function enregistrerEnvie({ emotion, avant }) {
  const envies = await lireJSON(CLE_ENVIES, []);
  const envie = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    quand: new Date().toISOString(),
    emotion,
    avant,
    apres: null,
    dechargeTerminee: false,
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
  const suivantes = [{ quand: horodatage }, ...rechutes];
  const profilSuivant = { ...(profil ?? {}), dateArret: horodatage };

  await Promise.all([
    ecrireJSON(CLE_RECHUTES, suivantes),
    ecrireJSON(CLE_PROFIL, profilSuivant),
  ]);

  return { rechutes: suivantes, profil: profilSuivant };
}

/** Repartir de zéro — pour les tests, et pour l'utilisateur qui le demande. */
export async function toutEffacer() {
  await AsyncStorage.multiRemove([CLE_PROFIL, CLE_ENVIES, CLE_RECHUTES]);
  return ETAT_VIDE;
}
