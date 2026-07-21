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

Le serveur écoute sur `http://localhost:8081`. Pour l'ouvrir depuis ton
téléphone sur le même Wi-Fi, remplace `localhost` par l'adresse IP locale de
l'ordinateur, que la commande affiche au démarrage.

## Ce qu'il y a dans le dossier

```
App.js                    le parcours, écran par écran
src/theme.js              palette, typographie, espacements
src/protocols.js          les 7 déclencheurs et leurs 90 secondes
src/sevrage.js            où on en est dans la difficulté du sevrage
src/bodyMetrics.js        les estimations corporelles
src/storage.js            la persistance locale (AsyncStorage)
src/components/Orb.js     la braise, seul élément animé
src/screens/              un fichier par écran
```

## Le parcours

```
départ (une seule fois)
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

## Les sept protocoles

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

## Stockage

Trois clés dans AsyncStorage, versionnées pour pouvoir migrer plus tard :

- `braise:v1:profil` : la date d'arrêt en cours
- `braise:v1:envies` : chaque envie : émotion, intensité avant et après
- `braise:v1:rechutes` : l'historique des cigarettes déclarées

## Pas encore construit

Tout le reste de la vision : motivation d'ancrage (Phase 0), cartographie des
patterns (Phase 2), SOS pair-à-pair (Phase 3), contrat d'engagement (Phase 4),
détection vocale (Phase 5).

Le dossier de vision produit reste hors dépôt (voir `.gitignore`) : il contient
le modèle économique et les tarifs envisagés.
