# Les six protocoles — raisonnement, leviers, limites

Ce document existe pour que les choix faits dans [`src/protocols.js`](../src/protocols.js)
soient auditables. Chaque protocole y est justifié par le mécanisme qu'il vise,
pas par une intuition sur « comment on gère une émotion ».

Il est destiné à être contesté. Si une ligne te paraît fausse, elle l'est
peut-être : corrige le protocole, puis corrige cette page.

---

## Le principe de départ

**Une envie de cigarette n'est pas une entité unique.** Six états très
différents produisent le même geste, et ils n'ont pas le même mécanisme
physiologique dessous. Les traiter pareil, c'est appliquer un remède moyen à
six problèmes distincts — ce qui revient à ne traiter correctement aucun.

D'où la règle qui gouverne tout le reste :

> Le protocole agit sur le mécanisme de l'état, pas sur « l'émotion ».

Conséquence directe et contre-intuitive : **ralentir la respiration est
mauvais pour l'ennui.** Un état d'activation basse n'a pas besoin d'être
calmé, il a besoin d'être engagé. Un protocole unique de respiration lente
aurait aggravé un cas sur six.

## L'arc commun

Chaque protocole suit quatre mouvements, dans cet ordre :

1. **Arriver** — nommer ce qui se passe dans le corps, sans le juger
2. **Agir** — le geste propre au mécanisme, c'est le bloc le plus long
3. **Revenir** — regarder ce qui a bougé, sans chercher à le déplacer
4. **Refermer** — une phrase, qui ne promet rien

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

**Mécanisme** — activation sympathique. Rythme cardiaque et respiratoire
montés, mâchoire et épaules serrées.

**Levier — l'expiration allongée.** C'est le levier le plus rapide et le plus
fiable qu'on ait sur le système nerveux autonome : la fréquence cardiaque
monte à l'inspiration et descend à l'expiration, donc allonger la sortie
d'air déplace mécaniquement l'équilibre vers le parasympathique. Le protocole
utilise la double inspiration nasale suivie d'une expiration longue, la forme
qui produit l'effet le plus net en le moins de cycles.

**Coupe-feu** — le froid sur les poignets et la nuque, qui fait descendre le
rythme cardiaque en quelques secondes sans demander aucune coordination.

**Ce que le protocole ne fait pas** — il ne touche pas à la cause du stress.
Il baisse l'activation, ce qui rend la cause abordable. Ce n'est pas la même
chose et le texte ne prétend pas l'inverse.

## Ennui

**Mécanisme** — de l'attention qui cherche où se poser sans y arriver. Ce
n'est pas une absence de stimulation : c'est un défaut d'engagement. Une
personne qui s'ennuie devant un flux de vidéos est massivement stimulée.

**Levier — l'activation puis une tâche solvable.** D'abord vingt secondes de
mouvement rapide pour relancer l'éveil, puis un micro-défi précis : trouver
trois choses exactement de la même couleur. Le fait que la tâche soit
*résoluble* est le point. Une consigne vague — « regarde autour de toi » — ne
capte pas l'attention ; une contrainte nette la capte.

**Coupe-feu** — se lever, avant même de lire la suite. Le changement de
posture fait plus qu'une consigne mentale de plus.

**Le piège évité** — c'est le seul protocole où la respiration lente est
contre-indiquée. On la place à la fin, une fois l'engagement obtenu, et le
texte précise « sans la ralentir ».

## Colère

**C'est ici que j'ai corrigé une erreur.** La première version faisait serrer
les poings très fort et souffler bruyamment, sur l'idée qu'il fallait « faire
sortir » la colère. C'est l'hypothèse cathartique, et elle est contredite par
les données : les activités qui *augmentent* l'activation — taper, crier,
frapper un coussin — entretiennent la colère et l'agressivité au lieu de les
évacuer. Ce sont les activités qui *font descendre* l'activation qui
fonctionnent.

**Mécanisme** — activation haute doublée de rumination.

**Levier — la baisse d'activation.** Le protocole garde le geste de
contraction, mais en inverse explicitement le sens : *c'est le lâcher qui
travaille, pas le serrage*. La contraction n'est là que pour rendre le
relâchement perceptible. S'ensuit une expiration allongée, quatre temps pour
entrer et huit pour sortir.

**Coupe-feu** — le froid, pas l'exercice intense. L'effort violent est un
outil de crise classique, mais sur la colère précisément, les activités qui
montent l'activation ne font pas leurs preuves. Le froid est sans ambiguïté.

**Le texte de clôture ne dit pas que la colère est partie** : « elle n'a pas
eu besoin d'une cigarette pour être tenue ». C'est délibéré. Une colère a
souvent une raison légitime, et l'app n'a pas à la dissoudre.

## Vide

**Mécanisme** — activation basse, contact au corps coupé. C'est l'état le plus
proche de la dissociation, et le plus mal servi par les conseils habituels.

**Levier — rétablir la sensation, pas l'énergie.** Trois gestes dans cet
ordre : le contact de sa propre main sur le sternum et le ventre, puis une
orientation lente du regard, puis nommer quatre choses. Le contact
auto-apaisant produit un effet mesurable sur le stress physiologique, comparable
à celui d'un contact reçu de quelqu'un d'autre — ce qui compte quand on est
seul à 23 h.

L'orientation lente du regard est empruntée au travail somatique sur le
trauma : le mouvement volontaire et ralenti de la tête et des yeux sur
l'environnement ramène la sensation de sécurité plus efficacement qu'une
consigne de détente.

**Coupe-feu** — les deux pieds à plat, appuyer, sentir le sol pousser en
retour. Le point de contact le plus simple qui existe.

**Le piège évité** — secouer quelqu'un qui est dans le vide ne le remplit pas.
C'est le protocole le plus lent des six, volontairement.

## Envie sociale

**Mécanisme** — réflexe déclenché par le contexte : le lieu, l'heure, le
groupe. Le corps ne demande rien ; la scène, si.

**Levier — la réponse concurrente et la phrase toute prête.** On ne supprime
pas un geste, on lui donne un remplaçant : les mains occupées par un verre,
des clés, les doigts croisés. Interdire sans remplacer laisse un vide que le
geste vient reprendre.

Le dernier pas fait préparer une phrase, et le choix des mots n'est pas
décoratif : **« je ne fume pas » tient mieux que « j'essaie d'arrêter ».** La
première formule énonce une identité et ferme la question ; la seconde décrit
un effort en cours et invite l'insistance. L'écart de tenue entre ces deux
formulations est l'un des effets les plus reproductibles du domaine.

**Coupe-feu** — rester sur place. Beaucoup de gens croient devoir quitter le
groupe ; le protocole dit l'inverse, parce que sortir renforce l'idée que la
scène est ingérable sans cigarette.

## Automatique

**Mécanisme** — habitude déclenchée par un indice, exécutée hors conscience.
Il n'y a pas d'émotion dessous, et c'est ce qui rend cet état particulier :
travailler sur le ressenti ne donne rien puisqu'il n'y en a pas.

**Levier — repérer l'indice, puis poser un « si ça, alors ça ».** Vingt
secondes d'immobilité complète pour rendre l'automatisme visible, puis la
recherche de ce qui précédait le geste — le café posé, la portière qui claque.

Le pas décisif est le quatrième : formuler à voix haute *« la prochaine fois
que ça arrive, je fais ça »*, en entier, avec les vrais mots. Ce format
précis — le plan si-alors — est l'un des leviers de changement de
comportement les mieux établis, et il fait nettement mieux qu'une bonne
résolution générale. C'est aussi le seul pas de toute l'app qui construit
quelque chose pour plus tard au lieu de traiter l'instant.

**Le texte de clôture est le seul qui annonce une répétition** : « il en
faudra d'autres ». Une habitude ne se coupe pas en une fois, et prétendre le
contraire garantit la déception au prochain déclenchement.

---

## Contre-indications et précautions

**Le froid.** Les protocoles disent *poignets et nuque*, jamais l'immersion du
visage ni l'apnée. L'immersion faciale en eau froide déclenche un réflexe de
plongée qui ralentit fortement le cœur — c'est efficace, mais c'est
déconseillé en cas de trouble cardiaque ou de trouble du comportement
alimentaire. Sur poignets et nuque, l'effet est plus doux et sans ce risque.
**Ne remplace pas cette consigne par une immersion sans reprendre cette
question.**

**L'effort intense** n'apparaît que dans le protocole de l'ennui, où
l'activation est le but. Il est volontairement absent de celui de la colère.

**La respiration.** Aucun protocole ne demande de retenir son souffle. Les
apnées et hyperventilations volontaires sont écartées : le bénéfice est
discutable et les effets indésirables — vertiges, malaise — sont réels.

**Ce que l'app n'est pas.** Aucun de ces protocoles ne traite une dépendance
physique à la nicotine, une dépression, ni un trouble anxieux. Le protocole
« vide », en particulier, peut soulager un état qui relève d'un
accompagnement. L'app ne doit jamais laisser croire qu'elle suffit.

---

## Ce qui reste ouvert

- **Les 90 secondes** sont un cadre, pas une donnée physiologique. Une envie
  forte dure souvent plus longtemps, d'où la seconde passe proposée quand
  l'intensité reste haute. Le format vaut surtout parce qu'il est tenable, pas
  parce que 90 est un chiffre juste.
- **Le texte à lire** est probablement le mauvais canal pour du somatique. On
  demande au corps de lâcher tout en obligeant les yeux à fixer un écran.
  Une haptique rythmée sur la respiration, ou une voix, lèverait cette
  contradiction.
- **Aucun de ces protocoles n'a été évalué.** Les leviers sur lesquels ils
  s'appuient le sont ; leur assemblage en séquences de 90 secondes, non. Les
  données avant/après collectées par l'app sont la première façon de
  commencer à le savoir — d'abord sur toi, ensuite sur d'autres.
