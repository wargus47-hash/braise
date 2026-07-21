import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

/**
 * Le signal de changement de phase pendant un exercice.
 *
 * Pourquoi il existe : suivre le rond oblige à regarder l'écran, alors que
 * fermer les yeux serait bien meilleur pour ce genre d'exercice. Le corps
 * doit pouvoir sentir quand changer, sans lire.
 *
 * Deux canaux, parce qu'aucun ne marche partout :
 *
 *   la vibration, sur téléphone. Silencieuse, donc utilisable n'importe où.
 *   Elle ne fonctionne pas sur une page web ouverte dans Safari, iOS ne le
 *   permettant pas.
 *
 *   le son, sur navigateur. Une note douce, fabriquée à la volée, sans
 *   aucun fichier à charger. Il est coupé par défaut : un bruit surprise
 *   pendant une pause entre collègues serait exactement le contraire du
 *   service rendu.
 *
 * On distingue les deux phases pour qu'on sache laquelle arrive sans
 * regarder : l'ouverture est une note qui monte et une vibration franche,
 * la fermeture une note qui descend et deux vibrations légères.
 */

const SUR_TELEPHONE = Platform.OS !== 'web';

let contexteAudio = null;

/** L'audio du navigateur ne peut démarrer qu'après un geste de la personne. */
function obtenirContexte() {
  if (SUR_TELEPHONE) return null;
  try {
    if (!contexteAudio) {
      const Constructeur = window.AudioContext || window.webkitAudioContext;
      if (!Constructeur) return null;
      contexteAudio = new Constructeur();
    }
    if (contexteAudio.state === 'suspended') contexteAudio.resume();
    return contexteAudio;
  } catch (erreur) {
    return null;
  }
}

function jouerNote(monte) {
  const contexte = obtenirContexte();
  if (!contexte) return;

  try {
    const oscillateur = contexte.createOscillator();
    const volume = contexte.createGain();

    oscillateur.type = 'sine';
    const depart = monte ? 330 : 440;
    const arrivee = monte ? 440 : 330;
    const debut = contexte.currentTime;
    const fin = debut + 0.5;

    oscillateur.frequency.setValueAtTime(depart, debut);
    oscillateur.frequency.linearRampToValueAtTime(arrivee, fin);

    // Une attaque douce et une extinction longue : on veut un repère, pas
    // une alarme.
    volume.gain.setValueAtTime(0, debut);
    volume.gain.linearRampToValueAtTime(0.16, debut + 0.06);
    volume.gain.exponentialRampToValueAtTime(0.0001, fin);

    oscillateur.connect(volume);
    volume.connect(contexte.destination);
    oscillateur.start(debut);
    oscillateur.stop(fin);
  } catch (erreur) {
    // Un signal qui échoue ne doit jamais interrompre un exercice.
  }
}

function vibrerPhase(ouvre) {
  if (!SUR_TELEPHONE) return;
  try {
    if (ouvre) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setTimeout(() => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }, 130);
  } catch (erreur) {
    // Idem : jamais bloquant.
  }
}

/**
 * À appeler au début de chaque phase d'un exercice guidé.
 * @param ouvre true quand la braise grossit, false quand elle rétrécit
 * @param avecSon la personne a-t-elle activé le son
 */
export function signalerPhase(ouvre, avecSon) {
  vibrerPhase(ouvre);
  if (avecSon) jouerNote(ouvre);
}

/** Le son n'a de sens que là où la vibration n'existe pas. */
export const SON_DISPONIBLE = !SUR_TELEPHONE;
