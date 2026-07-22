# La phase 2 : ce que l'app voit, et ce qu'elle refuse de dire

Ce document explique [`src/patterns.js`](../src/patterns.js). Comme les
autres, il est fait pour être contesté.

## Le risque principal, avant même la première ligne de code

Avec dix envies enregistrées, on peut produire « 80 % de tes dimanches sont
du vide » à partir de quatre points. C'est du bruit habillé en révélation.

Pour une app qui dit toujours quand un protocole ne marche pas, ce serait la
pire des trahisons : se taire quand ça échoue mais inventer des motifs quand
ça arrange. **On préfère ne rien dire à dire quelque chose de faux sur
quelqu'un.**

Trois garde-fous, appliqués partout :

| Garde-fou | Valeur |
| --- | --- |
| Rien ne s'affiche en dessous de | 8 envies |
| Aucun constat ne sort d'une case de moins de | 3 observations |
| Chaque constat affiche son effectif | toujours |

Le croisement jour et cause, qui découpe deux fois, exige en plus **4 envies
sur le jour** et **la moitié d'entre elles** sur une même cause.

Les barres n'affichent jamais un pourcentage seul. Cinquante pour cent de
quatre ne veut rien dire, donc on écrit le nombre brut.

## Les constats produits

Quatre au maximum, du plus simple au plus fin :

1. **Le moment de la journée.** « Tes envies arrivent surtout le soir. »
2. **Le jour de la semaine.** « Le dimanche est ton jour le plus chargé. »
3. **La cause la plus fréquente.** « Ce qui revient le plus souvent chez toi :
   stress. »
4. **Le croisement**, celui que personne ne voit tout seul, et l'exemple
   exact du dossier de vision : **« Le dimanche, c'est vide, pas stress. »**

Le contraste du quatrième n'est pas décoratif. Il oppose la cause de ce
jour-là à la cause **habituelle de la personne**, et il disparaît quand les
deux coïncident. Une première version opposait toujours au stress, ce qui
produisait « c'est stress, pas stress » dans un cas sur sept.

## L'efficacité par cause

L'app calcule aussi de combien de crans l'envie baisse en moyenne selon la
cause choisie, et classe les protocoles. C'est la seule mesure de l'app qui
dit à quelqu'un **quel protocole marche sur lui**, ce qui n'est pas la même
chose que ce qui marche en général.

Une cause n'apparaît qu'à partir de trois mesures complètes.

## La météo du manque, et ce qu'elle ne peut pas faire

Le dossier de vision décrit un croisement entre sommeil, cycle et charge de
stress, avec une alerte la veille.

**L'app n'a accès à aucun des trois.** Ni capteur, ni serveur, ni permission
santé. Et sur une page web iOS, elle ne peut envoyer aucune notification,
donc elle ne peut prévenir personne « la veille ».

La version construite est celle qui est entièrement vraie : elle se fonde
uniquement sur l'historique de la personne, et elle parle quand on ouvre
l'app un jour qui compte, chez elle, nettement plus d'envies que la moyenne.

> On est dimanche, le soir. C'est un moment où tes envies reviennent souvent.
> Le plus souvent, c'est vide.
> *4 de tes 8 envies sont tombées un dimanche.*

Elle se tait dans trois cas : pas assez de données, jour ordinaire, ou
répartition trop plate pour qu'un jour se détache. Vérifié pour les trois.

## La séance préventive

« Précharge le bon protocole avant même que l'envie arrive », dit la vision.
La météo propose donc de lancer le protocole de la cause prévue, sans
attendre l'envie.

Ces séances sont marquées `preventif` et traitées à part, parce qu'elles
n'ont pas d'intensité de départ :

- elles ne comptent pas dans les envies traversées, puisqu'il n'y avait pas
  d'envie ;
- elles n'entrent pas dans la baisse moyenne, qui n'aurait aucun sens ;
- elles n'entrent pas dans la cartographie, qui décrit quand les envies
  arrivent et non quand on s'entraîne ;
- **elles font grandir la braise**, parce que le travail est le même, seule
  l'occasion diffère.

L'écran de fin ne demande donc pas où en est l'envie. Il dit simplement :
« Tu viens de faire le protocole sans en avoir besoin. C'est le seul moment
où on peut s'entraîner au calme. »

## Ce qui reste hors de portée

- **Les notifications.** « Prévenir la veille » demande une vraie
  application, pas une page web. C'est le premier argument pour sortir du
  navigateur.
- **Le sommeil, le cycle, la charge de stress.** Demandent des permissions
  santé, donc un vrai cadrage sur les données de santé avant même d'écrire
  la première ligne.
- **Le lieu.** La vision parle de contexte géographique approximatif. Rien
  n'est fait : le gain est incertain et le coût en confiance est élevé.
