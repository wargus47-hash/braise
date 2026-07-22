import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

/**
 * Sert le dossier dist en local, pour vérifier l'export web tel qu'il sera
 * en ligne. Un service worker ne s'installe que sur un vrai serveur, donc
 * ouvrir index.html depuis le disque ne prouverait rien.
 *
 *   node scripts/servir-export.mjs
 */

const PORT = Number(process.env.PORT ?? 8090);
const RACINE = 'dist';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
};

createServer((requete, reponse) => {
  const url = new URL(requete.url, `http://localhost:${PORT}`);
  let chemin = join(RACINE, normalize(decodeURIComponent(url.pathname)));

  if (!chemin.startsWith(RACINE)) {
    reponse.writeHead(403).end('Interdit');
    return;
  }

  if (!existsSync(chemin) || statSync(chemin).isDirectory()) {
    chemin = join(RACINE, 'index.html');
  }

  reponse.writeHead(200, {
    'Content-Type': TYPES[extname(chemin)] ?? 'application/octet-stream',
    // Le service worker doit pouvoir être remplacé sans lutter contre le cache.
    'Cache-Control': 'no-cache',
  });
  createReadStream(chemin).pipe(reponse);
}).listen(PORT, () => {
  console.log(`Export servi sur http://localhost:${PORT}`);
});
