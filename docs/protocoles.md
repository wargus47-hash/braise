# Les huit protocoles : raisonnement, leviers, limites

Ce document existe pour que les choix faits dans [`src/protocols.js`](../src/protocols.js)
soient auditables. Chaque protocole y est justifié par le mécanisme qu'il vise,
pas par une intuition sur « comment on gère une émotion ».

Il est destiné à être contesté. Si une ligne te paraît fausse, elle l'est
peut-être : corrige le protocole, puis corrige cette page.

**Attention.** Ce document explique le raisonnement, donc il emploie du
vocabulaire technique. Les textes de l'app, eux, n'en emploient aucun. Les
deux registres ne doivent jamais être confondus : la règle d'écriture de
l'interface est rappelée en tête de `src/protocols.js`, et elle prime.

---

## Le principe de départ

**Une envie de cigarette n'est pas une entité unique.** Sept états très
différents produisent le même geste, et ils n'ont pas le même mécanisme
physiologique dessous. Les traiter pareil, c'est appliquer un remède moyen à
sept problèmes distincts, ce qui revient à ne traiter correctement aucun.

D'où la règle qui gouverne tout le reste :

> Le protocole agit sur le mécanisme de l'état, pas sur « l'émotion ».

Conséquence directe et contre-intuitive : **ralentir la respiration est
mauvais pour l'ennui.** Un état d'activation basse n'a pas besoin d'être
calmé, il a besoin d'être engagé. Un protocole unique de respiration lente
aurait aggravé un cas sur sept.

## L'exercice commence à la première seconde

C'est la règle la plus importante du fichier, et il a fallu deux retours de
test pour y arriver.

Au départ, chaque protocole s'ouvrait sur douze à vingt secondes
d'explication. Premier retour : trop long. J'ai ramené les ouvertures à six
ou huit secondes. Deuxième retour, sans ambiguïté : **encore trop long.**

Le second retour était le bon, et il disait quelque chose que le premier
correctif n'avait pas compris. Le problème n'était pas la longueur de
l'attente, c'était **l'existence même d'une attente**. Quelqu'un qui ouvre
l'app est déjà en train de craquer : il n'a pas besoin qu'on lui présente le
programme, il a besoin qu'il se passe quelque chose.

Il n'y a donc plus aucun pas d'introduction. **Le premier pas est déjà un
geste**, et la phrase qui explique vit dans son texte, où elle se lit pendant
qu'on agit.

| Protocole | Ce qui s'affiche à la seconde zéro |
| --- | --- |
| Stress | Le rond respire déjà, « Prends l'air », 1 sur 4 |
| Ennui | « Bouge vite, sans réfléchir. » |
| Colère | Le cycle serrer et lâcher est lancé, 1 sur 4 |
| Vide | « Mets une main sur ton cœur et l'autre sur ton ventre. » |
| Les autres | « Elle te donnait quoi, exactement ? » |
| Habitude | « Ne fais rien du tout. » |
| Fatigue | « Ne fais rien de plus que respirer. » |

Le protocole du stress ouvrait sur « Ton corps est en alerte. On le fait
redescendre tout de suite. » pendant huit secondes de lecture. Cette phrase
est maintenant le texte du premier exercice : le rond respire, on suit, et on
lit l'explication en respirant.

**Une vérification automatique interdit le retour en arrière** : elle
avertit si le premier pas d'un protocole dure moins de vingt secondes, un pas
aussi court ne pouvant rien contenir d'autre qu'une phrase à lire.

### Ce que ça change pour le coupe-feu

Le coupe-feu remplaçait le premier pas, ce qui n'a plus de sens maintenant
que celui-ci est un exercice long. Il se place donc **devant** le protocole,
et le dernier pas est rogné de sa durée. On préfère raccourcir la phrase de
clôture plutôt que l'exercice, et le total reste à quatre-vingt-dix secondes
par construction.

Ça reste cohérent avec la règle : à forte intensité, le coupe-feu est
lui-même un geste immédiat. « Va mettre de l'eau froide sur tes poignets »,
« Lève-toi », « Pose ton verre ». Rien à lire avant d'agir, là non plus.

## L'arc commun

Chaque protocole suit quatre mouvements, dans cet ordre :

1. **Arriver** : nommer ce qui se passe dans le corps, sans le juger
2. **Agir** : le geste propre au mécanisme, c'est le bloc le plus long
3. **Revenir** : regarder ce qui a bougé, sans chercher à le déplacer
4. **Refermer** : une phrase qui ne promet rien

Le corps apprend la forme au bout de quelques passages, ce qui rend les
protocoles plus rapides à suivre. Le contenu, lui, reste propre à chaque état.

## Les deux entrées selon l'intensité

Au-delà de l'intensité 4 sur 5, le premier pas est remplacé par un
**coupe-feu**.

La raison est simple : à ce niveau d'activation, demander à quelqu'un de
nommer, de chercher ou de réfléchir ne marche pas. Les fonctions exécutives
sont les premières à décrocher. On fait donc chuter l'activation d'abord, avec
le geste le plus grossier et le plus rapide disponible, et on ne pose des
questions qu'ensuite.

Chaque coupe-feu dure exactement aussi longtemps que le pas qu'il remplace,
pour que le protocole tombe toujours sur 90 secondes. Une vérification
automatique le contrôle à chaque démarrage en développement.

---

## Stress

**Mécanisme** : activation sympathique. Rythme cardiaque et respiratoire
montés, mâchoire et épaules serrées.

**Levier : l'expiration allongée.** C'est le levier le plus rapide et le plus
fiable qu'on ait sur le système nerveux autonome : la fréquence cardiaque
monte à l'inspiration et descend à l'expiration, donc allonger la sortie
d'air déplace mécaniquement l'équilibre vers le parasympathique. Le protocole
utilise la double inspiration nasale suivie d'une expiration longue, la forme
qui produit l'effet le plus net en le moins de cycles.

**Coupe-feu** : le froid sur les poignets et la nuque, qui fait descendre le
rythme cardiaque en quelques secondes sans demander aucune coordination.

**Ce que le protocole ne fait pas** : il ne touche pas à la cause du stress.
Il baisse l'activation, ce qui rend la cause abordable. Ce n'est pas la même
chose et le texte ne prétend pas l'inverse.

## Ennui

**Mécanisme** : de l'attention qui cherche où se poser sans y arriver. Ce
n'est pas une absence de stimulation : c'est un défaut d'engagement. Une
personne qui s'ennuie devant un flux de vidéos est massivement stimulée.

**Levier : l'activation puis une tâche solvable.** D'abord vingt secondes de
mouvement rapide pour relancer l'éveil, puis un micro-défi précis : trouver
trois choses exactement de la même couleur. Le fait que la tâche soit
*résoluble* est le point. Une consigne vague, « regarde autour de toi », ne
capte pas l'attention ; une contrainte nette la capte.

**Coupe-feu** : se lever, avant même de lire la suite. Le changement de
posture fait plus qu'une consigne mentale de plus.

**Le piège évité** : c'est le seul protocole où la respiration lente est
contre-indiquée. On la place à la fin, une fois l'engagement obtenu, et le
texte précise « sans la ralentir ».

## Colère

**C'est ici que j'ai corrigé une erreur.** La première version faisait serrer
les poings très fort et souffler bruyamment, sur l'idée qu'il fallait « faire
sortir » la colère. C'est l'hypothèse cathartique, et elle est contredite par
les données : les activités qui *augmentent* l'activation, taper, crier,
frapper un coussin, entretiennent la colère et l'agressivité au lieu de les
évacuer. Ce sont les activités qui *font descendre* l'activation qui
fonctionnent.

**Mécanisme** : activation haute doublée de rumination.

**Levier : la baisse d'activation.** Le protocole garde le geste de
contraction, mais en inverse explicitement le sens : *c'est le lâcher qui
travaille, pas le serrage*. La contraction n'est là que pour rendre le
relâchement perceptible. S'ensuit une expiration allongée, quatre temps pour
entrer et huit pour sortir.

**Coupe-feu** : le froid, pas l'exercice intense. L'effort violent est un
outil de crise classique, mais sur la colère précisément, les activités qui
montent l'activation ne font pas leurs preuves. Le froid est sans ambiguïté.

**Le texte de clôture ne dit pas que la colère est partie** : « elle n'a pas
eu besoin d'une cigarette pour être tenue ». C'est délibéré. Une colère a
souvent une raison légitime, et l'app n'a pas à la dissoudre.

## Vide

**Mécanisme** : activation basse, contact au corps coupé. C'est l'état le plus
proche de la dissociation, et le plus mal servi par les conseils habituels.

**Levier : rétablir la sensation, pas l'énergie.** Trois gestes dans cet
ordre : le contact de sa propre main sur le sternum et le ventre, puis une
orientation lente du regard, puis nommer quatre choses. Le contact
auto-apaisant produit un effet mesurable sur le stress physiologique, comparable
à celui d'un contact reçu de quelqu'un d'autre, ce qui compte quand on est
seul à 23 h.

L'orientation lente du regard est empruntée au travail somatique sur le
trauma : le mouvement volontaire et ralenti de la tête et des yeux sur
l'environnement ramène la sensation de sécurité plus efficacement qu'une
consigne de détente.

**Coupe-feu** : les deux pieds à plat, appuyer, sentir le sol pousser en
retour. Le point de contact le plus simple qui existe.

**Le piège évité** : secouer quelqu'un qui est dans le vide ne le remplit pas.
C'est le protocole le plus lent des huit, volontairement.

## Les autres (envie sociale)

**Mécanisme** : réflexe déclenché par le contexte : le lieu, l'heure, le
groupe. Le corps ne demande rien ; la scène, si.

**Levier : la réponse concurrente et la phrase toute prête.** On ne supprime
pas un geste, on lui donne un remplaçant : les mains occupées par un verre,
des clés, les doigts croisés. Interdire sans remplacer laisse un vide que le
geste vient reprendre.

Le dernier pas fait préparer une phrase, et le choix des mots n'est pas
décoratif : **« je ne fume pas » tient mieux que « j'essaie d'arrêter ».** La
première formule énonce une identité et ferme la question ; la seconde décrit
un effort en cours et invite l'insistance. L'écart de tenue entre ces deux
formulations est l'un des effets les plus reproductibles du domaine.

**Coupe-feu : l'alcool.** C'est le facteur qui fait sauter les décisions le
plus vite, plus vite que le stress. Le protocole ouvre donc là quand
l'intensité est haute : poser le verre quatre-vingt-dix secondes, et le
reprendre après. Rien de plus.

**La perte du rituel, traitée à part de l'envie.** Ce que décrit le vécu des
fumeurs n'est pas seulement une réactivité au contexte : c'est un deuil. La
pause avec les collègues disparaît, et avec elle une complicité, d'où la
peur d'être mis à l'écart. Beaucoup se retirent alors du rituel entièrement,
ce qui est l'erreur : c'est en s'en retirant qu'on transforme l'arrêt en
perte sociale, et une perte finit toujours par se réclamer.

Le protocole encode donc l'inverse, deux fois. Au pas 3 : *« occupe tes
mains, et ne quitte pas la pause »*. Et en clôture : **« le rituel n'était
pas la cigarette. C'était la pause. Elle t'appartient toujours. »** C'est le
seul endroit de l'app qui dit à quelqu'un d'aller quand même se mettre
dehors avec les autres.

## Automatique

**Mécanisme** : habitude déclenchée par un indice, exécutée hors conscience.
Il n'y a pas d'émotion dessous, et c'est ce qui rend cet état particulier :
travailler sur le ressenti ne donne rien puisqu'il n'y en a pas.

**Levier : repérer l'indice, puis poser un « si ça, alors ça ».** Vingt
secondes d'immobilité complète pour rendre l'automatisme visible, puis la
recherche de ce qui précédait le geste, le café posé, la portière qui claque.

Le pas décisif est le quatrième : formuler à voix haute *« la prochaine fois
que ça arrive, je fais ça »*, en entier, avec les vrais mots. Ce format
précis, le plan si-alors, est l'un des leviers de changement de
comportement les mieux établis, et il fait nettement mieux qu'une bonne
résolution générale. C'est aussi le seul pas de toute l'app qui construit
quelque chose pour plus tard au lieu de traiter l'instant.

**Le texte de clôture est le seul qui annonce une répétition** : « il en
faudra d'autres ». Une habitude ne se coupe pas en une fois, et prétendre le
contraire garantit la déception au prochain déclenchement.

## Fatigue (épuisement)

**C'est la septième catégorie, ajoutée après coup.** Les six premières
venaient du dossier de vision. Celle-ci vient d'un constat : la fatigue
mentale accumulée est un déclencheur à part entière, et elle n'avait sa place
dans aucune des six. Ce n'est ni du stress, ni de l'ennui, ni du vide.

**Mécanisme** : la capacité à décider est vide. Le point important est qu'elle
opère indépendamment du manque de nicotine : plus on est épuisé mentalement,
moins il reste de ressources pour ne pas suivre l'automatisme, même quand le
manque physique est loin derrière. C'est un facteur régulièrement cité comme
sous-estimé.

**Levier : retirer de la demande.** C'est le seul protocole conçu pour
demander moins que les autres, et c'est le cœur de sa conception : un
protocole exigeant appliqué à quelqu'un d'épuisé aggrave précisément l'état
qu'il prétend traiter. Il compte quatre pas au lieu de cinq, aucun exercice à
compter, aucune recherche à faire. Le seul geste proposé est de s'adosser.

Le coupe-feu va plus loin encore : il retire jusqu'à la décision de quoi
faire, et jusqu'au fait de tenir le téléphone. *« Pose-le sur tes genoux et
ne le tiens plus. Regarde la braise. »* C'est le seul moment de l'app où
l'orbe devient l'activité plutôt que le décor.

**Le premier pas fait une distinction qui compte** : *« tu n'as pas craqué,
tu es vide, ce n'est pas la même chose »*. Confondre les deux produit de la
culpabilité là où il n'y a qu'une réserve épuisée.

---

## Le vocabulaire : ne jamais définir l'état par ce qui manque

Un point revient dans la littérature grand public sur le sevrage, et il est
plus structurant qu'il n'en a l'air : **tant que la personne vit l'arrêt
comme un sacrifice, elle reste dépendante psychologiquement, quelle que soit
la méthode employée au départ.** Ce n'est pas l'envie qui finit par céder,
c'est le cadrage.

C'est directement la thèse de Braise, l'envie n'est pas un ennemi à
combattre, mais l'interface la contredisait par endroits. Le compteur
principal, le mot le plus lu de toute l'app, était libellé **« sans fumer
depuis »** : un état défini par une absence, affiché en grand, plusieurs fois
par jour.

Trois formulations corrigées :

| Avant | Après | Pourquoi |
| --- | --- | --- |
| Sans fumer depuis | **Ton corps travaille depuis** | Une activité en cours plutôt qu'un manque, et le lien direct avec les mesures juste en dessous |
| 3 envies traversées sans cigarette | **3 envies traversées jusqu'au bout** | Une chose menée à terme, pas une abstention |
| Le corps a décroché sans cigarette | **Le corps est redescendu tout seul** | Une capacité constatée, pas une privation supportée |

Le mot « résister » n'apparaît qu'une seule fois dans toute l'app, dans le
protocole de l'épuisement, et c'est pour dire qu'il ne s'applique pas :
*« résister demande des ressources, et il n'en reste pas »*.

Ce qui relève du cadrage profond, pourquoi cette personne-là veut arrêter,
et ce qu'elle gagne qui vaut plus qu'une cigarette, n'est pas ici. C'est le
travail de la Phase 0, et aucune formulation d'interface ne le remplacera.

## « Juste une » : le moment que les protocoles ne peuvent pas atteindre

Ce qui met fin aux longues séries n'est pas une envie. C'est une pensée, et
elle arrive **quand tout va bien** : « je gère, j'en fume une et je
m'arrête ». C'est précisément parce qu'elle survient dans un moment calme
qu'elle est convaincante, et c'est aussi pour ça que le reste de l'app ne
peut rien pour elle. Il n'y a ni pic à traverser ni émotion à décharger, donc
rien qui donne envie d'ouvrir un protocole.

L'app lui donne donc sa propre porte, disponible en permanence depuis le
tableau de bord : *« je me dis que je pourrais en fumer une »*.

L'écran ne fait qu'une chose : poser côte à côte ce que la personne regarde
en ce moment, sa durée, ses trois courbes, aux valeurs réelles, et ce que
la phrase propose. Il nomme aussi le mécanisme : les récepteurs gardent la
trace, une seule suffit à la réveiller, et c'est pour ça que « juste une » ne
reste presque jamais une.

**Trois précautions de conception :**

1. **Il dit explicitement qu'il n'est pas un avertissement**, « la décision
   reste la tienne ». Un écran qui culpabilise ne sera ouvert qu'une fois.
2. **Il offre une sortie vers la capture d'envie**, « en fait, c'est une
   envie ». Parfois la pensée en est bien une, déguisée en raisonnement.
3. **Il permet de déclarer une cigarette depuis là**, sans changer de ton.
   Quelqu'un qui fume quand même doit pouvoir le dire d'ici sans se sentir
   plus mal qu'en arrivant.

Ce qui manque, et qui ne peut pas être construit à ce stade : l'app ne peut
pas *aller chercher* quelqu'un dans ce moment-là. Il faut que la personne
ouvre l'app d'elle-même, alors même que rien ne la pousse à le faire. Une
notification au bon moment relève de la Phase 2.

## La langue de l'app

Un premier test auprès d'utilisateurs a renvoyé un reproche net : les mots
n'étaient pas assez clairs. C'était juste. L'app était écrite dans une langue
d'essai, pas dans une langue qu'on lit quand on est en train de craquer.

Le tableau de bord affichait « monoxyde de carbone », « capacité
respiratoire » et « récepteurs dopaminergiques ». Trois termes exacts, et
trois termes que personne ne comprend au moment où il en aurait besoin. Ils
sont devenus « le gaz toxique dans ton sang », « ton souffle » et « ton
cerveau », chacun expliqué en une phrase juste en dessous.

La règle appliquée partout, et rappelée en tête de `src/protocols.js` :

> Une idée par phrase. Des mots de tous les jours. Aucun terme technique qui
> ne soit expliqué juste après. Le test : est-ce qu'un enfant de six ans
> comprendrait la consigne ?

Les noms des déclencheurs ont suivi. « Envie sociale » est devenu « Les
autres », « Automatique » est devenu « Habitude », « Épuisement » est devenu
« Fatigue ». Les cinq niveaux d'intensité, qui disaient « présent » et
« insistant », disent maintenant « ça me gêne un peu » et « c'est dur ».

Ce que ce travail ne change pas : le contenu des protocoles, leurs durées,
leurs mécanismes. Seulement la façon de les dire.

## Plaisir : le protocole qui ne décharge rien

C'est le premier ajout venu d'un vrai retour de fumeur. Une personne a dit ne
se reconnaître dans aucune catégorie : elle a envie de fumer **quand tout va
bien**, dans un moment de calme et de plaisir. Le café en terrasse, le verre
entre amis, la clope après le repas.

Elle avait raison, et l'angle mort était flagrant : **les sept premières
catégories sont toutes négatives ou neutres.** L'app traitait la
cigarette-douleur et avait oublié la cigarette-plaisir, qui est pourtant un
des grands types de tabagisme.

**Mécanisme** : une association apprise entre un moment agréable et la
cigarette. Ce n'est ni un manque à combler ni une émotion à décharger. Un
petit manque commence dans le bon moment, la cigarette le soulage, et ce
soulagement se confond avec le plaisir. La personne croit alors que la
cigarette ajoute au moment, alors qu'elle s'y est seulement greffée.

**Le piège de conception, et la raison d'être de cette entrée** : ce
protocole ne doit **rien faire redescendre**. Tous les autres font chuter une
tension, une colère, une agitation. Ici, la personne se sent bien. Lui
imposer une respiration pour se calmer, ou de l'eau froide, ce serait lui
casser son moment, donc la punir de se sentir bien. C'est l'inverse du but.

Conséquence : **ni guide respiratoire, ni coupe-feu.** Il n'y a pas
d'activation haute à ramener, et forcer un rythme interromprait le calme. Le
code accepte déjà un protocole sans coupe-feu ; c'est le seul dans ce cas.

**Le levier** est celui du protocole social, appliqué au plaisir pur :
séparer le plaisir de la cigarette, et constater que le moment tient sans
elle. Quatre temps qui prolongent le bon moment au lieu de le couper, jusqu'à
la clôture : *« Il est toujours là. Toujours aussi bon. Et tu ne l'as pas
coupé pour aller fumer. »*

**Le ton est le point le plus délicat de tout le fichier.** Aucune trace de
morale, aucun « tu crois que c'est bien mais c'est un piège ». Le moment est
réellement bon, et on le dit. La bascule tient dans une phrase factuelle : la
cigarette n'a pas rendu ce moment agréable, il l'était déjà, elle a juste
appris à venir s'y poser.

## La braise guide, elle ne décore pas

Deuxième reproche du test, aussi net que le premier : les consignes de
respiration n'étaient pas suivables. Le texte disait « prends l'air par le
nez, souffle par la bouche », la braise respirait au bon rythme juste
au-dessus, et **rien n'indiquait qu'il fallait la suivre**. Elle passait pour
une décoration.

C'était un vrai défaut de conception. Une consigne comme « fais-le trois
fois » laisse la personne compter toute seule, au moment précis où elle a le
moins de ressources pour compter quoi que ce soit.

Quand un pas demande un rythme, il porte maintenant un `guide` :

```js
guide: {
  cycle: [
    { mot: "Prends l'air", ouvre: true,  duree: 3 },
    { mot: 'Souffle',      ouvre: false, duree: 7 },
  ],
}
```

Trois choses changent alors à l'écran :

1. **La braise cesse de respirer dans son coin et obéit.** Elle grossit
   pendant exactement les trois secondes d'inspiration, rétrécit pendant les
   sept d'expiration, en mouvement linéaire pour qu'on puisse caler sa propre
   respiration dessus au lieu de deviner. Son amplitude passe de 9 % à 34 %,
   parce qu'un mouvement discret ne se suit pas.
2. **Le mot à faire s'affiche en son centre**, avec le nombre de secondes qui
   restent. On regarde le rond, le rond dit quoi faire.
3. **Les répétitions sont comptées** : « 2 sur 3 ». Plus personne n'a à tenir
   le compte.

Le même mécanisme sert à autre chose que la respiration. Dans le protocole de
la colère, le cycle est « Serre » cinq secondes pendant que la braise
rétrécit, « Lâche » cinq secondes pendant qu'elle grossit. Le geste et l'image
disent la même chose.

**Une contrainte à respecter en modifiant les protocoles** : la durée d'un
cycle doit diviser celle du pas, sinon la dernière répétition est coupée au
milieu. Une vérification automatique le signale en développement.

**Les pas volontairement non guidés restent non guidés.** Le deuxième pas du
protocole de la fatigue dit « ne fais rien de plus que respirer, pas
d'exercice, pas de comptage ». Lui imposer un rythme contredirait tout son
principe.

## Pourquoi la braise grandit, et pourquoi ce n'est pas un animal

L'idée de départ était un petit animal qui grandit au fil des réussites,
comme l'arbre de Forest. L'intention est juste : le tableau de bord ne parle
qu'en chiffres, il manquait une représentation vivante du chemin parcouru.

La forme, elle, ne convenait pas, pour trois raisons.

**Un animal qu'on mérite réinstalle le cadrage de la privation.** On a retiré
« sans fumer depuis » précisément parce que définir l'état par ce qui manque
entretient la dépendance psychologique. Une récompense qu'on gagne en
résistant transforme l'arrêt en performance, ce qui est le même piège sous
une autre forme.

**Un animal qui souffre rend la rechute culpabilisante.** C'est
l'objection décisive. S'il maigrit, s'attriste ou meurt quand on fume, l'app
devient punitive au moment exact où elle ne doit pas l'être. Une app de
concentration peut se permettre de tuer un arbre ; une app de sevrage ne peut
pas laisser croire à quelqu'un qu'il a tué quelque chose. Et celui qui
culpabilise cesse d'ouvrir l'app, donc on perd la personne qui en a le plus
besoin.

**Un animal entre en concurrence avec la braise.** Le dossier de vision est
explicite : c'est le seul élément animé, et il porte toute l'émotion à lui
seul. Deux êtres vivants coupent l'identité en deux.

### La version retenue

C'est la braise qui grandit et change, avec deux entrées distinctes :

| Entrée | Effet |
| --- | --- |
| Le temps sans fumer | Sa couleur et son rythme, du rouge vif agité à l'or lent |
| Les envies traversées | Sa taille, de 96 à 148 pixels |

Six âges, alignés sur la réalité du sevrage : braise vive, braise haute,
braise qui tient, braise calme, braise douce, braise de fond. L'app annonce
le prochain changement, ce qui donne un horizon sans rien promettre.

**La règle qui fait tenir l'ensemble : elle ne meurt jamais.** Après une
cigarette, elle redevient chaude, parce que c'est vrai et que le corps
repart bien de zéro. Mais **elle garde sa taille**, parce que les envies
traversées ne s'effacent pas. C'était déjà la règle du stockage, elle devient
une règle visible.

Vérifié : après 120 jours et 22 envies, une rechute fait passer la braise de
dorée à orange en conservant exactement ses 127 pixels.

## Contre-indications et précautions

**Le froid.** Les protocoles disent *poignets et nuque*, jamais l'immersion du
visage ni l'apnée. L'immersion faciale en eau froide déclenche un réflexe de
plongée qui ralentit fortement le cœur, c'est efficace, mais c'est
déconseillé en cas de trouble cardiaque ou de trouble du comportement
alimentaire. Sur poignets et nuque, l'effet est plus doux et sans ce risque.
**Ne remplace pas cette consigne par une immersion sans reprendre cette
question.**

**L'effort intense** n'apparaît que dans le protocole de l'ennui, où
l'activation est le but. Il est volontairement absent de celui de la colère.

**La respiration.** Aucun protocole ne demande de retenir son souffle. Les
apnées et hyperventilations volontaires sont écartées : le bénéfice est
discutable et les effets indésirables, vertiges, malaise, sont réels.

**Ce que l'app n'est pas.** Aucun de ces protocoles ne traite une dépendance
physique à la nicotine, une dépression, ni un trouble anxieux. Le protocole
« vide », en particulier, peut soulager un état qui relève d'un
accompagnement. L'app ne doit jamais laisser croire qu'elle suffit.

---

## La chronologie du sevrage

Le tableau de bord affiche, au-dessus des mesures du corps, où en est la
personne dans la **difficulté**, pas seulement dans la réparation. La raison
est concrète : quelqu'un au deuxième jour voyait « monoxyde de carbone
normalisé, 2 % de capacité respiratoire » pendant qu'il traversait le pire
moment du sevrage. Techniquement exact, et complètement sourd.

Les six phases, dans [`src/sevrage.js`](../src/sevrage.js) :

| Phase | Bornes | Ce qu'elle dit |
| --- | --- | --- |
| Les premières heures | 0 – 24 h | Le plus dur n'est pas encore là |
| Le pic | J1 – J4 | Ce que tu traverses est le maximum |
| Fin de la première semaine | J4 – J8 | La fenêtre où les reprises sont les plus fréquentes |
| Le manque physique s'efface | J8 – J21 | Ce qui reste devient contextuel |
| Le terrain contextuel | J21 – J90 | Plus long à défaire, moins douloureux |
| La vigilance discrète | J90 et au-delà | Le risque ressemble à « j'en fume une, je gère » |

Deux choix méritent d'être signalés.

**« Ce que tu traverses en ce moment est le maximum de ce que tu
traverseras. »** C'est l'information la plus utile de tout le tableau de bord
au moment où elle s'affiche, et c'est aussi la plus vérifiable, le pic du
manque physique se situe autour du deuxième au troisième jour.

**La dernière phase ne rassure pas, elle avertit.** Passé trois mois, le
risque ne ressemble plus à une envie : il ressemble à un moment de confiance.
« J'en fume une, je gère » précède le plus souvent une reprise complète, et
elle arrive quand tout va bien. C'est la seule phase dont le texte se durcit
au lieu de s'adoucir.

**Sur les sources.** Les bornes viennent de synthèses de sources spécialisées
sur le sevrage, pas d'une lecture directe des études. L'app affiche donc
« repères moyens » et non une attribution institutionnelle : citer une
autorité de santé de seconde main dans l'interface d'une app de santé serait
une garantie qu'on n'est pas en mesure de donner.

---

## Ce qui reste ouvert

- **Les 90 secondes** sont un cadre, pas une donnée physiologique. Un pic
  d'envie dure plutôt trois à cinq minutes, ce qui fait de la seconde passe
  la norme et non le rattrapage, et c'est maintenant ce que dit le texte de
  l'écran de fin. Le format de 90 secondes vaut parce qu'il est tenable, pas
  parce que 90 est un chiffre juste.
- **Le texte à lire** est probablement le mauvais canal pour du somatique. On
  demande au corps de lâcher tout en obligeant les yeux à fixer un écran.
  Une haptique rythmée sur la respiration, ou une voix, lèverait cette
  contradiction.
- **Aucun de ces protocoles n'a été évalué.** Les leviers sur lesquels ils
  s'appuient le sont ; leur assemblage en séquences de 90 secondes, non. Les
  données avant/après collectées par l'app sont la première façon de
  commencer à le savoir, d'abord sur toi, ensuite sur d'autres.
