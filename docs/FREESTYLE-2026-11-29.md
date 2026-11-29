# Figures aériennes et personnages — 29 novembre 2026

Cette passe répond au nouveau retour utilisateur : mouvements trop rigides,
personnages encore trop simples et difficulté qui gêne l'expression aérienne.
La direction est un jeu de figures accessible : six familles, des vols plus
longs et une ouverture assistée par défaut, avec contrôle manuel optionnel.

## Conception

- Six familles réellement différentes : groupé, tendu, vrille axiale, carpé,
  étoile en écart et salto avec vrille combinée. Les points restent liés au
  mouvement réel et à sa réception.
- FLOW permet de composer sans gérer chaque réception. Le contrôle manuel
  garde une vraie possibilité de rater. Les préférences et anciens résultats
  sont préservés.
- Les genoux, chevilles, épaules et coudes suivent les phases du saut et leurs
  efforts, avec des décalages temporels et des transitions continues.
- Les raccords de coudes, genoux, manches et taille remplacent les formes
  superposées qui donnaient un aspect de mannequin. Les plis sont réellement
  géométriques et suivent les articulations.
- Peau, lèvres, paupières, iris, sourcils et cheveux sont repris sur les vrais
  modèles jouables et leurs données CC0, sans remplacer les portraits par des
  illustrations indépendantes du jeu.

## Revue et corrections

Les copies de travail ont été rejetées lorsque les images révélaient un défaut :
une manche se pinçait sous le bras ; les premiers sourcils paraissaient gris,
puis trop fins ; le rail et les anciens câbles masquaient les mains sur les
arcs plus hauts. Les emmanchures partagent maintenant les vraies arêtes du
maillot, les sourcils ont une masse irrégulière et les éléments déjà quittés
s'estompent seulement lorsqu'ils sont réellement devant le corps. La prise
actuelle et le prochain receveur restent opaques.

La première ouverture automatique accélérait STAR à 22,94 rad/s pour finir un
tour supplémentaire. Le raccourci suivant rembobinait la vrille d'environ
57°. Ces deux comportements ont été rejetés. FLOW prépare désormais les
rotations à 0,90 seconde de la prise : une courbe continue conserve le sens du
mouvement, réduit sa vitesse et rejoint une orientation de réception. Les
articulations se déploient à 0,55 seconde. Les vitesses du freinage sont bornées
à 1,35 fois la commande nominale, ou à la vitesse déjà héritée d'une autre
figure. Un axe hérité continue son mouvement jusqu'au freinage, au lieu de se
figer dans une orientation impossible à recevoir. Les nouveaux choix se
verrouillent pendant cette préparation ; les boutons le montrent. Modifier
Auto-open pendant une pause conserve le mode du saut engagé et applique la
nouvelle préférence au prochain saut, sans changer de contrôleur à mi-vol.

## Contrôles locaux

Les contrôles sans navigateur passent : 36 spectacles physiques complets avec
les deux corps et toutes les variantes, 3 584 budgets de freinage et raccords
continus, les 60 enchaînements ordonnés à deux instants de sélection, 1 152
sorties manuelles, la qualification sur les deux axes de CORK et la validation
des points à la prise. Les contrôles de sauvegarde, réseau, portée des paumes,
articulations, visages, six chorégraphies, contact du singe et chute dans l'eau
passent également. Un enchaînement FLIP puis TWIST qualifie deux styles sur un
simple tap ; cliquer rapidement sur six boutons ne crée pas six figures.

La CI de livraison exécute aussi les parcours clavier/tactile, la matrice
complète de risque FLOW/manuel, les spectacles, les rencontres, les sorties
audio natives et les mises à jour hors ligne. Le déploiement Pages dépend de
leur réussite et compare ensuite les octets publics au manifeste du build.
Les vidéos à temps contrôlé servent à relire le mouvement réel des modèles ;
elles ne constituent pas un benchmark de téléphone physique.

## Budget des personnages et provenance

Les six cartes locales MakeHuman CC0 déjà documentées dans
[HUMAN-ASSETS.md](HUMAN-ASSETS.md) sont conservées. Aucune API payante ni
connexion externe n'est nécessaire pour jouer. Les lèvres, paupières, iris,
sourcils et fibres de cheveux ont des traitements distincts. Les portraits
montrent ces mêmes têtes jouables, pas des images promotionnelles séparées.

Les nouvelles surfaces coûtent environ 4,25 % de triangles supplémentaires
pour Marc et 3,81 % pour Claire face à la livraison précédente, avec cinq
meshes en moins par personnage. Les 178 arêtes des manches sont réellement
jointives au torse. Une dernière petite face retournée, visible comme une
coupure sombre dans les portraits, a été corrigée par un raccord tangent
continu ; les os, la portée et les données physiques restent identiques.

## Relecture visuelle

Six films du vrai moteur, avec les effets complets et les commandes natives,
ont été relus : groupé et vrille avec Marc, étoile/carpé/salto vrillé avec
Claire, tendu avec Marc. Les six routines aboutissent à une vraie prise et
valident les tours effectués. Les quaternions réels confirment le ralentissement
sans rembobinage ni accélération excessive : environ 10,80 rad/s pour le
groupé, 13,54 pour la vrille et 5,80 pour l'étoile avant freinage.

La comparaison d'un saut ordinaire identique avec la livraison précédente
montre aussi le changement hors figure : genoux souples pendant l'envol,
bras moins raides et réception absorbée. Les portraits finaux ont été relus
sur les modèles natifs ; les coupures sombres des manches ont disparu.

Le film d'enchaînement FLIP puis TWIST, sur le vol plus haut du singe,
conserve la continuité du corps et valide les deux styles à la prise. Les
rencontres, les chutes et les progrès ne sont pas remplacés par un mode de
présentation : ils restent dans le jeu unique.

## Départ chargé près du receveur

La première CI a bloqué sur le délai d'un départ chargé de Claire. Le contrôle
ne mesurait que huit essais par corps : son percentile 90 correspondait donc
au maximum. La mesure native utilise désormais les quatorze instants déjà
prévus par le test physique et conserve explicitement l'instant problématique
à 0,9 seconde : soixante départs, avec le même seuil p90 de 250 ms et une borne
absolue de 500 ms. Le cas lent reste dans les résultats.

L'enquête a aussi trouvé une vraie amélioration de jeu : le filtre exigeait
une vitesse horizontale minimale de 0,20 m/s, même lorsque le receveur était
presque au-dessus du corps. Un vrai saut chargé à 0,13 m/s était alors refusé,
alors que son impulsion de 10,3 m/s respectait la limite de 14. Le minimum
diminue maintenant progressivement jusqu'à 0,05 m/s avec la charge. Le tap,
la gravité, les limites d'impulsion, la portée et les conditions de prise
restent identiques. Le cas ciblé passe de quelque 320–333 ms à 33 ms dans le
pilote physique ; les 36 spectacles et les 60 départs physiques passent.

Les quatre témoins natifs de l'instant problématique, tap et charge avec les
deux personnages, passent ensuite : attente 33,3 ms, quatre vraies prises,
erreur balistique inférieure à 10⁻¹³ m et aucune erreur JavaScript. Le départ
chargé de Claire mesuré à 325 ms avant correction tombe à 33,3 ms. Ce contrôle
ciblé complète la grille élargie ; il ne prétend pas que tous les instants du
balancement donnent le même délai.
