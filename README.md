# Braise, phase 1

L'app qui aide à arrêter de fumer en traitant l'envie comme une émotion à
décharger, pas un ennemi à combattre.

Cette phase contient le cœur, et rien d'autre : capture d'envie, choix de
l'émotion déclenchante, protocole de décharge de 90 secondes, tableau de bord
corporel. Aucune donnée ne sort de l'appareil.

## Lancer l'app

```bash
npm install        # une seule fois
npm run web        # dans le navigateur
npm start          # QR code pour Expo Go, sur téléphone
```

Pour vérifier l'export tel qu'il sera en ligne, service worker compris :

```bash
npx expo export --platform web && node scripts/preparer-web.mjs && node scripts/servir-export.mjs
```

Le serveur écoute sur `http://localhost:8081`. Pour l'ouvrir depuis ton
téléphone sur le même Wi-Fi, remplace `localhost` par l'adresse IP locale de
l'ordinateur, que la commande affiche au démarrage.

## Ce qu'il y a dans le dossier

```
App.js                    le parcours, écran par écran
src/theme.js              palette, typographie, espacements
src/protocols.js          les 8 déclencheurs et leurs 90 secondes
src/sevrage.js            où on en est dans la difficulté du sevrage
src/bodyMetrics.js        les estimations corporelles
src/storage.js            la persistance locale (AsyncStorage)
src/components/Orb.js     la braise, seul élément animé
src/screens/              un fichier par écran
```

## Le parcours

```
départ (une seule fois)
   └── entretien de motivation (facultatif, 4 questions)
         └── accueil / tableau de bord
         ├── « J'ai une envie » → intensité → émotion → 90 s → intensité → accueil
         │                                                  └── si ça tient haut : second tour
         ├── « Je me dis que je pourrais en fumer une » → l'écran « juste une »
         └── « J'ai fumé une cigarette » → confirmation → compteur remis à zéro
```

Le tableau de bord montre deux choses : **où on en est dans la difficulté**
(six phases, du pic à J2-J3 jusqu'au piège de la confiance) et **ce que le
corps répare**. La première a été ajoutée parce que la seconde, seule, était
sourde : quelqu'un au deuxième jour lisait « monoxyde de carbone normalisé »
en traversant le pire moment du sevrage.

## Les huit protocoles

Chacun dure exactement 90 secondes, mais aucun n'a le même texte, le même
découpage ni le même rythme. On ne décharge pas de la colère comme on
décharge du vide.

| Émotion | Mécanisme visé | Levier |
| --- | --- | --- |
| Stress | Activation sympathique | Expiration allongée |
| Ennui | Attention désengagée | Activation puis tâche solvable |
| Colère | Activation haute et rumination | Baisse d'activation, jamais la catharsis |
| Vide | Contact au corps coupé | Auto-contact et orientation lente |
| Les autres | Réflexe de contexte | Réponse concurrente et phrase d'identité |
| Habitude | Habitude hors conscience | Repérage de l'indice et plan si-alors |
| Fatigue | Capacité à décider épuisée | Retirer de la demande, pas en ajouter |
| Plaisir | Cigarette associée à un bon moment | Séparer le plaisir de la cigarette, ne rien casser |

Au-delà de l'intensité 4 sur 5, le premier pas laisse la place à un
**coupe-feu** : à ce niveau d'activation, demander de nommer ou de chercher ne
fonctionne pas, il faut faire chuter l'activation avant de poser la moindre
question.

Le découpage vit dans [src/protocols.js](src/protocols.js), le raisonnement
clinique et les contre-indications dans [docs/protocoles.md](docs/protocoles.md).
Une vérification en mode développement avertit dans la console si un protocole
ne tombe plus sur 90 secondes.

## Les estimations corporelles

Ce sont des modèles de population, pas des mesures. L'app le dit à l'écran.
Les noms techniques ci-dessous ne s'affichent jamais : l'interface parle du
« gaz toxique dans ton sang », de « ton souffle » et de « ton cerveau ».

- **Monoxyde de carbone** : demi-vie de la carboxyhémoglobine ≈ 4,5 h à l'air
  libre, sang quasiment nettoyé en 24 h.
- **Capacité respiratoire** : amélioration progressive étalée sur 1 à 9 mois.
- **Récepteurs dopaminergiques** : la densité des récepteurs nicotiniques
  redescend vers celle d'un non-fumeur en 2 à 3 mois environ.

Une rechute déclarée remet le compteur *et* ces trois courbes à zéro, parce
que c'est ce qui se passe réellement. L'historique des envies traversées, lui,
n'est jamais effacé.

## Hors ligne et écran d'accueil

[`scripts/preparer-web.mjs`](scripts/preparer-web.mjs) complète l'export
d'Expo après coup :

- **un service worker** qui précharge la page, le bundle et les cinq polices.
  Réseau d'abord pour la page, pour qu'une mise à jour arrive tout de suite ;
  cache d'abord pour le reste, dont le nom porte déjà une empreinte.
  Sans préchargement explicite, le bundle part avant que le service worker
  prenne la main et n'entre jamais en cache tout seul.
- **un manifeste** qui permet l'ajout à l'écran d'accueil. L'app s'ouvre alors
  en plein écran, et son stockage devient nettement plus durable sur iOS.
- **les en-têtes anti-cache** sur la page.

Si les polices manquent malgré tout, l'app s'affiche quand même avec la
typographie du système. Une app de crise qui ne s'ouvre pas est pire qu'une
app mal composée.

## Sortir ses données

Le tableau de bord propose d'enregistrer une copie de tout ce que l'app
garde, dans un fichier lisible. Rien ne part automatiquement : la personne
décide, et peut ouvrir le fichier pour voir ce qu'il contient avant de
l'envoyer.

La reprise d'un fichier remplace tout, donc elle affiche d'abord ce qu'il
contient et demande confirmation. Un fichier illisible, venu d'ailleurs ou
vide est refusé sans rien toucher.

## Stockage

Quatre clés dans AsyncStorage, versionnées pour pouvoir migrer plus tard :

- `braise:v1:profil` : la date d'arrêt en cours
- `braise:v1:envies` : chaque envie : émotion, intensité avant et après
- `braise:v1:rechutes` : les cigarettes déclarées, **avec la date d'arrêt
  qu'elles ont remplacée**, ce qui rend l'annulation possible
- `braise:v1:reglages` : les préférences, pour l'instant le son seul

Une rechute déclarée reste annulable pendant une heure. Sans cette date
conservée, un appui malheureux effaçait définitivement un compteur de
plusieurs mois.

## Le signal pendant les exercices

Suivre le rond oblige à regarder l'écran, alors que fermer les yeux serait
préférable. À chaque changement de phase, l'app envoie donc un repère :

- **Sur téléphone**, une vibration. Franche à l'inspiration, double et légère
  à l'expiration. Silencieuse, donc utilisable partout.
- **Sur navigateur**, une note douce fabriquée à la volée, montante à
  l'inspiration et descendante à l'expiration. iOS n'autorise pas la
  vibration sur une page web, d'où ce second canal.

Le son est **coupé par défaut** et s'active depuis l'écran d'exercice. Un
bruit surprise pendant une pause entre collègues serait le contraire du
service rendu.

## La motivation, phase 0

Un entretien de quatre questions au démarrage, entièrement facultatif, qui
descend de la raison générale vers une phrase précise. Cette phrase revient
sur le tableau de bord et **juste avant** une décharge, jamais pendant :
pendant les 90 secondes on gère l'émotion, pas la raison.

Passé trente jours, l'app propose une seule fois de refaire le tour, et
n'écrase jamais l'ancienne version. Raisonnement complet dans
[docs/motivation.md](docs/motivation.md).

## Les patterns, phase 2

À partir de huit envies enregistrées, l'app croise le moment, le jour et la
cause, et sort au plus quatre constats. Elle affiche toujours sur combien
d'observations elle parle, et **elle se tait quand il n'y a rien de solide à
dire** : une tendance tirée de deux fois n'est pas une tendance.

La météo du manque se fonde uniquement sur l'historique, l'app n'ayant accès
ni au sommeil, ni au cycle, ni à la charge de stress. Quand le jour en cours
pèse nettement plus lourd que les autres, elle le signale et propose de faire
le protocole avant que l'envie monte. Raisonnement complet dans
[docs/patterns.md](docs/patterns.md).

## Le grand monstre : déminer les croyances

Les protocoles traitent le petit monstre, le manque physique. Mais ce qui
fait vraiment rechuter, ce sont les croyances : « la cigarette me détend »,
« elle m'aide à me concentrer », « j'y arriverai jamais ». Tant qu'elles
tiennent, l'envie revient.

L'app démine maintenant ces croyances, une par une, avec une **vérité par
jour** sur l'accueil. C'est la pièce qui transforme Braise d'un outil de
crise en compagnon : elle travaille même quand aucune envie n'est là.

La matière vient d'une recherche sur le tabac et l'addiction, et de la
méthode Allen Carr, dont on prend la psychologie mais **pas** le rejet des
substituts : l'app ne dira jamais d'abandonner patchs ou gommes, qui
augmentent les chances d'arrêt de moitié. Recherche et raisonnement dans
[docs/recherche-tabac.md](docs/recherche-tabac.md) et
[docs/croyances.md](docs/croyances.md).

## Pas encore construit

SOS pair-à-pair (Phase 3), contrat d'engagement (Phase 4), détection vocale
(Phase 5).

Le dossier de vision produit reste hors dépôt (voir `.gitignore`) : il contient
le modèle économique et les tarifs envisagés.
