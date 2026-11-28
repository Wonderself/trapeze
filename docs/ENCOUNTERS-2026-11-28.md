# Rencontres et côte vivante — 28 novembre 2026

La nouvelle demande veut davantage de variations, un singe qui aide à monter
plus haut, des mouvements naturels et des détails drôles. Elle demande aussi
une chute dans l'eau suivie d'un requin qui mange le personnage. L'amélioration
doit préserver la facilité de JUMP et le choix facultatif de SALTO.

## Jeu

Chaque district de douze barres comporte une progression lisible : départs
simples, anneaux facultatifs, rencontre avec le singe, réception plus haute,
traversées puis supports mobiles. Le singe est visible en amont. Son appui sur
la barre et son contact avec l'épaule sont mesurés avant l'impulsion ; le héros
ne se téléporte pas vers la cible. La préparation, l'extension et le recul du
singe accompagnent réellement le vol plus long. Les mains et le COM restent
contraints comme dans la version précédente.

Un anneau donne 150 points si le corps articulé traverse entièrement son
ouverture. Le salto peut faciliter le passage ; manquer ce bonus ne fait pas
échouer une prise ordinaire. Les fenêtres généreuses de JUMP sont conservées.

Les inspirations sportives sont la préparation du swing, la libération,
l'extension et le groupé. Le [straight jump et ses variantes](https://www.flying-trapeze.com/tricks/catches/straight-jumps/straight-jump)
et le [layout](https://www.flying-trapeze.com/tricks/catches/back_somersaults/layout)
servent de références de pose. L'assistance animale et les impulsions bornées
sont des inventions de jeu. Aucune pose n'est présentée comme un knee-hang
sans suspension réelle par les genoux.

## Eau et requins

La descente part du vrai COM et de sa vitesse. L'impact attend le premier point
du corps qui atteint la surface. Le personnage ralentit dans l'eau, remonte
avec tête et bras visibles puis réagit au requin. La gueule articulée rejoint
la vraie tête avant la disparition et la gerbe. Il n'y a ni sang ni gore.
La caméra revient vers le trapèze pendant l'occlusion ; la première récupération
du monde est gratuite, puis une chute coûte une vie. Le score est préservé.
Le nom historique `netSaves` reste compatible avec les sauvegardes et les tests.

Le bouton secondaire **DIVE** se trouve uniquement en pause. Il libère le
personnage depuis sa position et sa vitesse réelles, en attendant si nécessaire
que sa trajectoire dégage le ponton de départ. Il ne rajoute pas une commande
permanente à l'écran de jeu.

## Détails et ressources

La côte comprend pélicans avec poisson et perchoir, perroquet posé derrière
l'action, oiseaux articulés, petits bancs de poissons et sauts hors de l'eau,
canard flottant, crabe sur une planche, passagers de bateaux et accessoires de
café, poissonnerie et surf. Les personnages humains et leurs six cartes natives
de peau et de cheveux restent ceux de la release précédente.

Animaux, requins, gouttes, brume et effets sont créés une fois puis réutilisés.
La mise en pause arrête leur temps de jeu. Les captures du moteur à pas fixe
permettent de lire les mouvements ; elles ne mesurent pas les performances
d'un téléphone physique.

## Vérification

Les contrôles couvrent physique et prises des deux gabarits, contact réel du
singe avant lancement, conservation de la trajectoire balistique, mouvement
des receveurs, bonus géométriques, chute et impact continus, pause dans l'eau,
alignement de la gueule, vies/score et répétitions sans croissance des pools.
Les contrôles préexistants restent actifs : appuis naïfs, neuf scénarios
d'entrées réelles, tour de 47 transferts, responsive, migrations PWA et hors ligne.

Les séquences natives sur téléphone sont relues visuellement en complément des
tests. Le statut de publication est établi par le workflow Pages et la comparaison
des octets publics avec l'artefact exact ; une copie de revue locale ne suffit pas.

La copie canonique de cette passe contient `assets/index-DIHnraq0.js`
(SHA-256 `7712be22e0ab8e56345d31246ae23bb564714a6bc43cfce97dde8f55fd5b96eb`).
Les contrôles CPU passent : parcours de 47 prises aux deux tailles à 30/60/120 Hz,
18 tests du rig, 18 tests de mouvement et 9 tests singe/eau. La revue native
de `CDUo28Sp`, avant le seul ajustement de hauteur de mousse, passe
28 transferts par vraies entrées, les envols assistés,
les bonus des anneaux et les excursions des receveurs mobiles. Le nouvel outil
de chute distingue la fin de partie attendue d'une récupération gratuite ;
la CI rejoue les cinq chutes, le Replay et tous les contrôles préexistants.

Au départ, le cadrage comparatif 390 × 844, DPR 2, effets complets passe de
186 à 204 appels de rendu (+18). Les pools augmentent les objets de scène de
810 à 946, sans croissance pendant le parcours. Ce budget mesuré ne constitue
pas une mesure des FPS sur appareil réel. Les films et traces de revue sont
conservés dans les artefacts de contrôle ; le décor a aussi été revu par séquence
réelle, avec corrections de l'orientation du singe et du pli des ailes.

La revue du film a révélé une intersection entre les crêtes de l'océan et le
plan de mousse. La mousse est placée au-dessus de leur enveloppe maximale,
avec test de profondeur conservé : les triangles d'eau ne découpent plus ses
anneaux, et le requin ainsi que le corps continuent de l'occulter.
