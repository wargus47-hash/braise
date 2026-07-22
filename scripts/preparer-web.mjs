import { copyFileSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, posix } from 'node:path';

/**
 * Prépare l'export web après `expo export`.
 *
 * Expo produit une page et un bundle, rien de plus. Il manque trois choses
 * pour qu'on puisse confier le lien à quelqu'un pendant un mois :
 *
 *   un service worker, sans quoi une envie dans un parking souterrain
 *   trouve une page blanche ;
 *
 *   un manifeste, sans quoi l'app ne s'ajoute pas à l'écran d'accueil et
 *   son stockage reste à la merci d'un nettoyage de Safari ;
 *
 *   des en-têtes qui empêchent de servir une version périmée.
 *
 * On écrit tout ici plutôt que dans un dossier statique, parce que le
 * service worker a besoin de connaître la version du jour pour invalider
 * ses caches.
 */

const DIST = 'dist';
const base = (process.env.EXPO_PUBLIC_BASE_URL ?? '').replace(/\/$/, '');
const version = process.env.EXPO_PUBLIC_BUILD ?? new Date().toISOString();

const chemin = (fichier) => `${base}/${fichier}`;

// ── L'icône ────────────────────────────────────────────────────────────
copyFileSync('assets/icon.png', join(DIST, 'icone.png'));

// ── Le manifeste ───────────────────────────────────────────────────────
const manifeste = {
  name: 'Braise',
  short_name: 'Braise',
  description:
    "Traverser une envie de cigarette en quatre-vingt-dix secondes, en la traitant comme une émotion à décharger.",
  start_url: `${base}/`,
  scope: `${base}/`,
  display: 'standalone',
  orientation: 'portrait',
  background_color: '#14110F',
  theme_color: '#14110F',
  lang: 'fr',
  icons: [
    {
      src: chemin('icone.png'),
      sizes: '1024x1024',
      type: 'image/png',
      purpose: 'any',
    },
  ],
};
writeFileSync(join(DIST, 'manifest.webmanifest'), JSON.stringify(manifeste, null, 2));

// ── La liste à précharger ──────────────────────────────────────────────
// Au premier chargement, le bundle et les polices partent avant que le
// service worker prenne la main : ils n'entrent donc jamais en cache tout
// seuls. Sans eux, la deuxième ouverture hors ligne donne un écran noir,
// parce que l'app attend ses polices avant d'afficher quoi que ce soit.
// On les liste donc explicitement, à partir de ce qui vient d'être exporté.
const HORS_PRECHARGE = new Set(['sw.js', 'metadata.json', '.nojekyll']);

function listerFichiers(dossier, prefixe = '') {
  return readdirSync(join(DIST, dossier === '' ? '.' : dossier)).flatMap((nom) => {
    const relatif = dossier === '' ? nom : posix.join(dossier, nom);
    if (HORS_PRECHARGE.has(relatif)) return [];
    return statSync(join(DIST, relatif)).isDirectory()
      ? listerFichiers(relatif, prefixe)
      : [relatif];
  });
}

const aPrecharger = [`${base}/`, ...listerFichiers('').map((f) => chemin(f))];

// ── Le service worker ──────────────────────────────────────────────────
// Réseau d'abord pour la page, pour qu'une mise à jour arrive tout de suite.
// Cache d'abord pour le bundle et les polices, dont le nom porte déjà une
// empreinte : s'ils sont en cache, c'est qu'ils sont les bons.
const serviceWorker = `const VERSION = ${JSON.stringify(version)};
const A_PRECHARGER = ${JSON.stringify(aPrecharger, null, 2)};
const BASE = ${JSON.stringify(base)};
const CACHE = 'braise-' + VERSION;
const PAGE = BASE + '/index.html';

self.addEventListener('install', (evenement) => {
  evenement.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // Un fichier manquant ne doit pas faire échouer toute l'installation,
      // donc on les prend un par un.
      await Promise.all(
        A_PRECHARGER.map((url) => cache.add(url).catch(() => {}))
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (evenement) => {
  evenement.waitUntil(
    (async () => {
      const noms = await caches.keys();
      await Promise.all(noms.filter((nom) => nom !== CACHE).map((nom) => caches.delete(nom)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (evenement) => {
  const requete = evenement.request;
  if (requete.method !== 'GET') return;

  const url = new URL(requete.url);
  if (url.origin !== self.location.origin) return;

  // La page : on tente le réseau, on retombe sur le cache si on est hors ligne.
  if (requete.mode === 'navigate') {
    evenement.respondWith(
      (async () => {
        try {
          const reponse = await fetch(requete);
          const cache = await caches.open(CACHE);
          cache.put(PAGE, reponse.clone());
          return reponse;
        } catch (erreur) {
          const cache = await caches.open(CACHE);
          const enCache = await cache.match(PAGE);
          if (enCache) return enCache;
          throw erreur;
        }
      })()
    );
    return;
  }

  // Le reste : le cache d'abord, et on garde ce qu'on télécharge au passage.
  evenement.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const enCache = await cache.match(requete);
      if (enCache) return enCache;

      const reponse = await fetch(requete);
      if (reponse.ok) cache.put(requete, reponse.clone());
      return reponse;
    })()
  );
});
`;
writeFileSync(join(DIST, 'sw.js'), serviceWorker);

// ── La page ────────────────────────────────────────────────────────────
const enTete = `<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
<meta http-equiv="Pragma" content="no-cache">
<meta http-equiv="Expires" content="0">
<meta name="theme-color" content="#14110F">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Braise">
<link rel="manifest" href="${chemin('manifest.webmanifest')}">
<link rel="apple-touch-icon" href="${chemin('icone.png')}">`;

// Au premier chargement il n'y a pas encore de contrôleur : le prendre pour
// une mise à jour rechargerait la page pour rien.
const inscription = `<script>
(function () {
  if (!('serviceWorker' in navigator)) return;
  var avaitUnControleur = !!navigator.serviceWorker.controller;
  var dejaRecharge = false;
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (!avaitUnControleur || dejaRecharge) return;
    dejaRecharge = true;
    window.location.reload();
  });
  window.addEventListener('load', function () {
    navigator.serviceWorker
      .register(${JSON.stringify(chemin('sw.js'))}, { scope: ${JSON.stringify(`${base}/`)} })
      .catch(function () {});
  });
})();
</script>`;

const fichierPage = join(DIST, 'index.html');
let page = readFileSync(fichierPage, 'utf8');

if (!page.includes('<head>')) {
  throw new Error("index.html n'a pas de <head>, la préparation web est à revoir.");
}

page = page.replace('<head>', `<head>${enTete}`);
page = page.replace('</body>', `${inscription}</body>`);
writeFileSync(fichierPage, page);

// GitHub ignore les dossiers qui commencent par un tiret bas, dont _expo.
writeFileSync(join(DIST, '.nojekyll'), '');

console.log(
  `Préparation web terminée. Base « ${base || '/'} », version ${version}, ` +
    `${aPrecharger.length} fichiers préchargés.`
);
