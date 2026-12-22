# Le grand monstre : déminer les croyances

Ce document explique [`src/croyances.js`](../src/croyances.js) et l'écran
[`CroyancesScreen`](../src/screens/CroyancesScreen.js). Il est fait pour être
contesté, comme les autres.

## Le problème qu'il règle

Jusqu'ici, Braise était un outil de crise. Tu l'ouvrais quand une envie
arrivait, tu la traversais, tu refermais. C'est utile, mais ça ne touche pas
à ce qui fait vraiment rechuter : les croyances. Tant que « la cigarette me
détend » ou « j'y arriverai jamais » tiennent, une part de la personne pense
encore perdre quelque chose. Et c'est cette part qui finit par céder.

Un outil de crise ne devient un compagnon d'arrêt que s'il travaille **aussi
quand rien ne brûle**. C'est le rôle de cette couche.

## Les deux monstres

Le modèle vient d'Allen Carr, et il est juste :

- **Le petit monstre** : le manque physique. Faible, et il meurt en quelques
  semaines (voir [recherche-tabac.md](recherche-tabac.md), section 1). Les
  protocoles de 90 secondes s'en occupent, et le tableau de bord le recadre :
  chaque envie traversée, c'est le petit monstre qui s'affame.
- **Le grand monstre** : les croyances. Coriace, parce qu'il se fait passer
  pour du bon sens. C'est lui qu'on démine ici.

## Comment une croyance est démontée

Chaque croyance a trois temps, et l'ordre compte :

1. **La croyance**, telle que la personne la pense, entre guillemets. On ne la
   caricature pas.
2. **L'origine** : d'où vient l'illusion. Presque toujours, la cigarette
   soulage un manque qu'elle a elle-même créé, et le cerveau confond ce
   soulagement avec un bienfait.
3. **La vérité**, en mots simples, posée sans morale. Jamais « tu as tort »,
   toujours « voilà ce qui se passe vraiment ».

Puis une phrase à retenir, courte, dans la couleur de la croyance.

## Les dix croyances

Elles couvrent les grands piliers du tabagisme : la détente, la
concentration, le plaisir, la béquille, la volonté, la dureté du manque, le
« juste une », l'identité, la rechute, et le rapport aux aides. Les neuf
premières démontent une illusion qui retient de partir. La dixième va dans
l'autre sens, et c'est délibéré.

**La croyance « aide » est la correction d'Allen Carr.** Carr s'oppose aux
substituts ; la science dit qu'ils augmentent les chances d'arrêt de moitié.
Alors cette carte dit l'inverse de Carr : les patchs et les gommes ne sont
pas de la triche, et si une aide te sert, prends-la. Braise prend la
psychologie de Carr, pas son rejet des traitements.

## Comment elles reviennent

- **Une vérité par jour**, sur l'accueil, qui tourne dans l'ordre : on voit
  les dix avant d'en revoir une. C'est le rituel quotidien, ce qui fait le
  compagnon.
- **La liste complète**, à parcourir quand on veut, chaque carte fermée au
  départ : on ne reçoit la vérité qu'après avoir choisi de regarder la
  croyance en face.
- Les croyances lues sont mémorisées, pour montrer le chemin parcouru sans en
  faire un score.

## Le ton, encore plus délicat qu'ailleurs

Déminer une croyance, c'est dire à quelqu'un que ce qu'il tient pour vrai ne
l'est pas. Fait de haut, c'est insupportable. La règle : expliquer le
mécanisme de l'illusion avant d'énoncer la vérité, pour que la personne
comprenne qu'elle n'a pas été bête, elle a été trompée, comme tout le monde.
On ne gagne pas un débat, on rend une liberté.

## Ce qui reste ouvert

- **Faire revenir la bonne croyance au bon moment.** Le champ `lien` relie
  déjà chaque croyance à un protocole. Après une décharge de stress, proposer
  « la cigarette me détend » fermerait la boucle entre le petit et le grand
  monstre.
- **Rien n'est validé.** Les leviers (recadrage, démontage des croyances)
  reposent sur des bases sérieuses, mais cet assemblage précis ne l'est pas.
  Les retours des testeurs sont la première façon de le savoir.
