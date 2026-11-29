# Départ au bon moment, longs parcours et public

Demande du 29 novembre 2026 après la livraison `c4fe4cd` : possibilité de tomber
avec JUMP trop tôt/trop tard, petite jauge, barres plus éloignées, parcours
doublés, paysages enrichis et réactions de public. Le jeu unique, les portraits
fixes et la préparation différée des acteurs restent la base.

## Décision de commande

Maintenir JUMP prépare la puissance, avec pleine charge à 0,28 seconde.
**Le relâchement décide immédiatement du départ.** Le moteur ne garde plus la
demande jusqu'à trouver automatiquement un bon instant. Le mode FLOW aide
toujours à ouvrir le corps avant la réception ; il ne garantit plus un départ
réussi à n'importe quel moment.

La petite jauge au-dessus de JUMP montre la phase physique du balancement,
calculée sur le COM et sa vitesse par rapport au pivot. Une zone verte généreuse
indique un départ favorable ; son centre récompense la précision. La charge et
le timing sont deux mesures distinctes. Un bref retour EARLY/LATE/GOOD/NICE
reste visible après le lâcher. Pas de texte d'aide permanent ni de nouveau mode.
La jauge est masquée au menu, en pause et hors suspension.

En vert, l'impulsion assistée existante cherche une vraie trajectoire balistique
vers le receveur, dans les mêmes limites de force. Hors fenêtre, cette correction
diminue continûment : l'acrobate conserve son mouvement et une impulsion de
traction liée à la barre. Il peut partir trop court ou dans le mauvais sens.
**Aucun drapeau ne force la chute ni n'interdit artificiellement une prise.**
Le COM continue sa parabole et les deux vraies paumes doivent atteindre la barre.
Une petite marge aux bords évite un échec brutal pour quelques millisecondes.

Un départ avant que la prise se soit stabilisée est réellement précoce.
Le singe ne donne sa propulsion renforcée qu'après contact réel et durée de
contact suffisante ; lâcher avant cela produit un départ ordinaire immédiat.
La lecture normale de la jauge n'effectue aucune simulation prospective.

Le test prolongé a révélé une limite anatomique trop permissive pendant une
forte compression du corps au singe 38 : les mains pouvaient dépasser leur
portée de quelques millimètres. La butée physique réserve désormais un angle
supplémentaire progressif, au maximum 0,04 rad, uniquement pour un rayon COM/prise
normalisé inférieur à 1,14. Les bras et le COM ne sont pas modifiés ; les prises
longues gardent exactement leur ancienne limite. Une grille des deux vrais
rigs et le rejeu natif du préfixe de 35 prises contrôlent ce correctif.

## Parcours doublés et sauvegardes

| Spectacle | Avant | Maintenant | Bornes |
| --- | ---: | ---: | --- |
| MARINA | 10 | 20 | 0→20 |
| AIRSHOW | 14 | 28 | 24→52 |
| REGATTA | 18 | 36 | 56→92 |

Le rail comporte 96 barres, quatre districts de 24. Sa longueur passe de
235,303 à 566,878 unités. Les écarts gagnent encore 18 à 20 % selon la position,
avec des variations de hauteur, prises mobiles, traversées et huit départs
assistés par le singe. Chaque moitié de district a une phrase différente.
Les objectifs facultatifs restent accessibles : deux/trois/quatre styles,
anneaux et enchaînements ; une occasion d'anneau supplémentaire donne de la marge.

Progrès et Daily utilisent leurs clés **v3**. Les données **v2 et v1 restent
inchangées**, visibles séparément sous Scores. Les anciennes étoiles ne
valident pas les nouvelles longueurs. Retry conserve le parcours exact et le
premier secours gratuit ; les points aériens ne sont acquis qu'à une vraie prise.

## Paysages et son

Le nouveau relief côtier ajoute îlots, caps en plusieurs plans, rivages de sable
et de roche, végétation, phare et arche rocheuse. Les détails sont regroupés
par matériau et zone, avec visibilité bornée selon la distance. Les matériaux
et cartes PBR existants sont réutilisés ; aucune texture réseau supplémentaire
n'est nécessaire à ces reliefs. Les bateaux et le décor s'étendent avec le rail.

Trois courts enregistrements CC0 locaux apportent une ambiance de promenade,
des applaudissements et des huées. Les réactions viennent des événements réels
catch/show/fall, avec identifiants dédupliqués. Trois voix maximum, ambiance
discrète, musique atténuée pendant les réactions. Pause/menu/mute coupent les
voix ; la fin réussie peut laisser son applaudissement se terminer.
Le décodage ne bloque jamais PLAY et un repli synthétique est explicitement
identifié en cas d'échec. Sources et traitements :
[provenance audio](AUDIO-ASSETS.md) et manifeste livré `audio/crowd/CROWD-ASSETS.json`.

## Recette

- Grille pure : prises vertes et véritables ratés précoces/tardifs pour les deux
  corps, sans timer artificiel de capture ; tournées complètes des parcours.
- Commandes natives : bonne fenêtre, mauvais départ EARLY et LATE en FLOW
  sans figure ni oubli d'OPEN, puis Retry. Même prédicat dans la jauge et le moteur.
- Six figures, OPEN manuel, physique du COM, contacts, score provisoire,
  pause/reprise, annulation des anciens intents et archives restent contrôlés.
- Revue téléphone des paysages et de la jauge, rendu complet et faible FX,
  chargement des cartes avant capture ; pas de revendication FPS physique.
- Vraies voix WebAudio, mute/pause/menu, huée unique, applaudissements et repli
  de décodage, provenance et précache hors ligne.
- Trois jobs CI sur le même artefact, puis comparaison exacte des fichiers publics
  et de l'adresse canonique. Le succès de cette révision atteste sa publication.

Les anciennes grilles demandant une prise réussie à tout instant de JUMP sont
remplacées parce qu'elles contredisent cette demande. Les seuils de contact,
de continuité du COM et de conservation à la prise restent inchangés.
