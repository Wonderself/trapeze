# Inspection étagée des neuf parcours

Cet outil distinct complète les vingt-quatre cas A/B de départ. Il utilise le vrai renderer, les vrais personnages, les vrais matériaux et le post-traitement du jeu. La version route2 réutilise l'horloge inchangée et le relevé renforcé des os/morphes du protocole A/B schéma2, pin03 déclaré par le manifeste de préparation. Les cinq versions A/B d82… sont archivées avec le vrai pilote19 historique02 ; aucune preuve ancienne n'est réétiquetée21. La version route2 contrôle strictement19 historique ou21 déclaré, leurs vrais alias BASE/shirt, les15 liens physiques et toutes les influences de morphes. Aucun auteur tiers n'a été établi pour les premières différences d'inspection ; les copies conservées restent des archives, et cette version a été relue et assumée par l'owner couleur/outils.

**Statut : préparation CPU seulement. Aucun record/replay natif de cet outil route n'est encore validé.** Le pilote natif A/B antérieur ne vaut pas validation de cette nouvelle orchestration. Root seul lance les captures, après GO5 et avec le GPU disponible. Aucun changement de scène, gameplay, menu visible ou ressource de production n'est installé par l'outil.

## Périmètre et honnêteté

Le rapport porte toujours `kind: stagedrouteinspection` et `nativeRouteCompletionProven: false`, même lorsque la dernière vraie prise affiche SHOW COMPLETE. Le helper QA `warp(index)` place une suspension au début, au milieu ou à la dernière barre de départ ; il ne prouve pas les traversées qui précèdent. Les films finaux des spectacles complets devront séparément montrer les vrais 20 / 28 / 36 transferts.

Les indices proviennent des définitions effectives de `show-programme.js`, vérifiées également dans le programme réellement lancé :

| Spectacle | Variantes | Départ | Milieu | Dernier départ → prise |
| --- | --- | --- | --- | --- |
| Marina | 0 / 1 / 2 | 0 | 10 | 19 → 20 |
| Airshow | 0 / 1 / 2 | 24 | 38 | 51 → 52 |
| Regatta | 0 / 1 / 2 | 56 | 74 | 91 → 92 |

Par défaut : Marc, trois spectacles × trois variantes × trois points × deux orientations = **54 points**, chacun suspension / vol / prise = **162 PNG** de jeu, preset balanced. Claire peut être ajoutée explicitement (108 points, 324 PNG). Les preuves d'éclairage des deux acteurs aux départs relèvent déjà de la matrice A/B24 ; ce rapport route ne la remplace pas.

## Préparer sans GPU

```sh
node tools/world_route_capture.mjs plan --out /workspace/trapeze-evidence/bright-human/world-route-plan.json
node --test tools/world_route_protocol.test.mjs
```

Ces commandes et l'import des modules sont CPU seulement. Le lanceur navigateur n'est importé que pour `record` et `compare`.

## Premier pilote opéré par root

Prendre un build immuable et sa source correspondante ; utiliser deux répertoires de preuve neufs. Commencer par une variante qui n'est pas zéro et son dernier départ : cela teste la sélection effective, le warp, une vraie prise terminale et l'écran final. Remplacer `SITE` et `SOURCE` par les chemins gelés réels.

```sh
node tools/world_route_capture.mjs record --site SITE --source-root SOURCE --out /workspace/trapeze-evidence/bright-human/world-route-pilot/reference --shows marina --variants 1 --points final --orientations portrait
node tools/world_route_capture.mjs compare --site SITE --source-root SOURCE --reference /workspace/trapeze-evidence/bright-human/world-route-pilot/reference/world-route.json --family geometry --out /workspace/trapeze-evidence/bright-human/world-route-pilot/replay --shows marina --variants 1 --points final --orientations portrait
```

Le même artifact doit produire les mêmes domaines, os, morphes, caméras, horloges, entrées fiables et SHA des trois PNG. En cas d'échec, conserver ce premier témoin. Une correction d'outil exige un nouveau record et un nouveau replay avec un nouveau pin, jamais une tolérance adoucie pour sauver les anciennes images.

## Cartographie puis comparaison

Après réussite observée du pilote route, lancer le témoin54 puis les comparaisons successives sur artifacts distincts, chaque stage gardant les acteurs figés :

```sh
node tools/world_route_capture.mjs record --site SITE_BASE --source-root SOURCE_BASE --out /workspace/trapeze-evidence/bright-human/world-route/reference
node tools/world_route_capture.mjs compare --site SITE_GEO --source-root SOURCE_GEO --reference /workspace/trapeze-evidence/bright-human/world-route/reference/world-route.json --family geometry --out /workspace/trapeze-evidence/bright-human/world-route/geometry
```

Filtres explicites : `--characters marc,claire`, `--shows marina,airshow,regatta`, `--variants 0,1,2`, `--points start,middle,final`, `--orientations portrait,landscape`. `--faces` ajoute le cadrage visage existant ; il double les PNG sans remplacer les vues de jeu. Reprendre les mêmes filtres que la référence. `coverage.defaultMarcMatrixComplete` est calculé sur les points effectivement terminés, pas sur le plan. La couverture reste partielle sur un pilote.

Chaque point démarre dans un contexte neuf. Les contrôles natifs sélectionnent personnage et spectacle ; `__menuShell.syncSelection({variant})` sélectionne explicitement la variante QA avant le vrai bouton PLAY. Après la suspension native à t=0, un vrai pause/alignement/reprise arme l'horloge figée ; un événement QA enregistré appelle le warp. Trente frames réelles de suspension précèdent le premier cliché.

Le maintien/release est natif et fiable. Le record attend le même signal vert public que le joueur ; le replay rejoue strictement le nombre de frames enregistré. Un vol balistique et une réception sur la barre immédiatement suivante sont exigés ; ni pose de studio, ni catch forcé, ni retry opportuniste. Au dernier départ, la prise terminale est photographiée immédiatement, avant toute prétendue suspension de continuation.

Les clichés reprennent exactement la caméra et l'exposition témoins, la taille390×844 ou844×390 et DPR2 (le preset balanced garde son propre budget effectif). Le vrai ciel est rendu au temps d'animation du jeu. Les nœuds, influences de morphes et chaque entrée des palettes explicites de19 ou21 os sont relevés avant qu'une image reçoive son statut comparable. Les familles autorisées sont celles du protocole A/B figé ; les domaines hors famille doivent rester identiques. Le même artifact exige en plus le même SHA PNG.

Chaque image vérifie un contexte WebGL, un world actif, un seul environnement de lumière résident, zéro erreur de pack et des assets chargés. Le rapport garde aussi ressources et appels du vrai rendu : ils servent à repérer une hausse, sans constituer une mesure FPS. L'artifact, la source et l'ensemble d'outils sont re-hashés à la fin. L'art et la lisibilité restent jugés sur les images ; aucun compteur n'attribue un score de beauté.

## Lecture pour la vague7

Comparer les silhouettes et vides utiles aux mêmes points : Marina retraits/loggias/patios/quais ; Airshow vrais replats, implantation des racines et bosquets ; Regatta voiles claires, eau ouverte et reliefs de basalte. Contrôler répétitions et détails sous trois pixels dans les deux orientations. Un stage géométrie ne peut profiter d'un nouveau soleil, d'une caméra déplacée ou d'un teint changé : ces dérives sont rejetées avant la comparaison artistique.
