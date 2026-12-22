# Recherche : tabac, addiction, et ce que Braise en fait

Ce document rassemble la recherche qui fonde le virage de Braise, d'un outil
de crise vers un compagnon d'arrêt total. Il est honnête sur ce qui est
solide et sur ce qui ne l'est pas. Les sources principales sont des synthèses
de référence (articles encyclopédiques sourcés sur le sevrage, le manque
nicotinique, et la méthode Allen Carr) et, à travers elles, des essais
cliniques et les recommandations du NICE britannique.

## 1. Comment la nicotine tient

La nicotine se fixe sur des récepteurs du cerveau et libère de la dopamine,
le signal de récompense. Le cerveau s'adapte en retour : c'est la tolérance,
et c'est elle qui fonde la dépendance physique. Quand la nicotine baisse,
cette adaptation n'est plus compensée, et c'est le manque.

Point central pour Braise : **le manque physique est réel mais modéré.**
Il commence 2 à 3 heures après la dernière cigarette, il est le plus fort les
premiers jours, puis il s'efface en 2 à 4 semaines. Les symptômes les plus
fréquents sont l'irritabilité, l'anxiété et la difficulté à se concentrer.

C'est la base du recadrage « petit monstre » : un manque faible, qui meurt
vite, pas une torture.

## 2. L'envie, et pourquoi « la laisser passer » est juste

L'envie est déclenchée par des signaux (café, pause, soirée, émotion) que le
cerveau a associés à la cigarette. Une envie individuelle monte, culmine,
puis redescend d'elle-même en quelques minutes. La laisser passer plutôt que
la combattre est l'approche validée (ce que la littérature appelle « urge
surfing »). C'est exactement la thèse de Braise depuis le départ, et les
protocoles de 90 secondes travaillent sur ce terrain.

## 3. La récupération du corps, chiffres à l'appui

La chronologie affichée dans l'app est conforme aux repères de référence :

| Quand | Ce qui se passe |
| --- | --- |
| 20 minutes | la tension et le rythme cardiaque baissent |
| environ 1 jour | le monoxyde de carbone quitte le sang |
| 48 heures | le goût et l'odorat reviennent |
| quelques semaines | la concentration redevient normale |
| 1 à 9 mois | le souffle et les cils des poumons se rétablissent |
| 2 à 3 mois | les récepteurs reviennent vers la normale |
| 1 an | le risque de maladie du cœur est réduit de moitié |

Ces repères sont des moyennes de population, pas des mesures. L'app le dit à
l'écran, et continue de le dire.

## 4. Ce qui marche vraiment pour arrêter

Les chiffres sont sobres, et Braise ne doit jamais les enjoliver.

- **Sans aide (« à la dure »)** : 3 à 7 % de réussite par tentative. La
  plupart des gens font plusieurs tentatives, souvent entre 6 et 30, avant
  d'arrêter pour de bon. **Rechuter est la norme, pas l'échec.** C'est
  directement une croyance déminée dans l'app.
- **Substituts nicotiniques** (patchs, gommes) : augmentent les chances
  d'arrêt de 50 à 60 %.
- **Varénicline** : double environ les chances. **Accompagnement
  comportemental** : plus le contact est soutenu, mieux ça marche.
- **Médicaments plus accompagnement** : environ 20 % encore non-fumeurs à un
  an, contre 12 % sous placebo.

Conséquence pour Braise : l'app est un **accompagnement comportemental**, la
famille de méthodes la mieux validée après les médicaments. Elle ne remplace
pas un traitement, et elle n'a aucune raison de décourager qui veut en
prendre un.

## 5. La méthode Allen Carr : ce qu'on prend, ce qu'on laisse

**Ce qui est solide.** La méthode est recommandée par le NICE britannique
pour le NHS depuis 2021, jugée efficace et rentable. Deux essais contrôlés
existent : un essai irlandais (2018, *Tobacco Control*) où ses résultats sont
supérieurs à un portail en ligne et comparables aux interventions établies ;
un essai publié dans *Addiction* (2020) montrant 19,4 % d'abstinence à
26 semaines contre 14,8 % pour le suivi habituel, une tendance positive mais
**non statistiquement significative**. Ce n'est donc pas un miracle, mais ce
n'est pas du charlatanisme.

**Le cœur de la méthode, que Braise adopte.** Arrêter n'est pas un sacrifice.
La plupart des « bienfaits » de la cigarette ne sont que le soulagement du
manque qu'elle a elle-même créé. Le vrai travail n'est pas de résister à
l'envie par la volonté, mais de **dissoudre le désir** en démontant les
croyances. C'est la distinction des deux monstres : le petit (le manque
physique) et le grand (les croyances). Braise ne traitait que le premier.
Cette recherche fonde l'ajout du second, dans `src/croyances.js`.

**Ce que Braise refuse de reprendre.** Carr nie la dépendance physique et
s'oppose aux substituts. Les deux sont contredits par la science : la
dépendance physique est réelle (section 1), et les substituts marchent
(section 4). Un critique pneumologue le lui reproche d'ailleurs
explicitement. **Braise ne dira jamais à quelqu'un d'abandonner ses patchs.**
La croyance « aide » corrige ce point dans l'app : ce qui t'aide à être libre
n'est jamais de la triche.

## 6. Ce que la recherche change dans l'app

1. **Le grand monstre.** Une couche de déminage des croyances, une vérité par
   jour, pour agir même quand aucune envie n'est là. C'est la pièce qui fait
   de Braise un compagnon plutôt qu'un bouton de secours.
2. **Le recadrage du petit monstre.** Chaque envie traversée n'est plus une
   souffrance subie, mais le petit monstre qui s'affame. Le manque a un sens :
   il recule.
3. **La neutralité sur les traitements.** L'app reste un accompagnement, pas
   un dogme. Elle n'oppose jamais sa méthode aux substituts ou au suivi
   médical.
4. **L'honnêteté sur les chiffres.** Rechuter est normal, la réussite se
   construit sur plusieurs tentatives, et l'app le dit sans dramatiser.

## 7. Ce qui reste à faire, de la recherche vers le produit

- Faire revenir la bonne croyance au bon moment (après un protocole de stress,
  la croyance « la cigarette me détend »).
- Un vrai suivi des déclencheurs sociaux, cités comme la cause de rechute la
  plus puissante.
- Les notifications, impossibles sur une page web, qui permettraient de
  prévenir la veille d'un jour difficile. C'est le premier argument pour
  sortir du navigateur vers une vraie application.

Aucune de ces briques ne doit jamais transformer l'arrêt en privation, ni
culpabiliser une rechute. Ce sont les deux principes qui tiennent tout le
reste.
