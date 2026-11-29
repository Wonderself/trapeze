# Parcours longs et direction cinématographique — 29 novembre 2026

La demande reçue après 14 h UTC veut des niveaux nettement plus longs, des
écarts plus grands, une charge beaucoup plus rapide et un rendu plus naturel.
Cette passe conserve le jeu unique, les six figures et FLOW par défaut.
Elle remplace les spectacles de 6/8/10 traversées et la charge de 0,70 seconde
de la passe précédente.

## Parcours et objectifs

| Spectacle | Barres de départ et de fin | Traversées | Deux objectifs facultatifs |
| --- | --- | ---: | --- |
| MARINA | 0 → 10 | 10 | Réussir 2 styles ; valider 2 anneaux |
| AIRSHOW | 12 → 26 | 14 | Réussir 3 styles ; recevoir 2 vols contenant chacun 2 styles différents |
| REGATTA | 28 → 46 | 18 | Réussir 4 styles ; valider 3 anneaux |

Une réception finale réelle suffit pour une étoile. Chaque annexe accomplie
ajoute une étoile ; les médailles et les trois lignes de résultat restent
lisibles. Les figures et les anneaux restent provisoires jusqu'à la prise.
Une chute les perd. Un vol dupliqué ne valide pas une seconde chaîne.

Les neuf variantes sont écrites à l'avance. MARINA contient deux anneaux et
deux prises mobiles par variante ; AIRSHOW deux anneaux et trois prises
mobiles ; REGATTA trois anneaux et quatre prises mobiles. Les anneaux visent
des receveurs fixes pour éviter un piège de timing supplémentaire. Hauteurs,
prises mobiles, singe et géographie se combinent sur les nouveaux segments.
Le rail conserve 48 barres et les départs de spectacles restent distincts.
NEXT démarre le spectacle suivant ; REPLAY garde la même variante et le même
parcours. Aucun mode supplémentaire ni attente entre les tentatives n'est ajouté.

Les écarts augmentent progressivement de 20 % au début à 30 % à la fin du
rail. Leur cumul passe de **188,081 à 235,303 unités**, soit **+25,1 %**.
Il s'agit de positions physiques partagées par les personnages, les cordes,
les rencontres et le décor ; le changement ne vient pas d'un zoom de caméra.

## Charge et mouvement

La pleine charge est atteinte en **0,28 seconde**. Le contrôle commence à
0,02 seconde et atteint sa valeur maximale à 0,28 ; jauge, préparation du
corps et impulsion utilisent la même fonction. Un tap reste un saut simple,
avec une aide de départ bornée. La charge et les écarts sont vérifiés ensemble
pour garder les parcours faisables avec Marc et Claire.

Les six figures restent FLIP, LAYOUT, TWIST, PIKE, STAR et CORK. La qualification
vient de la rotation du corps ; CORK exige les deux axes. Les points de styles
répétés diminuent et les chaînes doivent être reçues pour compter.
FLOW prépare le freinage angulaire puis l'ouverture des articulations avant
le receveur. OPEN reste volontaire ; le réglage manuel garde son vrai risque.
Modifier Auto-open pendant le vol ne change pas le contrôleur engagé : la
préférence s'applique au prochain saut, comme l'indique « Next jump ».

Les modèles articulés, les centres de masse et les paumes servent aux tests.
Le COM reste balistique en vol et la prise doit joindre les deux mains sans
repositionnement du corps. Une modification de surface ne peut pas servir à
masquer une erreur de portée, de masse ou de réception.

Le démarrage sépare les éléments nécessaires au jeu et la finition du décor :
Jouer devient disponible lorsque les dix cartes des personnages sont prêtes ;
les matériaux côtiers, les façades et le HDR continuent à charger en parallèle.
Le chargement complet reste observable pour les tests visuels. Un test natif
bloque volontairement le HDR jusqu'après le clic sur Jouer pour vérifier cette
indépendance. Cela ne constitue pas une mesure de temps sur un téléphone réel.

## Records conservés

Les parcours plus longs ont leurs propres résultats :

- `ts3d_show_progress_v2` enregistre leurs médailles, objectifs et scores.
- `ts3d_show_daily_v2` sépare les records par date, spectacle et variante.
- `ts3d_show_progress_v1` et `ts3d_show_daily_v1` ne sont pas réécrits.
- Les records historiques `ts3d_high`, `ts3d_combo`, `ts3d_medals`, le podium et
  `ts3d_daily` sont conservés.

L'archive **Scores → Previous shows** lit les résultats v1 normalisés et
indique leurs anciennes longueurs de 6, 8 et 10 traversées. Les nouvelles
étoiles commencent à zéro : une médaille de l'ancien parcours reste visible
dans son contexte, sans valider les nouveaux objectifs. Les lecteurs tolèrent
les JSON invalides et les compteurs mal formés, sans réécriture au chargement.

## Modèles et matériaux

Les personnages sont construits à partir d'assets MakeHuman et communautaires
**CC0**, adaptés au rig et animés ici. Les têtes, UV, cheveux et vêtements
proviennent de données de modèles authored ; la peau détaillée utilise aussi
les normales et informations spéculaires natives de Mindfront. Ce travail
n'est pas présenté comme une numérisation de personnes réelles.

Les dix textures locales comprennent six cartes de tête/cheveux et quatre
cartes de vêtements : polo et pantalon pour Marc, T-shirt et pantalon pour
Claire. Les portraits photographient ces mêmes modèles jouables après
chargement de leurs matériaux. Les sources épinglées, auteurs, empreintes et
licences sont conservés dans :

- [Têtes, peau et cheveux](HUMAN-ASSETS.md),
  [cheveux natifs](HUMAN-HAIR-SOURCES.json) et
  [détail de peau](HUMAN-SKIN-DETAIL-SOURCES.json).
- [Vêtements et adaptation au rig](HUMAN-WARDROBE.md) et
  [manifestes des entrées](HUMAN-WARDROBE-SOURCES.json).

La côte reçoit neuf cartes PBR locales : couleur, normale et ARM pour enduit,
bois et pierre, ainsi qu'un HDR de crépuscule. Les modules de façade dérivent
d'un asset architectural CC0 avec textures issues de photographies, conservées
en résolution 1k pour cette livraison. Les provenances livrées décrivent les
sources, conversions et empreintes :

- [Matériaux côtiers et HDR](../game3d/public/textures/coast/provenance.json).
- [Façades et textures](../game3d/public/models/coastal-facade/provenance.json).

Le HDR est filtré en radiance linéaire de 1024×512 à 512×256 : 388 999 octets
contre 1 578 108, avec moins de 0,35 % de dérive moyenne par canal et des reflets
fins plus doux. Deux cartes d'enduit sont encodées en WebP qualité 95 après
mesure de leurs erreurs, économisant 205 774 octets. Les candidats bois et
pierre qui dégradaient trop les normales ont été rejetés.

Les pages originales confirment les auteurs et leur mise à disposition sous
la [licence CC0 de Poly Haven](https://polyhaven.com/license) :

| Source utilisée | Auteur et rôle indiqués par la source |
| --- | --- |
| [Plastered Wall 04](https://polyhaven.com/a/plastered_wall_04) | Rob Tuytel |
| [Wood Planks](https://polyhaven.com/a/wood_planks) | Amal Kumar |
| [Concrete Wall 006](https://polyhaven.com/a/concrete_wall_006) | Charlotte Baglioni, photographie ; Dario Barresi, traitement |
| [Qwantani Dusk 2](https://polyhaven.com/a/qwantani_dusk_2) | Greg Zaal, photographie ; Jarod Guest, traitement |
| [Modular Urban Apartments Facade](https://polyhaven.com/a/modular_urban_apartments_facade) | James Ray Cock |

Les seize fichiers de textures et de HDR de la copie P3 correspondent aux
empreintes de leurs manifestes de provenance. Les images de présentation du
site Poly Haven ne sont pas redistribuées. L'asset architectural fournit des
modules de façade ; le placement, l'assemblage des bâtiments, les couleurs et
les adaptations de budget sont propres au jeu.

Les données de modèles, les surfaces photographiques et l'environnement
lumineux ont des origines distinctes. La référence de style guide le travail
vers un rendu plus naturel ; elle ne constitue pas une équivalence de qualité
avec un jeu AAA ou GTA VI.

## Chargement et budget des assets

L'audit CPU de la copie **P3 avant optimisation des cartes et du HDR**
projette **50 assets publics sur la limite de 64**, avec 54 fichiers dans le
manifeste de précache. Les nouveaux modèles, textures et licences y figurent.
Cette copie est un build Vite de revue ; la préparation des redirections et
la comparaison du manifeste public restent des étapes de publication.

| Ensemble mesuré | Base précédente V6 | Prototype P3 avant optimisation |
| --- | ---: | ---: |
| Bundle JavaScript brut | 1 934 820 octets | 3 237 616 octets |
| Même bundle comprimé localement en gzip | 635 993 octets | 1 040 005 octets |
| Collection hors ligne, bundle et HTML, bruts | 3,261 Mio | 9,433 Mio |
| Même collection comprimée localement en gzip | 1,950 Mio | 6,762 Mio |

Le gzip est calculé localement au niveau 9 ; ces valeurs ne mesurent ni un
transfert réseau réel ni un délai de démarrage sur téléphone. L'enrichissement
visuel augmente le volume à charger. La charge du saut à 0,28 s ne doit pas
être présentée comme une accélération du chargement initial.

Le sous-ensemble requis pour la scène et les portraits, hors audio et anciennes
captures du précache, représente 32 fichiers et 9 436 757 octets bruts dans P3,
contre 11 fichiers et 2 984 448 octets dans la base V6. Leur gzip local vaut
respectivement 6 687 761 et 1 654 047 octets avant ces optimisations. L'exécution
du JavaScript, le décodage des images et les transferts GPU restent à mesurer.

Le worker est enregistré après l'événement `load`. Sa préparation du cache
reste indépendante du bouton PLAY. Celui-ci attend les matériaux des
personnages, le ciel/HDR et la côte ; les branches de succès et de repli
réactivent le bouton après règlement de leurs promesses. Aucun cycle où le
chargement attendrait le début de partie n'a été relevé en lecture du code.
Le temps réseau maximal reste à mesurer, notamment sur connexion lente.

Deux cartes ont été adoptées après comparaison des pixels décodés :
`stucco-normal.webp` passe de 160 644 à 9 220 octets, avec erreur RGB RMS de
1,213/255 et angle normal au percentile 99 de 2,254° ; `stucco-arm.webp` passe
de 60 140 à 5 790 octets, avec erreur RGB RMS de 0,862/255. Elles économisent
205 774 octets en WebP qualité 95, méthode 6. Les essais équivalents sur bois
et pierre dépassaient les seuils d'erreur et n'ont pas été adoptés. Les
empreintes, paramètres et mesures retenus figurent dans la provenance côtière.

## Revue des prototypes

Les premières copies artistiques ont été rejetées sur leurs vraies images :
déformations des vêtements, raccords insuffisants, frange masquant le visage
et peau traversant le tissu. La copie finale corrige le bind en A-pose, les
poids, les doublures de cols et le masquage des seules faces de peau entièrement
couvertes par le vêtement natif. Les portraits et les bras levés ont été revus
sur les deux personnages. La ville était aussi repoussée de dix-huit mètres
par une seconde translation héritée ; sa promenade rejoint maintenant le quai.
Les palmes gardent davantage de couverture à distance.

## État de validation de cette passe

Les **12 tests purs de programme** passent : bornes 10/14/18, neuf variantes,
objectifs réellement reçus, deux chaînes distinctes, déduplication, chute,
reprise exacte, nouveaux records et archive v1 immuable. Le prototype physique
de parcours a également passé ses **36 spectacles complets sans navigateur**
avec les deux corps et toutes les variantes. Les autres contrôles CPU du
prototype couplé ont passé ; cela ne valide pas à lui seul l'assemblage
artistique final.

Le gel graphique revu localement utilise `assets/index-olyUcvMl.js`, SHA-256
`d0cdc7e0387447122ad15b35cf14188c0d05e75468cefba3136a716b0f24a736`.
Ses trois revues natives passent : Marc et Claire en 390×844, Marc en
1280×800, vrai maintien de 0,30 seconde, prise réelle et tous les matériaux
chargés. Le test qui retient le HDR jusqu'après Jouer passe sans erreur.
Les 43 tests de rig, 21 tests de figures, tests de logique, d'événements et
de contrat de publication passent également.

La livraison ajoute ensuite uniquement le versionnement des adresses des dix
textures de personnages et de leur précache : `assets/index-BOhjDu7P.js`,
SHA-256 `0f600246c9335ec4b4168bc75097c245c264949b8ace14b9b1dadeb8ceee01f8`.
Les images, modèles, matériaux, mouvements et parcours sont identiques au gel
graphique. Cette correction évite qu'un ancien service worker fournisse les
anciens atlas lors de la première ouverture. Le témoin PWA empoisonne les
anciennes clés de cache, retient la nouvelle activation, vérifie les dix
réponses contre leurs empreintes actuelles puis recharge hors connexion.

Le dernier gel, `assets/index-Bbrhh7Yo.js`, SHA-256
`c4a2043f5cf12c55c4ac96ef9e2fe27e20dc80005bcffb24fcb831bf550d5493`,
retire aussi les seules faces de peau entièrement couvertes par le pantalon,
sous sa ceinture réelle. Le masque complet de l'ensemble d'origine n'est pas
appliqué au haut du corps. Trois poses issues du film vérifient le débordement
corrigé et la taille légitimement exposée ; le rig complet passe 44 tests.
Les os, masses, mouvements et contacts restent identiques.
Cette dernière copie passe les trois revues natives 390/1280. L'enchaînement
de Claire est aussi rejoué depuis le vrai départ : trois figures qualifiées,
réception à l'image 79/104, zéro erreur ; les images 22, 49 et 79 sont revues.

Le bundle livré `assets/index-CVboW_Xb.js`, SHA-256
`f96fbe81e756a6da3ee89d6a8a57a249f7a7dde204b332553500da5069c8b8f6`,
porte enfin le minimum de contact réel du singe de 120 à 160 ms avant son
impulsion. Un départ enregistré avait les deux pattes correctement placées,
mais seulement 150 ms de contact. L'exigence du contrôle reste à 160 ms ;
les sauts ordinaires et leur charge de 0,28 seconde ne changent pas.

Le film comparatif à 30 images par seconde utilise les mêmes entrées dans
les deux versions. L'appui de 0,30 seconde produit 100 % de charge au lieu
de 22,9 %, avec 2,325 secondes de vol. Le mouvement des avant-bras reste
encore assez symétrique pendant une partie du vol libre ; aucune équivalence
avec une animation capturée ou une production AAA n'est revendiquée.

La CI répartit sur trois machines le responsive complet, les mises à jour PWA, les commandes,
le son, les risques, les médailles, les rencontres et les octets publics avant
de valider la publication. Les trois machines doivent produire le même manifeste
d'empreintes avant le déploiement. Les rapports de cette CI documentent leur état pour
le commit livré ; les preuves locales seules ne remplacent pas ces étapes.
Les succès de la passe précédente ne sont pas des preuves de cette livraison.

La recette finale doit :

1. Figer une copie et relever son entrée JavaScript et son SHA-256.
2. Attendre `gameAssets`, `coastalTextures`, `coastalLighting` et `coastalFacade` à `ready`, les
   dix textures de personnages, les polices locales et les deux portraits.
3. Vérifier les dix cartes réellement attachées aux portraits, la côte,
   l'absence de 404, d'erreurs GLSL et de requêtes externes au démarrage.
4. Revoir portraits, corps entiers et films continus ; exercer les vraies
   commandes tactiles/clavier, la charge rapide, les six styles, FLOW/manuel,
   les nouveaux objectifs, anneaux, mobiles, singe et chute.
5. Terminer les spectacles avec les deux personnages, vérifier les 13 formats,
   NEXT/REPLAY, les archives et les sauvegardes v1 inchangées.
6. Passer les migrations PWA et le rechargement hors ligne avec les nouveaux
   assets ; publier seulement après les contrôles de l'artefact exact.
7. Après déploiement, comparer le site public et son manifeste au build testé.

Les vidéos à temps de simulation contrôlé servent à juger le mouvement et les
contacts. Elles ne mesurent pas les performances d'un téléphone physique.
La réussite des tests, l'avis visuel et la preuve de publication doivent rester
identifiés séparément dans le compte rendu final.
