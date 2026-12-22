import { Platform } from 'react-native';

/**
 * Sortir ses données de l'app, et les y remettre.
 *
 * POURQUOI.
 * Tout reste sur l'appareil, ce qui est une bonne position pour la confiance
 * et un mur pour deux choses : un navigateur qui vide son stockage efface un
 * compteur de plusieurs mois, et personne ne peut apprendre quoi que ce soit
 * d'un test à dix personnes.
 *
 * Un fichier règle les deux, sans rien changer au principe : rien ne part
 * automatiquement, la personne décide, et elle voit ce qu'elle envoie
 * puisque c'est du texte lisible.
 *
 * Le format est volontairement simple et versionné, pour qu'on puisse le
 * relire dans six mois.
 */

const CLES = [
  'braise:v1:profil',
  'braise:v1:envies',
  'braise:v1:rechutes',
  'braise:v1:reglages',
  'braise:v1:motivation',
  'braise:v1:croyances',
];

export const TRANSFERT_DISPONIBLE = Platform.OS === 'web';

function horodatageDeFichier() {
  const d = new Date();
  const deuxChiffres = (n) => String(n).padStart(2, '0');
  return (
    `${d.getFullYear()}-${deuxChiffres(d.getMonth() + 1)}-${deuxChiffres(d.getDate())}` +
    `-${deuxChiffres(d.getHours())}h${deuxChiffres(d.getMinutes())}`
  );
}

/** Rassemble tout ce que l'app garde, tel quel. */
export function rassemblerDonnees() {
  const donnees = {};
  CLES.forEach((cle) => {
    const brut = window.localStorage.getItem(cle);
    if (brut === null) return;
    try {
      donnees[cle] = JSON.parse(brut);
    } catch (erreur) {
      donnees[cle] = brut;
    }
  });

  return {
    application: 'Braise',
    format: 1,
    exporteLe: new Date().toISOString(),
    donnees,
  };
}

/** Télécharge le fichier. Rien n'est envoyé nulle part. */
export function exporterDonnees() {
  if (!TRANSFERT_DISPONIBLE) return false;

  const contenu = JSON.stringify(rassemblerDonnees(), null, 2);
  const lien = document.createElement('a');
  const url = URL.createObjectURL(new Blob([contenu], { type: 'application/json' }));

  lien.href = url;
  lien.download = `braise-${horodatageDeFichier()}.json`;
  document.body.appendChild(lien);
  lien.click();
  document.body.removeChild(lien);
  URL.revokeObjectURL(url);

  return true;
}

/**
 * Vérifie qu'un fichier est bien un export de Braise avant d'y toucher.
 * Écraser des données réelles avec n'importe quel fichier serait pire que
 * de ne pas proposer la reprise du tout.
 */
export function verifierExport(texte) {
  let contenu;
  try {
    contenu = JSON.parse(texte);
  } catch (erreur) {
    return { valide: false, raison: "Ce fichier n'est pas lisible." };
  }

  if (contenu?.application !== 'Braise' || !contenu?.donnees) {
    return { valide: false, raison: "Ce fichier ne vient pas de Braise." };
  }

  const clesConnues = Object.keys(contenu.donnees).filter((cle) => CLES.includes(cle));
  if (clesConnues.length === 0) {
    return { valide: false, raison: 'Ce fichier ne contient aucune donnée de Braise.' };
  }

  const envies = contenu.donnees['braise:v1:envies'];
  const profil = contenu.donnees['braise:v1:profil'];

  return {
    valide: true,
    contenu,
    resume: {
      envies: Array.isArray(envies) ? envies.length : 0,
      depuis: profil?.dateArret ?? null,
      exporteLe: contenu.exporteLe ?? null,
    },
  };
}

/** Remplace les données de l'app par celles du fichier. */
export function appliquerExport(contenu) {
  CLES.forEach((cle) => {
    const valeur = contenu.donnees[cle];
    if (valeur === undefined) {
      window.localStorage.removeItem(cle);
      return;
    }
    window.localStorage.setItem(cle, JSON.stringify(valeur));
  });
}

/** Ouvre le sélecteur de fichier et rend le texte lu. */
export function choisirFichier() {
  return new Promise((resoudre) => {
    if (!TRANSFERT_DISPONIBLE) {
      resoudre(null);
      return;
    }

    const champ = document.createElement('input');
    champ.type = 'file';
    champ.accept = 'application/json,.json';

    champ.onchange = () => {
      const fichier = champ.files?.[0];
      if (!fichier) {
        resoudre(null);
        return;
      }
      const lecteur = new FileReader();
      lecteur.onload = () => resoudre(String(lecteur.result ?? ''));
      lecteur.onerror = () => resoudre(null);
      lecteur.readAsText(fichier);
    };

    champ.click();
  });
}
