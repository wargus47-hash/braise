# La phase 0 : ancrer la motivation

Ce document explique les choix faits dans [`src/motivation.js`](../src/motivation.js).
Comme pour les protocoles, il est destiné à être contesté.

## Le problème

Gérer les envies ne répond pas à la question de fond : pourquoi cette
personne veut vraiment arrêter. Sans réponse précise, elle tient trois
semaines sur la volonté, puis cède au premier vrai coup dur.

C'est ce que le dossier de vision appelle « le trou qu'il fallait combler ».

## Pourquoi ce n'est pas un questionnaire

Une case à cocher santé, argent ou famille ne produit que la réponse de
surface, et la réponse de surface ne pèse rien le soir où on craque.

> « Je veux être en forme » ne tient pas.
> « Monter au 4e avec ma fille sans souffler » tient.

La différence n'est pas la sincérité, c'est la précision. La seconde est une
scène. On peut la revoir, elle a un lieu, quelqu'un dedans, une sensation.

## Comment on creuse sans comprendre

Le dossier de vision décrit un entretien qui rebondit sur les réponses. Sans
serveur ni modèle de langage, l'app ne peut pas lire ce qui est écrit.

Elle n'en a pas besoin. La technique qui fait descendre du général au précis
repose sur des relances **volontairement génériques**, et c'est exactement ce
qui les rend robustes. « Et qu'est-ce que ça changerait, concrètement ? »
fonctionne quelle que soit la réponse qui précède.

Quatre questions, une par écran, la précédente rappelée au-dessus pour qu'on
voie qu'on descend :

| Question | Ce qu'elle fait |
| --- | --- |
| Pourquoi tu veux arrêter ? | Recueille la réponse de surface, sans la juger |
| Et qu'est-ce que ça changerait, concrètement ? | Force le passage de l'idée au fait |
| Raconte ce moment comme s'il était déjà là. | Fait apparaître une scène, avec un lieu et des gens |
| Garde une phrase, une seule. | Produit l'objet qui reviendra dans l'app |

La dernière question est préremplie avec la réponse précédente. Tailler dans
un texte existant est bien plus facile que d'affronter une page blanche au
moment où on doit résumer.

## Quand la phrase revient, et surtout quand elle ne revient pas

Le dossier de vision est précis là-dessus, et c'est un point important :

> juste avant un moment de décharge d'envie, **pas pendant**. Pendant, on gère
> l'émotion, pas la raison.

C'est appliqué à la lettre.

**Sur l'écran de capture**, juste avant de choisir la cause, sous
« Tu fais ça pour ». C'est le dernier moment où la raison a sa place.

**Pendant les 90 secondes, jamais.** Rappeler à quelqu'un pourquoi il tient
au milieu d'un exercice le sort de son corps et le remet dans sa tête, ce qui
est l'inverse du but. Vérifié automatiquement : la phrase est absente de tous
les écrans de décharge.

**Sur le tableau de bord**, en contraste avec les données du corps. Ses mots à
elle posés à côté des chiffres, ce qui est plus fort qu'une punchline
d'application.

## La motivation n'est jamais figée

Ce qui pousse au jour 1 n'est pas ce qui porte au jour 60. Quelqu'un qui a
commencé pour ses enfants peut, deux mois plus tard, être surtout porté par la
fierté de tenir un engagement envers lui-même.

Passé trente jours, l'app propose **une seule fois** de refaire le tour. Si on
refuse, elle ne le repropose jamais. Pas de rappel insistant, pas de
notification « reste fort ».

Et **rien n'est écrasé** : l'ancienne phrase est archivée avec sa date de
remplacement. Ce qui poussait quelqu'un au départ reste une trace utile, y
compris pour un accompagnement humain plus tard.

## Rien n'est obligatoire

L'entretien arrive après la date d'arrêt, et chaque étape porte un
« Plus tard, je veux juste commencer » qui mène droit au tableau de bord.
Quelqu'un qui installe l'app en pleine envie ne doit pas être retenu par un
entretien de deux minutes.

Le tableau de bord garde alors une invitation discrète à l'écrire.

## Ce qui manque encore

- **Le vocal.** Le dossier prévoit « en écriture ou en vocal ». Enregistrer
  est faisable, mais sans transcription la phrase ne peut plus être affichée
  au bon moment, ce qui est tout l'intérêt. À rouvrir le jour où il y a un
  serveur.
- **La lettre du futur toi** (phase 4) réutilisera cette matière. La chaîne
  complète des quatre réponses est conservée pour ça, pas seulement la phrase
  finale.
- **Aucune validation.** Comme pour les protocoles, le principe est établi,
  cette mise en oeuvre précise ne l'est pas.
