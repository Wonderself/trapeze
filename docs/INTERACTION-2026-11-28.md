# Prise volontaire et risque modéré — 28 novembre 2026

La nouvelle demande trouve le jeu trop automatique et la chute presque impossible.
Elle veut davantage d'interactions, des risques modérés, plus d'éléments et de
meilleurs mouvements. La base publiée est `eabd8da`, bundle `DIHnraq0` ; le singe,
les anneaux, les requins et les sauvegardes de cette base restent présents.

## Une réception demandée par le joueur

Le même primaire suit l'action : **JUMP** sur la barre, **WAIT** en début de vol,
**GRAB** quand la main devient verte, puis **READY** si l'intention est acceptée.
**LATE** signale une fenêtre manquée. Espace, Entrée et le bouton A de la manette
suivent la même logique. SALTO garde son bouton et ne demande pas la prise à la
place du joueur.

Le départ garde son aide et son tampon. Chaque vol exige ensuite une nouvelle
pression GRAB ; maintenir JUMP ou relâcher cette touche plus tard n'arme pas la
prise. Un GRAB ne programme aucun saut suivant. Sans intention validée, le corps
passe la barre puis poursuit sa vraie chute jusqu'à l'eau et aux requins.
Aucun tirage aléatoire ne provoque de perte.

La fenêtre d'intention dure environ 630 ms. Elle commence à `max(.18, T-.65)` et
se termine à `T-.02`, avec davantage d'anticipation sur les trois premières
barres du premier tour : `max(.12, T-.90)`. Une pression trop tôt est refusée,
mais peut être retentée. Une pression acceptée reste mémorisée jusqu'au contact.
La pause fige le vol et garde cette intention ; menu, Replay et nouveau vol la
réinitialisent. Un signal discret et un halo sur la vraie barre accompagnent
l'ouverture ; couleur, icône et libellé donnent des informations concordantes.

La réception demande toujours les deux vraies paumes et la même portée. GRAB
ne déplace ni le COM ni la cible et n'ajoute aucune force en vol. Une prise
demandée près du contact donne PERFECT ; une intention plus anticipée donne GOOD.
Le premier secours par monde reste gratuit, le score est conservé et une chute
ultérieure coûte une vie. L'option secondaire Pause → DIVE reste disponible.

## Mouvement et détails

Le personnage recherche la barre et la regarde, prépare ses épaules puis ferme
les mains au contact réel. L'absorption se transmet des épaules au bassin puis
aux jambes, en gardant les paumes et le COM contraints. Les paumes suivent l'axe
réel de la barre ; doigts, ongles, semelles, regard et raccord des cheveux sont
repris sans changer les longueurs ni les masses du modèle physique.

Les oiseaux esquivent le décollage, le public et les bateaux réagissent aux
prises, les poissons et le crabe réagissent aux passages et aux chutes. Une
bouée-cloche et un cerf-volant détaillé complètent la côte. Les acteurs restent
derrière la voie de jeu et utilisent des ressources bornées. L'eau produit une
gerbe dirigée par la vraie vitesse, les requins suivent une approche courbe et
leurs nageoires laissent de petites traînées. Les temps de morsure et de reprise
restent ceux de la base.

## Contrôles

Les anciennes assertions « un seul JUMP réussit forcément » sont remplacées par
le contrat explicitement demandé. Les parcours positifs font JUMP puis GRAB ;
des cas distincts doivent prouver de véritables ratés, dès la première barre.
Le nouveau contrôle natif couvre absence, maintien, appui précoce seul et trop
tardif, correction, bords annoncés, pause, double pression et absence de saut
fantôme. Les deux tailles sont testées, avec le singe et les receveurs mobiles.

Une grille de 64 essais utilise des délais fixés avant les tests, sans lire le
planner ni choisir les appuis d'après le signal. Ses fractions de réussite
décrivent cette politique artificielle, qui inclut volontairement de mauvais
timings ; elles ne représentent pas une probabilité mesurée chez des humains.
Les séquences natives sont relues pour juger les gestes et la lisibilité.
Un pas de simulation fixe ne mesure pas les FPS d'un téléphone physique.

La publication exige encore responsive, commandes, sauvegardes, migrations PWA,
hors ligne, tour complet et comparaison des octets publics avec le build testé.

## Copie de publication et revue

Le build final est `assets/index-v0QcLfvt.js`, SHA-256
`2054a931a264526c807b1259d230c7d76527c6f1ff598ddc80f317c11604ce25`.
Les contrôles CPU passent : logique et parcours des deux tailles, contrôleur
partagé de prise, 20 tests de mouvement, 21 tests du rig/détails et 10 tests
singe/eau. La première revue native passe 32 scénarios de risque, 64 timings
fixés et 60 transferts volontaires. La CI rejoue ces contrôles sur le build final.

Les films téléphone `BdCQiJVm` montrent trois JUMP/GRAB avec réception et un
véritable oubli de GRAB, sans injection de chute. Ils précèdent uniquement
deux corrections : Enter répété sur le bouton focalisé ne doit pas générer de
GRAB implicite ; les ronds de poissons ont été réduits et adoucis après revue
des images. Les mouvements, la trajectoire et les paumes sont identiques.
Les commandes focalisées sont revalidées nativement sur `uoiGhLpv` et les
nouveaux détails sont revus dans la caméra du jeu.

La revue du décor a ensuite orienté le cerf-volant vers la baie : son losange
était presque de tranche dans la caméra de jeu. Cette seule orientation ne
change ni les ancrages, ni le vent, ni les mouvements ou contrôles du personnage.
