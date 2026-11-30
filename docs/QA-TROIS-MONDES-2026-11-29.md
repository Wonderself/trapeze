# Qualification locale — personnages et trois mondes

Statut au gel documentaire : **qualification locale des corrections P6 PASS**,
**revue d’images bornée PASS**. Les deux défauts de vêtement précédemment
bloquants sont levés dans les échantillons examinés. **Performances sur téléphone
matériel : NON MESURÉES. CI exacte et publication/public : À VENIR.** Les dix
suites natives complètes antérieures restent attribuées à BO8 ; elles ne
sont pas présentées comme rejouées intégralement sur P6. Référence historique :
`83809f2c452da4883713dc05a28f3474b3eae4d5`.

Le candidat P6 figé est le build **`7f4e05f59256`**, entrée
**`assets/index-CwUeMiN2.js`**, SHA-256
**`0c6d25ed68ff0316b3db4964dec92b0f7bcacbe9fc362a5e6130862e8eafcf33`**,
51 665 octets bruts. Les portraits ont été réexportés avec leurs nouvelles
identités de sources ; leurs quatre images totalisent toujours 71 066 octets.

L’artefact fonctionnel antérieur BO8 utilise `assets/index-BO8sjiM9.js`, SHA-256
`9bacee4237cd75e4f966209c9bc746bfe13d304aed4dba11e068025e1bb9f607`.
Son identifiant de build est `27ebda350d4c`. Son rebuild de mise en forme BSck est
`0f9b6021b406`, entrée `assets/index-BSck8NP1.js`, SHA-256
`c9705e11f18a561f333ca48522a97fcb59efafa26365133b43a14e3d84d0dd69`,
également 51 665 octets bruts. L’équivalence et les contrôles propres à ce second
artefact sont décrits séparément ; les preuves BO8 ne sont pas renommées BSck.
Aucun navigateur, build ni test public n’est lancé sans allocation explicite de
l’intégrateur. Une seule session GPU locale à la fois ; les trois jobs CI sur
des machines différentes restent séparés.

## Résultats propres au candidat P6

| Contrôle terminé | Résultat et périmètre | Preuve locale |
| --- | --- | --- |
| Logique | PASS sur les sources P6 | `/tmp/trapeze-clothing-fixed-logic.log` |
| Rig et intégration structurelle | 112/112 tests CPU PASS, dont les régressions des vêtements | `/tmp/trapeze-clothing-fixed-rig.log` |
| Chorégraphie et événements | 25 tests de chorégraphie et 13 tests d’événements PASS | `/tmp/trapeze-clothing-fixed-{choreography,events}.log` |
| Portraits, build et publication CPU | Portraits réexportés, build terminé, 21 tests du contrat de publication PASS ; masters reconstruits et SHA vérifiés par l’intégrateur | `/tmp/trapeze-clothing-fixed-{portraits,build,publication}.log` et manifestes des masters |
| Film Marc | 258 images, six figures sélectionnées/qualifiées/bankées, six prises, `errors: []` | `clothing-fixed-showcase-marc/{frames.json,jump.mp4}` |
| Film Claire | 251 images, six figures sélectionnées/qualifiées/bankées, six prises, `errors: []` | `clothing-fixed-showcase-claire/{frames.json,jump.mp4}` |
| Cinéma téléphone émulé | Six cas PASS, 50,323 s : deux personnages × trois mondes, sur l’entrée CwU et le SHA P6 ci-dessus | `clothing-fixed-cinema/cinema-probe.json` |
| Revue visuelle indépendante bornée | 36 captures actives, 12 voisines supplémentaires et zooms : les deux défauts signalés sont levés, sans nouvelle rupture manifeste dans cet échantillon ; les six silhouettes restent lisibles pour les deux corps | `clothing-fixed-art-review.json` |

Les deux MP4 P6 sont de vrais rendus 390 × 844, à une cadence contrôlée de
15 images/s : 17,2 s pour Marc et environ 16,73 s pour Claire. Cette cadence
n’est pas un benchmark de téléphone. La revue indépendante compare notamment
les poses d’origine des défauts et leurs voisines ; elle ne certifie pas chaque
image, chaque angle ou chaque combinaison de mouvement. Les anciens films
défectueux restent conservés pour comparaison.

La CI doit encore rejouer toutes les suites complètes sur le commit et les octets
P6 exacts avant déploiement. Aucun succès CI, contrôle HTTP public ou premier
PLAY hors ligne sur l’origine publique n’est anticipé dans cette note.

## Suites complètes antérieures — BO8

Le tableau suivant conserve les résultats BO8 réellement obtenus avant la
correction P6 des vêtements. Il ne transfère pas leurs validations natives
complètes à BSck ou P6 ; leurs contrôles propres sont distingués ailleurs.

| Contrôle terminé | Résultat et périmètre | Preuve locale consultée |
| --- | --- | --- |
| Logique | PASS ; sauvegardes, transitions, physique, ouverture/figures et timing. Le relevé timing comprend 960 phases, 824 bords et 1 388 prises CPU | `/tmp/trapeze-art-final-logic.log` |
| Rig et intégration structurelle | 108 tests CPU PASS ; inclut géométrie/lifecycle des mondes et fixtures réelles des personnages | `/tmp/trapeze-art-final-rig.log` |
| Chorégraphie | 25 tests CPU PASS | `/tmp/trapeze-art-final-choreography.log` |
| Événements | 13 tests CPU PASS : singe, eau/récupération et sensations | `/tmp/trapeze-art-final-events.log` |
| Contrat de publication | 21 tests CPU PASS : inventaire, packs/cache, identité photos/modèles, RGBM/PMREM et fond de menu robuste | `/tmp/trapeze-art-final-publication.log` |
| Pose native corrigée | PASS sur la pose Claire diagnostiquée, avec le vrai modèle et la vraie caméra ; ce cas ne remplace pas un film complet | `art-final-character-pose/character-pose-probe.json` dans le dossier de preuves |
| Interface native | PASS, 264,991 s ; quatre contextes, contrôles des 13 profils de mise en page, résultats/programmes et compatibilité | `game3d/test/out/site-smoke/site-smoke.json` |
| Startup natif | PASS ; accueil froid sans moteur/GL, choix/réglages, dernière intention, premier Daily, import HTTP503 puis RETRY et HOME sans boucle résiduelle | `game3d/test/out/startup/startup.json` |
| Rendu/photo natifs | PASS, 21,152 s ; presets réels DPR2, vrai PNG de réception décodé et lecture PBO | `game3d/test/out/render-quality/render-quality.json` |
| SW natif | PASS sur une copie privée de redéploiement : sept packs complets, cinq cartes Marc fraîches à l’upgrade, premier Claire hors ligne, Airshow/Regatta non visités en ligne, migrations 2D/3D et records préservés | `/tmp/trapeze-art-final-sw.log` |
| Entrées natives | 24 cas PASS, 114,699 s ; clavier/tactile, tap/charge rapide, vrais départs EARLY/LATE, six formes FLOW et scénario Manual sans OPEN puis eau/RETRY | `game3d/test/out/real-input/real-input.json` |
| Audio natif | Trois scénarios PASS, 33,544 s : vrais Foley/foule CC0, échec des six décodages Foley et échec des trois décodages de foule, avec replis et contrôles de silence | `game3d/test/out/native-audio/native-audio.json` |
| Risque natif complet | 155 scénarios PASS, 401,621 s ; FLOW, Manual explicite, six formes, changements de sens, réglages en pause et grille de relâchements bruts | `game3d/test/out/routine-risk/routine-risk.json` |
| Expérience native | Huit parcours PASS, 371,068 s : or sur Marina/Airshow/Regatta pour chaque personnage (168 prises), plus deux Marina sans figure imposée (40 prises), soit 208 vraies prises | `game3d/test/out/experience/experience.json` |
| Rencontres natives | PASS, 178,695 s : trois shows plus une variante NEXT (104 vols), singe/contact soutenu, anneaux, supports mobiles et cinq cycles eau/requin/RETRY | `game3d/test/out/encounters/encounters.json` |
| Fin complète de jeu | PASS, 322,764 s : 168 traversées des shows, risque/pause/reprise, ouverture Manual, persistance/archives et Daily20, soit 188 traversées | `game3d/test/out/fullsmoke.json` |
| Matrice cinéma native | 15 cas PASS, 131,806 s : trois mondes × deux personnages en portrait/paysage tactile, plus trois cas Marc desktop ; vraie préparation, un saut/prise et PNG intégraux par cas. L’approbation artistique n’est pas automatisée | `art-final-cinema/cinema-probe.json` dans le dossier de preuves |

Les contrôles « natifs » ci-dessus utilisent Chromium/SwiftShader avec de vraies
commandes et de vrais rendus. Les suites à horloge contrôlée ne mesurent pas les
FPS matériels. Le startup utilise l’horloge murale réelle, mais sa durée ne vaut
pas une garantie de chargement sur smartphone.

Le cas froid hors ligne du SW vide aussi le cache HTTP : choisir AIRSHOW puis
REGATTA, dont les posters ne sont pas encore disponibles, conserve la dernière
image décodée et visible. Le relevé garde zéro moteur et zéro tentative GL ;
deux PNG en conservent la preuve. Ce test local ne constitue pas une visite du
site public ni une installation sur téléphone matériel.

La grille naïve du risque conserve quinze phases fixées, deux maintiens
(0,02/0,28 s) et deux personnages : aucun de ces relâchements n’attend le vert.
Marc et Claire ont chacun 12 prises et 18 vraies chutes sur 30 essais. Ce relevé
prouve que le risque choisi subsiste ; ce n’est ni une étude d’utilisateurs ni
une probabilité générale de réussite. Les départs favorables sont contrôlés
séparément avec la vraie jauge, sans modifier leur trajectoire.

Le fullsmoke utilise le répertoire `game3d/dist` par défaut, dont l’entrée avait
le même SHA BO8 que `_site` pendant cette recette ; les alias publics sont couverts
séparément par le site smoke. Aucun de ces résultats n’est une preuve publique.

## Historique du rebuild BO8 → BSck et des premiers films

Après retrait d’une ligne vide de fin de fichier, la comparaison exhaustive
BO8 → BSck est **PASS** : 100 fichiers physiques comparés, 95 strictement
identiques ; les cinq autres ne diffèrent que par l’identifiant de build et les
noms/références dérivés des chunks. Aucun asset ou contenu fonctionnel n’a changé
selon cette comparaison. Preuve : `art-release-format-equivalence.json` dans le
dossier de preuves. Ces 100 fichiers ne constituent pas un nombre figé d’URLs
publiques ou de ressources hors ligne. Le contrat CPU de publication a également
été rejoué : 21 tests PASS.
Cette équivalence concerne uniquement BO8 et BSck ; elle ne constitue pas une
équivalence avec P6, qui contient de vraies corrections de vêtement.

Six cas cinéma téléphone émulé ont terminé **PASS sur BSck** en 53,843 s, après le rebuild :
deux personnages × trois mondes, avec préparation des vraies ressources,
décodage RGBM/PMREM, vrais sauts/prises et captures intégrales. Leur rapport est
`art-release-cinema/cinema-probe.json`. Ce périmètre court ne remplace pas une
nouvelle recette fonctionnelle complète ; la CI doit encore vérifier ses propres
octets exacts sur le build livré.

Le premier film de qualification Marc sur BO8 contient 258 images à cadence de capture simulée
15 images/s, six prises et six types tous qualifiés puis bankés, sans erreur
rapportée (`art-final-showcase-marc/jump.mp4`). La première capture Claire a été
interrompue après 191 images, sans résultat final ni MP4 : elle est conservée sous
`art-final-showcase-claire-interrupted` et **n’est pas validée**. Sa reprise dans
`art-final-showcase-claire` a ensuite terminé sur **BSck** : 251 images,
six prises et les six types tous qualifiés puis bankés, aucune erreur rapportée.
Le vrai MP4 390 × 844 est lisible, à 15 images/s. Il s’agit d’une cadence de
capture contrôlée, sans mesure du framerate d’un smartphone. Les logs
`/tmp/trapeze-art-final-showcase-{marc,claire}.log` conservent les bundles et SHA
respectifs. Ces preuves de mouvement n’automatisent pas le jugement esthétique.
Aucune preuve CI/public finale n’est encore revendiquée.

## Historique des défauts visuels et résolution P6

La revue des vrais films BO8/BSck avait refusé la finition des deux vêtements,
malgré les prises et qualifications correctes :

- **Marc** : grands pans de denim qui partent du bassin en TUCK, PIKE et STAR,
  visibles notamment aux images 17, 139 et 178 du film
  `art-final-showcase-marc`.
- **Claire** : ourlet du tee-shirt irrégulier laissant apparaître de la peau en
  doigts ou îlots, notamment en STAR image 186, TUCK image 13 et LAYOUT image 52
  du film `art-final-showcase-claire`.

Les notes, recadrages et films avant correction restent conservés dans ces deux
dossiers. P6 corrige les vrais binds du denim et le raccord/masquage à l’ourlet.
La revue `clothing-fixed-art-review.json` confirme l’absence des grands pans de
denim et des intrusions de peau en doigts dans les poses d’origine et leurs
voisines. Un petit pli clair peut subsister à la hanche de Marc en STAR ; une
fine bande continue de peau peut rester au bord du tee-shirt de Claire : ces
observations sont distinguées des anciennes ruptures irrégulières.

**Les deux blocages sont levés dans ce périmètre d’images P6**, sans nouvelle
rupture manifeste observée aux raccords voisins. Ce résultat visuel borné ne
remplace ni les anciennes preuves, ni la recette fonctionnelle complète à
rejouer en CI sur P6. Aucune validation de livraison publique n’est revendiquée.

## Mesures et limites des outils

Le service de preview CLI n’a pas abouti : le relais 4173 a expiré pendant sa
préparation. Les tests du projet utilisent leurs propres serveurs statiques sur
l’artefact figé et continuent indépendamment ; leur succès ne valide pas ce relais.

Le startup sur BO8 observe un seul fichier JavaScript avant PLAY : **51 665 octets
bruts**, SHA BO8 ci-dessus, et **19 360 octets avec le gzip local
par défaut du probe**. C’est une taille recompressée localement, pas le transfert
gzip réellement servi par l’hébergeur. Les quatre variantes des deux portraits
totalisent **71 066 octets** d’après le relevé de build ; elles ne sont pas toutes
nécessairement transférées pour un viewport donné. Aucun débit réseau, FPS ou
volume de VRAM de téléphone n’est déduit de ces tailles.

## Preuves antérieures à conserver séparément

P5 a passé le cinéma sur six cas téléphone émulé (deux personnages × trois
mondes), ainsi que startup, rendu et SW. Le film Marc de 516 images couvre six
styles. Ces résultats **précèdent les derniers correctifs** : ils restent utiles
pour lire l’évolution, mais ne sont pas réétiquetés comme recette finale. La pose
Claire corrigée sur BO8 est une preuve distincte et limitée à son cas.

La revue des neuf vues P3 et de leur planche en niveaux de gris sans HUD a
confirmé trois familles géométriques séparables et la disparition des grands
pans UV cassés de P2. Cette contre-lecture connaissait les originaux : ce n’est
pas une expérience aveugle auprès d’utilisateurs. Elle avait encore signalé le
ciel mou, le motif de roche uniforme et certains monuments masqués. L’étude
RGBM a ensuite montré un gain de détail de ciel sur ses vraies captures ; cela
ne constitue ni une parité graphique GTA VI ni une mesure de performances.

## Périmètres et portes

1. **Structure réelle** : le show choisit son environnement, les variantes gardent
   cette identité et les secteurs physiques restent indépendants. Des noms,
   couleurs ou compteurs différents ne suffisent pas.
2. **Contrats de jeu** : timings favorables, vrais ratés EARLY/LATE, six figures,
   FLOW/Manual, score acquis à la prise, singe causal, eau/Retry, sauvegardes et
   préférences en pause restent couverts par les recettes existantes.
3. **Image et mouvement** : revue indépendante des vrais films, tailles natives,
   silhouettes/NB, visage, épaules et vêtement. Une assertion structurelle verte
   n’accorde aucune approbation artistique.
4. **Appareil et livraison** : mesures matérielles identifiées, accueil sans
   moteur, mémoire/lifecycle, PWA, mêmes octets dans les trois jobs puis vrais
   contrôles HTTP/public/offline. L’émulation ne prouve pas les FPS d’un téléphone.

## Contrôles de préparation conservés pour traçabilité

- `node --test tools/public_manifest.test.mjs` : six tests CPU passent après
  extension de l’inventaire ; aucun build/application modifié par ce test.
- `node --test game3d/test/environment-audit.mjs` : cinq témoins CPU vérifient le
  détecteur indépendant. Ils refusent trois clones simplement renommés/recolorés
  ou déplacés globalement, distinguent une vraie modification de forme/composition,
  comptent les ressources encore présentes sous un groupe caché, lisent les
  instances actives et ignorent une simple permutation des indices.
- Une lecture de l’artefact immuable `/workspace/trapeze-light-p3` produit avec le
  nouvel inventaire 85 assets, 94 lignes de fichiers, 69 URLs offline et une union
  de 104 URLs HTTP. C’est un contrôle de compatibilité de l’ancien artefact, pas
  une recette des trois nouveaux mondes et pas une nouvelle mesure publique.
- Les vrais builders passent six tests de construction : égalité de tous les
  attributs/instances entre versions synchrone et coopérative des trois mondes,
  annulation après allocation réelle, événements `dispose` y compris textures,
  texture de ciel empruntée conservée et plateau après six changements de biome.
- `world-landscape.mjs` vérifie les trois structures réellement générées sans
  utiliser leurs noms/palettes/océan commun pour les distinguer. Les neuf variantes
  gardent leur pack, le couloir de vol et leurs pools ; le parcours reste intact.
- Six tests de `tools/environment_readiness.test.mjs` refusent un pack périmé,
  des flags/cache prêts sans texture RGBM réelle, des options de décodage Bitmap
  destructives, une eau utilisant un autre ciel, un faux PMREM et un portrait ne
  correspondant plus aux sources du personnage jouable.

Ces premiers relevés concernent leurs sources au moment du contrôle ; les tableaux
ci-dessus précisent quelle version chaque résultat qualifie. Le prototype
graphique P1 a été refusé en revue d’images : façade vitrée
plate, grandes parois lisses, cylindres basaltiques lisibles comme primitives et
défauts de col/épaule des portraits. Les nouvelles images natives sont jugées
séparément ; aucun nombre vert ne valide rétroactivement ce prototype refusé.

## Inventaire et limites

`tools/public_manifest.mjs` parcourt tous les fichiers réellement livrés, y
compris les nouveaux dossiers `environments/` et `decoders/`. Les fichiers et
dossiers cachés sont exclus ; les liens symboliques sont refusés. Les adresses
physiques des pages de compatibilité restent contrôlées en plus de leurs routes
avec slash. Une URL offline doit correspondre à un fichier livré, de même SHA.
Tout fichier attend HTTP200, hormis la route volontaire `definitely-missing`
qui exige HTTP404. Les queries de build autorisées et leurs valeurs restent
strictement validées.

Le plafond historique de 64 fichiers est remplacé par deux garde-fous distincts :
512 assets/512 URLs offline au maximum, et 96 Kio au maximum pour le JSON sérialisé.
Le second laisse une marge sous la limite Linux de 128 Kio par chaîne d’environnement,
car la CI transmet encore chaque manifeste dans une variable. Un dépassement
échoue explicitement ; aucune troncature n’est autorisée. Ce ne sont pas des
budgets de téléchargement ou de mémoire GPU : ceux-ci sont mesurés séparément.
Les décomptes sont recalculés après chaque build, jamais fixés à 69, 93 ou 104.
Les trois paires physiques RGBM WebP/HDR IBL et leur provenance CC0 sont
requises avec leurs hashes exacts dans l’inventaire public **et** hors ligne.
Après les prototypes HDR direct, le ciel utilise un RGBM2048 partagé avec l’eau,
avec décodage linéaire explicite et range16 ; son HDR512 pour le PMREM vient de
la même radiance, orientation et transformation. Le contrôleur déclare ses URLs
runtime exactes. Le test distingue texture RGBM, source HDR et vrai résultat
PMREM ; il observe le décodage Bitmap sans prémultiplication ni conversion
de couleur, les formats/dimensions/SHA et les deux uniformes de décodage.
Les anciens artefacts HDR direct passent par une branche explicitement distincte.

## Migrations nécessaires des anciens tests

| Ancien présupposé | Contrat à vérifier sur les nouveaux assets |
| --- | --- |
| `routine_browser.waitSceneReady()` exige neuf cartes côtières, le HDR dusk et une façade de trois draws quel que soit le show | Migré : manif exact du pack actif, vrais groupes, HDR décodé/SHA du fetch réel, PMREM et référence de ciel commune à l’eau |
| `cinema_probe` ne joue que Marina | Migré : trois shows, deux personnages portrait/paysage + desktop ; contexte réutilisé pour remplacements/Home ; `--phone-only` déclare son périmètre réduit |
| `world-landscape.mjs` exige quatre zones, douze palmes et zéro texture réseau | Migré : vraie géométrie des trois packs et neuf variantes ; quatre secteurs physiques inchangés |
| Les fichiers de personnage sont cinq WebP à des chemins précis | Contrat cinq cartes maintenu tant que le propriétaire personnage n’annonce pas de migration explicite ; vérifier alors les ressources exactes attendues, pas «au moins une» |
| Un ancien flag global côtier reste ready après un changement de show | Migré : attendre pack effectivement sélectionné + état stage/world ; anciens flags réservés aux anciennes publications sans provenance |
| Startup bloque uniquement l’ancien HDR `dusk-light.hdr` | Migré : HDR bloqués depuis les URLs exactes du precache ; latest-intent, aucun moteur avant Play, import503/retry et Home0RAF conservés |

Les migrations ne peuvent supprimer les mesures de paumes, COM, admission,
énergie ou silhouettes. Les anciennes fixtures de suspension courte restent
pertinentes même si le nouveau rig passe par un adaptateur.
Les gardes natifs restent des paumes attachées à **1 mm maximum**, un COM rendu
à **5 mm maximum**, une trajectoire balistique sans homing et une vraie prise.
L’aide du singe conserve au moins **160 ms** de contact visible avant son boost.
Ces limites sont des critères physiques contrôlés, pas des notes de beauté.

## Matrice structurelle branchée sur les vrais builders

L’outil `tools/environment_audit.mjs` exige un vrai Object3D. Il lit les triangles
et les placements relatifs, sans consulter noms, palettes, UUIDs ou métadonnées.
Le transform global du pack est neutralisé. Sa signature ne constitue pas une
preuve de géologie crédible ; elle détecte surtout l’ancien défaut «même côte,
nouvelle étiquette». Les déformations exclusivement réalisées dans un vertex
shader nécessitent une preuve supplémentaire des positions réellement produites.

Les tests d’intégration vérifient :

- préparer et activer Marina, Airshow et Regatta, puis toutes leurs variantes ;
- examiner les groupes réellement attachés et leurs références de ressources ;
- constater trois structures distinctes sans toucher à `bar.w`, aux positions
  des supports ni aux données de progression ;
- démarrer deux préparations concurrentes et vérifier que seule la plus récente
  peut devenir active, y compris si l’ancienne finit après la nouvelle ;
- observer les vrais événements dispose des géométries/matériaux locaux et garder
  les textures partagées valides ; répéter les allers-retours et vérifier un plateau ;
- confirmer qu’une mise à jour normale ne reconstruit pas continuellement le pack ;
- libérer un contrôleur, puis vérifier l’absence de groupe actif et de tâches résiduelles.

Une simple égalité de compteurs d’inspection n’est pas suffisante. Les CPU tests
Node ne disposent pas de DOM et ne prétendent ni décodage image réel ni préparation
GPU. Les signatures sont relevées à chaque exécution ; elles ne seront figées en
fixtures artistiques qu’après validation du rendu.

## Commandes CPU lorsque les propriétaires annoncent leurs sources stables

```sh
npm run test:logic
npm run test:rig
npm run test:choreography
npm run test:events
npm run test:publication
node --test game3d/test/environment-audit.mjs
node --test tools/environment_readiness.test.mjs
```

La matrice des builders réels est dans le gate `test:rig`. Les commandes de
build et tous les outils Playwright sont exécutés uniquement dans la séquence
réservée par Root. Une erreur pendant l’intégration active n’est pas masquée en
changeant les seuils ; son propriétaire reçoit le contexte exact et la fixture.

## Ordre du préflight natif après le premier build immuable

1. **Startup** : image sélectionnée et portraits réellement peints, zéro moteur/
   contexte GL/requête 3D avant l’intention, settings/scores utilisables, dernière
   intention retenue, erreur/retry, Home sans boucle ni son résiduel.
2. **Tranche verticale** : un héros, trois compositions proxy, départ favorable,
   figure, vraie prise et raté choisi ; captures téléphone intégrales et film continu.
3. **Sélection/lifecycle natifs** : trois biomes dans le même contexte, variante,
   Home puis autre biome, deux héros ; inspecter les vrais groupes, matériaux et
   URLs décodées. Joindre le manifeste actif et les statistiques de construction.
4. **Input et intégration** : commandes natives clavier/tactile, changements de
   forme, pauses/modifiers et préférence appliquée au prochain vol. Puis audio,
   presets réels et vrai PNG de réception.
5. **Recette complète** : trois jobs indépendants conservés, parcours OR des deux
   corps, risques, rencontres et fin complète/Daily. La matrice courte locale ne
   remplace pas les longues recettes CI.
6. **Publication autorisée** : égalité des manifestes, déploiement, HTTP exact
   indépendant, puis cacheHTTP vidé/réseau coupé/reload et premier choix encore
   jamais joué en ligne. Les nouveaux packs/décodeurs doivent aussi fonctionner.

Le dossier de preuves sépare `functionalStatus`, `visualReviewStatus` et
`devicePerformanceStatus`. Un film à temps simulé est étiqueté comme tel.
Chaque capture porte commit/bundle, show/variante, personnage, viewport/DPR,
preset et entrées. Les fichiers bruts, les échecs et le correctif restent liés.
