# Audit de Trapeze Stars

## Direction active — accueil fixe et moteur après PLAY

L'implémentation est gelée. Les validations locales P1/P2 sont détaillées
ci-dessous ; elles restent distinctes de la publication canonique, conditionnée
aux trois jobs QA, au déploiement et aux empreintes publiques identiques.
L'état courant est celui du [workflow de livraison](https://github.com/Wonderself/trapeze/actions/workflows/deploy-pages.yml)
et du badge du README, sans nouveau statut publié déclaré dans cette note.

La nouvelle demande remplace le fond WebGL animé de l'accueil par une image
fixe portrait/paysage et de légers oiseaux. Le shell garde photos, personnages,
spectacles, réglages et commandes accessibles ; moteur, scène, personnages,
matériaux, HDR et audio attendent une intention PLAY ou Daily. Le retour HOME
arrête la boucle 3D. Les corrections de corps naturel et de latence se jugent
sur des séquences et mesures de la nouvelle copie, sans revendiquer un niveau
GTA VI ni des performances d'un téléphone physique.

La stratégie hors ligne a deux étapes. Le manifeste v2 contient l'inventaire
complet et le sous-ensemble `welcome`. Le worker installe seulement l'accueil ;
PLAY déclenche un warmup complet en arrière-plan, avec déduplication, reprise
et accusé de fin. Une installation froide peut rouvrir son accueil hors ligne,
mais le jeu hors ligne exige ce téléchargement volontaire terminé. Les anciens
caches ne sont retirés qu'après sa réussite ; le repli de navigation ne sert
pas l'ancien HTML à la place du nouvel accueil. Les queries de build des dix
atlas et les empreintes publiques restent vérifiées.

**Preuves du prototype P1, non d'une publication finale :** cinq tests purs de
publication/manifeste/worker/client passent. Ils couvrent l'accueil sans moteur,
un warmup incomplet puis repris, la conservation et le retrait des anciens
caches, le HTML hors ligne de la bonne release et un unique message adressé
au worker du bon build après intention de jouer.

L'artefact `trapeze-light-provisional-1` (entrée `index-C4Q06Aru.js`,
SHA-256 `01389d2463ceddf247993aac63fe440af9df96d2304c59bc4e6c0ec949f29297`)
a passé la recette native du démarrage : zéro contexte/tentative WebGL et zéro
requête de moteur/données 3D avant PLAY, menu utilisable sans moteur, dernière
intention conservée, HTTP 503 réel puis RETRY et arrêt de la boucle au retour
HOME avec frames/renders stables. Le JavaScript effectivement chargé avant
PLAY est de **46 889 octets**, **18 224 octets gzip** calculés localement sur
ce fichier. Cette preuve ne mesure ni les FPS d'un téléphone, ni les octets
transférés avec la compression d'un hébergeur, ni un délai garanti après PLAY.
Le test retarde volontairement certaines réponses pour vérifier les courses
entre intentions ; ses temps globaux ne constituent pas un benchmark normal.

La recette native PWA du même P1 passe : **15 ressources d'accueil** se
rechargent hors connexion avec leurs empreintes exactes, aucun moteur n'est
récupéré avant PLAY, puis warmup volontaire et accusé de fin. Une mise à jour
sous ancien worker contourne les atlas empoisonnés ; le premier lancement de
Claire hors ligne utilise ses cinq cartes réelles. Les dix ressources du dossier `assets`
(chunks, photos, fonds/provenance), six Foley et trois sons de public avec
leur provenance sont récupérables avec les bons SHA. Les installations 2D/3D,
les scores et les caches d'autres applications sont préservés.

La copie P2 ajoute une politique de photos bornée (première/meilleure/finale,
au plus trois), PBO/fence puis lecture et encodage différés, annulation HOME ou
nouveau run, arrêt audio HOME explicite, retrait de deux Canvas inutilisés et
bras/poignets/manches repris. La logique locale couvre 1 388 prises ; 70 tests
de rig/rendu, 25 de chorégraphie, 13 d'événements et cinq de publication passent.
La mesure native P2 de lecture photo passe sur `index-D9-CuiMK.js` : vrai PNG
585 × 1266, 929 647 octets, lisible et à l'endroit, sans erreur ni repli Canvas.
Dans SwiftShader local, le coût immédiat passe de toBlob P1 1 089,7 ms à
enqueue PBO P2 5,8 ms. Restent 1 371,3 ms d'attente GPU par timers (55 polls,
0,5 ms CPU cumulé), une lecture CPU différée de 37,6 ms, 0,7 ms de retournement
et 48 ms d'encodage asynchrone inclus ; total 1 464,1 ms. Le coût est déplacé,
pas supprimé. Un PBO réutilisé et une fence libérée sont observés ; l'annulation
reste une preuve CPU distincte. Aucune mesure de téléphone physique ni promesse
« zéro stall ». Voir la [note courte](docs/LIGHT-NATURAL-2026-11-29.md).

Les preuves P1 ne certifient pas à elles seules les corrections P2. Les vidéos
de corps et les validations P2 ci-dessus les complètent ; les trois jobs
indépendants et la comparaison publique exacte restent le contrat de livraison.

**Dernière livraison vérifiée avant cette demande :** `7accb4c`,
[CI 46298711241](https://github.com/Wonderself/trapeze/actions/runs/46298711241)
SUCCESS. Les trois jobs ont comparé les mêmes 70 fichiers puis GitHub Pages et
le contrôle public exact ont passé (61 assets, huit routes et 404). Les six
spectacles ont reçu 168 transferts, puis Daily 20 ; commandes, risques, audio,
archives, PWA et migration des installations passent sur cette copie. Cette
preuve reste historique tant que la nouvelle direction n'a pas sa propre recette.

## Base précédente — 29 novembre 2026, timing réel et parcours doublés

La demande suivante remplace les sauts réussis à tout instant par un vrai risque
de départ. JUMP garde sa charge de 0,28 s ; **relâcher décide immédiatement**,
sans attente automatique du moteur. Une petite jauge au-dessus de JUMP montre
la phase physique et la fenêtre favorable. Hors fenêtre, l'aide de correction
diminue et la trajectoire peut réellement manquer la prise ; les conditions
géométriques de capture ne sont pas artificiellement désactivées. FLOW conserve
l'ouverture assistée du corps. Les figures, contacts, COM et Retry restent actifs.

Les spectacles ont désormais **20/28/36 traversées** et neuf variantes sur
96 barres. Le rail mesure **566,878 unités**, contre 235,303 ; les écarts gagnent
encore 18–20 %. Les clés progrès/Daily sont v3 ; les versions v2 et v1 sont
conservées et affichées séparément sous Scores. Les nouvelles étoiles ne sont
pas héritées des anciens parcours.

Reliefs côtiers, îlots, bosquets, phare et arche utilisent les cartes existantes,
avec géométrie regroupée et détails proches limités en distance. Trois clips CC0
locaux ajoutent ambiance de public, applaudissements et huées ; leurs réactions
proviennent des prises, fins et chutes réelles, avec voix bornées, déduplication
et silence menu/pause/mute. Les portraits fixes, le fond animé et le chargement
différé du bon acteur restent conservés.

Voir [conception et recette de cette passe](docs/TIMING-LONG-COAST-2026-11-29.md).
Les premières preuves natives du prototype donnent trois vraies prises vertes
par corps et quatre vrais ratés EARLY/LATE en FLOW sans figure ni omission
d'OPEN. La jauge est contrôlée contre le verdict réellement consommé.
La grille physique compte 1 388 prises et 824 témoins de bords, sans augmentation
des forces. Un défaut réel de portée pendant une forte compression au singe 38
a été corrigé par une réserve progressive de la butée physique aux petits
rayons ; les bras et le COM restent conservés. Le rejeu natif du préfixe de 35 prises
garde les paumes à la barre, avec le seuil de 1 mm inchangé. La livraison reste
conditionnée au succès des trois jobs sur le
même manifeste et à la comparaison exacte du site public ; les preuves de
prototype seules n'attestent pas la publication.

## Base conservée — portraits immédiats et stratégie mobile

La nouvelle demande exige d'abord une stratégie de réalisme approfondie, puis
des portraits fixes avec un décor toujours animé. Le
[méga-prompt sourcé](docs/MEGAPROMPT-REALISME-MOBILE-2026-11-29.md) examine le
code livré, les limites visuelles, la mémoire, l'animation et les outils gratuits.
Il propose notamment un master Blender, des LOD, KTX2 et un éclairage préparé
hors ligne. Ces chantiers artistiques ne sont **pas** annoncés comme déjà réalisés.

La première passe concrète remplace le studio WebGL de sélection par quatre
images WebP locales, 70 948 octets au total pour les deux résolutions des deux
identités. Aucun acteur ni atlas de personnage n'est construit ou chargé au
menu. PLAY prépare seulement les cinq textures du personnage choisi, construit
son corps en étapes coopératives et le compile avant de lancer la physique.
Les choix rapides sont annulables, les appuis répétés sont dédupliqués et une
erreur de texture permet une nouvelle tentative. Le fond conserve son animation.
Une première recette a révélé que l'initialisation de la scène retardait encore
la peinture des images téléchargées. Un bootstrap léger laisse désormais une
peinture du menu avant d'importer la scène ; l'attente est bornée si les images
ou les frames sont retardées. Les commandes attendent l'installation de leurs
gestionnaires avant de devenir actives.

Le JavaScript pré-PLAY (bootstrap **et** scène) passe de 906 812 à 253 399 octets
gzip avec le même outil Node (−72,1 %). Le module du joueur reste différé ; cette mesure n'est ni un
temps de démarrage ni un résultat FPS sur téléphone. Les géométries visibles
des deux personnages sont conservées, avec suppression des constructions jetées,
projection de surface accélérée et bornes de vêtements skinnés moins coûteuses.
La sortie couleur précède maintenant FXAA ; les cibles de bloom inutiles en
profondeur/stencil n'en allouent plus. Passer de TUCK à PIKE ou LAYOUT conserve
le sens du salto déjà engagé.

**Base livrée conservée :** `2a5fd88`, trois jobs CI réussis et 76 contrôles
publics indépendants. Les parcours 10/14/18, écarts +20 à +30 %, charge 0,28 s,
six figures, FLOW/Manual, contacts réels et archives de sauvegardes restent actifs.
Voir [conception de cette base](docs/CINEMA-LONG-2026-11-29.md).

**Preuves locales de cette passe :** logique complète,
58 tests de rig/rendu/portraits, 23 de chorégraphie, 13 d'événements et trois
de publication réussis. Démarrage natif final réussi : la photo/FCP précède le
début d'import de scène, le fond bouge avec les données joueur/HDR bloquées,
un contexte WebGL et une seule partie malgré des choix/appuis concurrents.
20 cas d'input et neuf de direction/pause/raccourcis passent ; trois cas cinéma
du prototype passent les contacts et la chaîne de rendu. Ce sont des preuves
Chromium/SwiftShader, sans benchmark de téléphone physique.
L'artefact final figé a 66 fichiers contrôlés,
dont les trois chunks JavaScript et les quatre photos. Le workflow de livraison
refait les matrices natives et la migration hors ligne sur trois builds dont
les manifestes doivent être identiques avant déploiement ; il compare ensuite
les octets publics à cet artefact. Le succès du workflow de la révision est la
preuve de publication. Ce constat ne certifie pas une qualité GTA VI.

## Historique des passes précédentes

Les entrées suivantes conservent leurs dates et leur périmètre. Les anciens
sélecteurs, commandes GRAB, spectacles courts, nombres d'assets et états de
publication ne décrivent pas la direction active ci-dessus.

> **29/11/2026 — nouvelle direction : figures aériennes accessibles et corps plus naturels.** Six familles de figures, vols plus longs, FLOW par défaut avec freinage continu et ouverture assistée ; mode manuel optionnel. Genoux, bras, réception, raccords de vêtements et visages repris sur les modèles jouables. Les scores restent acquis à la vraie prise. Cette passe remplace le réglage manuel par défaut de la livraison précédente. Voir [conception, corrections et validation](docs/FREESTYLE-2026-11-29.md).

> **29/11/2026 — refonte complète de la boucle de jeu.** Maintenir/relâcher pour doser l'envol, trois figures composables (groupé, tendu, vrille 3D), OPEN continu et risque choisi ; points provisoires validés à la vraie prise ; trois spectacles courts, objectifs, étoiles, NEXT/REPLAY et Retry rapide. Corps, cadrage et sons locaux CC0 repris ; les sauvegardes historiques sont isolées. La boucle GRAB du 28 novembre est remplacée. Voir [stratégie, sources et validation](docs/GAMEPLAY-2026-11-29.md).

> **28/11/2026 — prise volontaire et risque modéré.** Le jeu demandait seulement JUMP et ne permettait presque jamais de tomber. Chaque vol demande désormais GRAB dans une fenêtre généreuse ; oubli, maintien ou mauvais timing peuvent réellement rater. Les mains, le regard et la réception sont repris ; décor et eau réagissent aux actions, avec nouveaux accessoires côtiers. Voir [interactions et preuves](docs/INTERACTION-2026-11-28.md).

> **28/11/2026 — rencontres, mouvements et côte vivante.** Nouveau parcours avec anneaux facultatifs, prises élevées/mobiles et véritable impulsion de contact du singe ; chute physique, nage visible, requins et récupération ; détails animaliers et accessoires côtiers en pools bornés. Les commandes simples et les modèles humains de la release précédente sont conservés. Voir [rencontres et preuves](docs/ENCOUNTERS-2026-11-28.md).

> **28/11/2026 — jouabilité et personnages repris après retour utilisateur.** JUMP sur appui avec demande tamponnée et élan automatique, SALTO visible en vol, tests à des instants naïfs plutôt qu'au signal idéal, vraies cartes de peau/cheveux CC0 et tenues contemporaines. La revue comprend le cadrage et les gestes sur téléphone. Voir [jouabilité et personnages](docs/PLAYABILITY-2026-11-28.md).

> **27/11/2026 — exigence renforcée : gameplay physique, anatomie et graphisme.** Suspension couplée et COM explicite, vraie portée des paumes, parcours partagé, figures préparées, portraits des modèles anatomiques CC0, cou/cheveux/costumes revus et rendu plus précis. Les premiers résultats insuffisants ont été rejetés sur images réelles. Voir [refonte de réalisme](docs/REALISM-2026-11-27.md).

> **27/11/2026 — troisième direction explicite : identité et véritable envol.** L’utilisateur demande des codes graphiques/polices plus proches de sa référence et un saut réellement animé. Nouvelle identité typographique, squelette articulé, axes de trapèze corrigés, absence de salto automatique, réception absorbée, caméra continue et côte vivante. Voir [mouvement et identité](docs/FLIGHT-IDENTITY-2026-11-27.md).

> **27/11/2026 — nouvelle demande explicite : refonte côtière ambitieuse et interface minimale.** L’utilisateur rejette le rendu Showtime et demande une direction inspirée de GTA VI, avec décors plus beaux, eau/palmiers/ville et presque aucun texte permanent. Six agents travaillent en parallèle ; la boucle de jeu et la publication unique restent conservées. Voir [direction artistique côtière](docs/COAST-ART-2026-11-27.md).

> **27/11/2026 — nouvelle direction explicite de l’utilisateur : un seul jeu.** Le sélecteur à cinq versions est abandonné. Recherche des branches historiques, restauration des éléments Showtime, nouvelle interception physique et simplification de la publication : voir [rapport de reprise](docs/RECOVERY-2026-11-27.md). Les exigences historiques de conservation des cinq versions ci-dessous sont remplacées par cette demande ; elles décrivent les livraisons précédentes.

> **04/11/2026 — publication de l’audit multi-agents vérifiée.** SHA `e6bfb2739a5636cfc99b35245efebab9d6f2bd26`, [run 41811161635](https://github.com/Wonderself/trapeze/actions/runs/41811161635) SUCCESS : contrôles complets et déploiement. Après un 502 GitHub Pages transitoire, relance du seul déploiement réussie (tentative 2). Comparaison externe PASS sur sept routes, quatre assets et 404 exacte. Captures et rapports sauvegardés ; bilan : [audit complet](docs/AUDIT-2026-11-04.md). Le miroir Coolify reste sur sa version précédente, API 401 sans authentification administrative configurée.

> **04/11/2026 — audit multi-agents exécuté et défauts corrigés.** Les restrictions ont été levées : captures réelles, revue visuelle indépendante, 28 vues avec records complets, 48 états Canvas et parcours 3D renforcé PASS. Défauts de logique et d’affichage corrigés, défilement tactile du top 10 vérifié, cache 2D renouvelé. Le candidat attend la CI de publication ; le miroir reste sur l’ancienne version faute d’authentification Coolify. État actuel : [rapport complet](docs/AUDIT-2026-11-04.md). Les mentions de blocage ci-dessous décrivent la tentative antérieure.

> **04/11/2026 — audit multi-agents, candidat local non publié.** Quatre défauts 3D corrigés et revus indépendamment (déconnexion manette, nom de podium HTML, daily à minuit, JSON réseau bloqué). Build et tests ciblés PASS ; suite Canvas complète PASS. **Zéro nouvelle capture** : navigateur/serveur local bloqués par les restrictions techniques, appels de publication interrompus. La dernière release qualifiée reste `70fb24f` ; voir [`docs/AUDIT-2026-11-04.md`](docs/AUDIT-2026-11-04.md) pour preuves et suite exacte. Ne pas assimiler le candidat ou la CI préparée à une validation publique.

> **31/10/2026 — reprise et rapprochement GitHub.** L’arbre de travail fourni était propre au SHA `34a4aec0dd8dae4e6027100c64d7ee9d211e4b31`, identique à `main` lu via le connecteur GitHub. Cela ne prouve pas l’absence de fichiers non synchronisés sur le Mac, qui n’est pas accessible dans cette session. Dernier workflow de `main` retourné par GitHub : [35504732367](https://github.com/Wonderself/trapeze/actions/runs/35504732367), SUCCESS au SHA `cea4db4bb92e6d25968d64f94571ed5a49702968` ; aucune nouvelle livraison attestée pour les correctifs du 16 octobre.
>
> **Livraison GitHub Pages effectuée :** les deux correctifs 3D existants sont intégrés au SHA `70fb24f7cd7f2886e44d9e41778da7ebc135bb1d`. Le [run 41210281933](https://github.com/Wonderself/trapeze/actions/runs/41210281933) est SUCCESS (verify et deploy). Comparaison externe supplémentaire PASS : sept pages, quatre assets, 404 personnalisée et contenu exact du nouveau build sur GitHub Pages. **Reste miroir :** redéployer la ressource Coolify existante sur ce SHA puis comparer ses octets. Le snapshot suivi `/3d` a ensuite été régénéré pendant cette reprise. Les huit sessions restent closes ; aucun nouveau mode requis. Les contrôles hors navigateur relancés passent : dix cas de stockage, contrat de manifeste public, chargement et états des quatre Canvas, douze niveaux Deluxe, six traversées City, fuzz City de 60 000 pas et portée des six vols.
>
> **Reprise réseau débloquée le 31 octobre.** Les commandes autorisées avec accès réseau installent maintenant les dépendances et ouvrent le serveur de test. `npm run verify:deploy` PASS : build Vite frais, snapshot `/3d` synchronisé, 28 vues, commandes desktop/tactiles, migration des caches et rechargement hors ligne 2D/3D. Contrôle navigateur ciblé supplémentaire : démarrage avec médailles `null` et lignes de podium invalides, puis géométrie des commandes avec podium/photo synthétiques dans quatre viewports, sans erreur JS. Le parcours WebGL complet termine avec EXIT CODE 0 : quatre mondes, tour infini, 51 150 points, combo 47, photo PNG et records persistés. Les deux refus réseau du fournisseur simulé sont attendus. Publication GitHub Pages vérifiée séparément, comme indiqué ci-dessus. Miroir HTTPS : HTTP 200 ; administration Coolify retrouvée sur `http://188.245.182.200:8000/login`, authentification requise et aucun accès administratif configuré ici. L’accès direct au Mac et la QA physique restent distincts.

> **16/10/2026 — validation GitHub de branche réussie, aucune publication.** Run [38860877485](https://github.com/Wonderself/trapeze/actions/runs/38860877485) sur `resume/cloud-20261016`, SHA `0bc963c97dd009ebe040878d033d863e9fecd22c` : installation/build, Canvas, pages/responsive/service-worker et parcours Three.js PASS. Configure Pages, upload artefact et job deploy SKIPPED. Aucun paiement/runner ajouté. Ce workflow ne contenait pas le contrôle `storage3d`, dont les dix contrôles locaux restent une preuve séparée ; son branchement est sauvegardé après le run, sans modifier le code du jeu ni relancer une CI.

> **16/10/2026 — garde de régression branchée.** Le contrôle léger `game3d/test/storage3d.mjs` existait mais n’était appelé ni par la vérification locale de livraison ni par la CI Pages. Nouveau `npm run test:storage`, appelé avant le build dans `verify:deploy` et avant l’installation des dépendances dans le job de vérification existant. Aucun déclencheur, permission, condition de publication ou environnement changé. Exécution ciblée du nouveau script : 10 contrôles PASS ; aucun build, suite navigateur, CI distante ou publication lancé.

> **16/10/2026 — fin de partie sur petit écran corrigée dans les sources.** Avec photo et dix scores, Share/Menu dépassaient 568 px (environ 649–703 px), sans défilement. Le seul écran `#over` devient défilant, garde ses enfants non comprimés et réserve le bas pour les commandes fixes. Rendu DOM/CSS synthétique mesuré à 320×568, 390×844, 768×1024 et 1440×900 : Replay/Share/Menu atteignables après défilement, centre non recouvert. Aucun WebGL ou parcours de jeu rejoué ; les 28 vues historiques ne sont pas répétées. Aucun build : `/3d` et publication conservent l’ancien code.

## Archive générale du dépôt

## Vérification de livraison — 16 octobre 2026

La version applicative `cea4db4bb92e6d25968d64f94571ed5a49702968` est vérifiée à nouveau sur GitHub Pages et le miroir Coolify existant. `npm run verify:deploy` passe : 28 vues responsive, commandes Classic/Deluxe/City/2D et caches PWA en ligne/hors ligne. `node game3d/test/smoke3d.mjs` termine avec EXIT CODE 0 ; les deux refus réseau du fournisseur simulé sont le scénario attendu de repli local, pas une erreur applicative réelle. `tools/public_smoke.mjs` passe sur chaque hébergement : 7 pages, 4 assets, 404 et contenu exact. Aucun redéploiement inutile ni modification fonctionnelle ; contrôle sur appareils physiques distinct et non exécuté.

État historique enregistré le 31 octobre 2026 : **démo publique des cinq versions**, avec Trapeze Stars 3D (`game3d/`, Three.js + Vite) en vedette. Ce sélecteur a depuis été remplacé par le jeu unique.

## Sélecteur de démo du 2026-09-20

- Les cinq cartes présentent chacune un modèle précis en anglais, comme **association éditoriale pour la démo**, et non comme auteur exclusif du jeu : DeepSeek V4.1 Flash, Grok 4.6, GPT-5.6 Sol en mode Ultra de Codex, Claude Opus 5 et GPT-6 Astra. Chaque jeu a en réalité bénéficié de plusieurs outils IA ; cette distinction est visible avant les cartes et ne suggère aucun partenariat. Ultra est un mode Codex, pas un autre modèle.
- Les emblèmes vectoriels sont originaux et locaux, pas des logos officiels des fournisseurs. Les chartes de marque, en particulier celle de DeepSeek, n'autorisent pas à présenter librement leurs marques graphiques. Le sélecteur conserve cinq cartes entièrement cliquables, sans requête tierce au démarrage.
- La recette locale couvre les cinq associations, leur lisibilité et les cibles cliquables aux quatre formats du smoke site, en plus du build, des contrôles des jeux et des caches PWA. La publication cible et le miroir sont des preuves séparées.

## Release de maniabilité du 2026-09-19

- Les **cinq versions restent visibles** dans le sélecteur. L'interface publique, y compris les aides au démarrage et en pause, est en anglais. Les indications et boutons s'adaptent au clavier/souris ou au tactile.
- L'absence d'action ne lance plus de partie automatique ni de boucle de démonstration. Les parties engagées passent en pause après une vraie inactivité ; le contrôle maintenu n'est pas pris pour de l'inactivité. Le mode démo 3D reste seulement un hook de test explicite.
- Maniabilité et lisibilité retravaillées sur les cinq jeux ; cordes jumelées, mains/barre et mât 3D corrigés. Les anciens choix de langue FR enregistrés pour City/Deluxe ne rendent plus l'UI française.
- **VERIFIED_TARGET** pour cette release : commit `7efd482f264a1a1c898fc6bea17606df20879ec9`, [run GitHub Actions 35459104595](https://github.com/Wonderself/trapeze/actions/runs/35459104595) vert, vérification externe du contenu exact des sept pages, trois assets et de la 404. Miroir Coolify historique déployé avec succès (`ihtq9ln70a4mlsnf0r1emkz0`) sur le même SHA ; les sept pages, trois assets et la 404 y ont été comparés au checkout. Tests locaux et CI Canvas/PWA/3D verts.
- **Nouvelle passe UI/UX et maniabilité, VERIFIED_LOCAL** : Classic tient dans un téléphone paysage, ses commandes ne masquent plus le menu ni la pause et la traînée suit la caméra ; City et Circus Alzahir affichent des actions tactiles adaptées à l'état, avec davantage de place au terrain 2D en paysage ; la 3D conserve la prise quand un autre doigt/clavier/manette intervient et n'affiche « RELEASE NOW » que si la barre suivante est atteignable. Le sélecteur conserve les cinq cartes et l'image de partage les représente toutes. `npm run verify:deploy` vert : 28 page/viewport, aides/contrôles des quatre Canvas, cache PWA en ligne/hors ligne ; suite Canvas complète verte (12 niveaux Deluxe, six traversées City, 8 000 actions aléatoires par version) ; smoke 3D complet vert sur quatre mondes + tour infini. **La preuve cible de cette nouvelle passe reste à établir par la CI et le miroir après publication.**
- La CI vérifie maintenant l'URL GitHub Pages **depuis un runner extérieur**, avec comparaison du contenu exact des sept pages, du bundle 3D, des deux service workers et de la 404. Pour chaque release suivante, le miroir Coolify existant doit être redéployé manuellement, sans recréer la ressource ni enregistrer ses changements de configuration en attente.
- **NOT_RUN sur appareils physiques** : iPhone/iPad/Android réels non disponibles. Les simulations tactiles Chromium ne remplacent pas cette preuve.

<!-- ═══ NEXT (lu par CLAUDE.md pour l'auto-avancement) ═══
AUCUNE SESSION ⬜ RESTANTE — les 8 sessions 3D (3D-1 à 3D-8) sont ✅ Fait.
PRÉPARATION GITHUB PAGES : complète localement sur `main`. À la racine, `npm run build` régénère le snapshot
versionné `/3d` et l'artefact complet ignoré `/_site`; le workflow `.github/workflows/deploy-pages.yml` publie
`/_site` après commit/push sur `main` et contrôles verts. `docs/` contient uniquement la documentation : ne jamais
y copier `game3d/dist/`. Publication initiale **PASS_PRODUCTION** le 2026-09-13 : commit `a69e34d`, run GitHub Actions
`34778875942`, sept routes publiques en HTTP 200 et 404 personnalisée vérifiées.
PWA/CACHES : PASS sur les contrôles automatisés de redéploiement et de rechargement hors ligne.
QA TÉLÉPHONES RÉELS : BLOCKED_ACCESS — recette `docs/QA-APPAREILS-REELS.md` prête, mais aucun appareil ni service distant authentifié n'est disponible; ne pas assimiler les tests desktop/mobile headless à une validation iOS/Android réelle.
SUPABASE : DEFERRED_USER — le client WORLD est codé et testé, mais l'activation distante reste un choix optionnel
d'Emmanuel (guide `game3d/SUPABASE_SETUP.md`; fonctionnement LOCAL complet sans configuration).
COOLIFY : PASS_PRODUCTION_MIRROR — projet `Trapeze`, application `ns4sg8w44wow0wkowg0co4kk`, déploiement
`ihtq9ln70a4mlsnf0r1emkz0` du SHA `7efd482`; HTTPS valide, sept routes `200`, trois assets et 404 vérifiés. GitHub Pages reste canonique.
CHOIX FUTURS (à valider avec Emmanuel avant de lancer une nouvelle session) :
  - Trailer vidéo (captures d'écran orchestrées via le harnais __game.warp + enregistrement d'onglet).
  - Localisation FR/EN de la page vitrine showcase.html (le jeu reste anglais).
  - Mode duo alterné, ghost replay, annonceur de cirque ou optimisation/code-splitting du bundle, si souhaités.
════════════════════════════════════════════════════════ -->

> 🤖 **Auto-avancement** : ce repo est piloté par `CLAUDE.md`. À l'ouverture, Claude lit ce fichier,
> exécute la **première session `⬜ À faire`** du tableau, teste, met à jour l'historique, puis commit+push.
> **Une session à la fois.**

## 🚦 OÙ ON EN EST
- Jeux **Canvas** : ✅ Classic, Deluxe, City et Circus Alzahir sont terminés et conservés. La racine `index.html` est le sélecteur des cinq versions, pas un jeu.
- Jeu **3D** (`game3d/`) : 🟢 **jouable + beau** — arène sous chapiteau, pendule → lâcher noté → arc → rattrapage, combos, tricks, étoiles/anneaux, 3 vies, menu podium 3D et PWA. Le build racine produit `/3d` et `/_site`; GitHub Pages publie l'artefact `/_site`, jamais `docs/`.
- Livraison web (2026-09-19) : **VERIFIED_TARGET** sur <https://wonderself.github.io/trapeze/> au SHA `7efd482` (run `35459104595`) et sur <https://trapeze.188.245.182.200.sslip.io/> (déploiement Coolify `ihtq9ln70a4mlsnf0r1emkz0`) ; sept routes, trois assets exacts et 404 personnalisée vérifiés sur les deux cibles. PWA/caches automatisés : **PASS**. QA sur téléphones physiques : **NOT_RUN**.
- Leaderboard mondial : client livré; backend Supabase facultatif et **DEFERRED_USER**. Le classement LOCAL reste la configuration par défaut pleinement fonctionnelle.
- Objectif validé par Emmanuel (2026-07-18) : rendre le 3D **génial et addictif** — jouabilité d'abord, puis beauté, diversité, rétention. Verrous monofichier/no-build levés.
- Ce qui manque au 3D aujourd'hui (diagnostic honnête, mis à jour) :
  1. ~~Zéro skill réel~~ ✅ réglé en 3D-1 (timing gradé PERFECT/GOOD/OK, tricks, pompage).
  2. ~~Variété encore limitée~~ ✅ réglé en 3D-3 (4 mondes Cirque/Jungle/Plage/Espace, 1 mécanique par monde, filet bonus, transitions).
  3. ~~Feel plat~~ ✅ réglé en 3D-1 (slow-mo, trail, confettis, caméra vivante) et 3D-4 (**audio complet** : musique générative par monde + SFX).
  4. ~~Beauté perfectible~~ ✅ réglé en 3D-2 (chapiteau rayé complet, mât/piste, persos Marc/Claire différenciés + animés, menu podium 3D tournant, rideau, rim light, sol réfléchissant léger).
  5. ~~Zéro rétention~~ ✅ réglé en 3D-4 (high score + best combo + médailles persistés, mode infini, replay < 1 s).

## 🗓️ TABLEAU DES SESSIONS (roadmap 3D)
| # | Session | Objectif (1 ligne) | Coût | Durée est. | Modèle conseillé | Statut |
|---|---------|--------------------|------|------------|------------------|--------|
| 3D-1 | Jouabilité & game feel | Le timing devient un vrai skill (Perfect/Good/OK), tricks aériens, slow-mo, caméra vivante, particules, trail | 🔴 | ~60-90 min | Fable 5 | ✅ Fait (2026-07-18) |
| 3D-2 | Beauté & identité | Chapiteau complet, matériaux riches, Marc/Claire différenciés et animés, menu 3D podium | 🔴 | ~60-90 min | Opus | ✅ Fait (2026-07-18) |
| 3D-3 | Diversité & mondes | 4 mondes (Cirque/Jungle/Plage/Espace) + 1 mécanique nouvelle par monde, transitions | 🔴 | ~60-90 min | Fable 5 | ✅ Fait (2026-07-19) |
| 3D-4 | Addiction & rétention | Audio complet, high score + médailles + best combo persistés, mode infini avec montée en difficulté | 🟡 | ~45-60 min | Fable 5 | ✅ Fait (2026-07-19) |
| 3D-5 | Manette & podium local | Gamepad API + top 10 local avec initiales (localStorage), écran de saisie | 🟡 | ~45-60 min | **Opus 4.8** | ✅ Fait (2026-07-19) |
| 3D-6 | Accessibilité & partage | `prefers-reduced-motion`, option « réduire les flashs », contraste HUD, photo finish (Web Share) | 🟢 | ~30-45 min | **Sonnet 5** | ✅ Fait (2026-07-19) |
| 3D-7 | Premium showcase | Intro cinématique, mode attract/démo, feu d'artifice+ovation, défi quotidien, page vitrine, scaffold leaderboard | 🟡 | ~60-90 min | **Sonnet 5** | ✅ Fait (2026-07-22) |
| 3D-8 | Leaderboard mondial | Client Supabase REST complet (0 dépendance), onglets LOCAL/WORLD, envoi à la saisie des initiales, guide SUPABASE_SETUP.md prêt-à-coller | 🟡 | ~45-60 min | **Sonnet 5** | ✅ Fait (2026-07-23) |

Légende coût : 🟢 léger · 🟡 moyen · 🔴 lourd (à faire en début de fenêtre de quota)

**Règle de choix du modèle** (à annoncer à Emmanuel avant chaque session) :
- 🔴 lourd ou mécanique délicate à équilibrer (physique, audio génératif, difficulté) → **Fable 5** (`claude-fable-5`).
- 🟡 moyen, périmètre bien spécifié dans la fiche → **Opus 4.8** (`claude-opus-4-8`).
- 🟢 léger, polish/options/fixes ciblés → **Sonnet 5** (`claude-sonnet-5`).
- Correctif d'une ligne, question sur le repo → Sonnet 5 suffit toujours.

## 📝 DÉTAIL DES SESSIONS

### Session 3D-1 — Jouabilité & game feel (🔴) — LE CŒUR
**Principe directeur** : le fun d'un jeu de trapèze = *la tension du timing*. Le lâcher doit récompenser la précision, pas être automatique.

**Ce qu'on fait** (tout dans `game3d/src/`, principalement `main.js`) :
1. **Timing gradé** : dans `release()` (~l.110), remplacer le seuil binaire `omega > 0.25` par une note de timing basée sur la proximité du pic d'énergie avant (`omega` max au passage du point bas, idéal = lâcher entre le point bas et ~60% de la montée avant). 3 grades : **PERFECT** (fenêtre serrée, ~±8%), **GOOD** (~±25%), **OK** (le reste du balancer avant). Effets : PERFECT → arc rapide + slow-mo 0.35× pendant 0.4 s au moment du catch + « PERFECT! » doré plein écran + ×2 sur le gain ; GOOD → arc normal ; OK → arc plus lent et plus bas, catch *in extremis* (frisson). Lâcher en arrière = chute (comme aujourd'hui `fumble`).
2. **Tricks aériens** : pendant `fly`, un tap/Space supplémentaire déclenche une **vrille** (accélère `G.spin`, pose tuck). Chaque vrille complète bouclée avant le catch = +50 × combo, affiché « FLIP +50 ». Risque/récompense : une vrille entamée non finie au catch → catch quand même mais bonus perdu (pas de punition dure, c'est pour des enfants).
3. **Pompage du balancer** : maintenir le doigt/Space appuyé pendant `swing` augmente doucement l'amplitude cible (AMP 0.85 → 1.25) ; amplitude plus grande = arc plus long possible → nécessaire pour les barres éloignées (voir §5).
4. **Caméra vivante** : kick de FOV (58→64, retour élastique) au lâcher ; micro screen-shake (0.15 s) au fumble ; pendant le slow-mo PERFECT, la caméra se rapproche légèrement (dolly-in 10%). Garder le lissage lerp actuel.
5. **Variété du rail** : générer les barres avec espacement variable (4.5–7.5) et hauteur de pivot variable (PY ±1.2). Les barres éloignées exigent pompage + PERFECT. Ajouter 2-3 **anneaux bonus** flottants sur les arcs (passer au travers = +75, particules).
6. **Particules & trail** : trail rubané derrière le héros en vol (THREE.Points ou ribbon simple, teinte arc-en-ciel pendant vrille) ; burst de confettis au catch (20-30 particules, couleurs des guirlandes) ; poussière d'étoiles au ramassage.
7. **HUD feel** : le score « pop » (scale 1→1.25→1) à chaque gain ; compteur de combo permanent visible dès x2 avec petite jauge de temps avant expiration (le combo retombe si > 6 s sans catch — nouvelle règle, ajoute de l'urgence douce).

**Ne pas toucher** : la boucle rAF + `dt` clampé, l'architecture modules, le `window.__game` de test (l'**étendre** : exposer `grade` du dernier catch et `tricks`).
**Critères de réussite** (headless `smoke3d.mjs` enrichi) : (a) un lâcher au pic avant → grade PERFECT constaté dans `__game.state()` ; (b) un lâcher très tôt → OK ou fumble ; (c) une vrille déclenchée en vol → bonus compté ; (d) partie complète gagnable ; (e) 0 erreur JS ; (f) captures : slow-mo PERFECT visible (texte à l'écran), trail en vol.

**Prompt de lancement prêt à copier :**
> Lis AUDIT.md (racine du repo trapeze) — ne re-diagnostique pas. Exécute la **Session 3D-1 — Jouabilité & game feel** exactement comme décrite : timing gradé PERFECT/GOOD/OK dans release(), tricks aériens (tap en vol = vrille bonus), pompage du balancer (appui maintenu), caméra vivante (FOV kick, shake, dolly slow-mo), rail varié (espacement/hauteur variables + anneaux bonus), trail + confettis + star dust, HUD pop + combo à expiration 6 s. Étends window.__game (grade, tricks) et le test headless pour vérifier les critères (a)-(f). À la racine, `npm run build` (rafraîchit `/3d` et `/_site`, jamais `docs/`). Mets à jour AUDIT.md (statut 3D-1 → ✅ + historique), commit, push. Réponds concis, diffs seulement.

### Session 3D-2 — Beauté & identité (🔴)
1. **Chapiteau complet** : parois cylindriques rayées rouge/crème en dégradé sombre, plafond conique avec mât central, entrée lumineuse au fond ; le starfield reste visible par l'ouverture du toit. Matériaux : toile légèrement rugueuse, piste avec disque central brillant.
2. **Marc & Claire vraiment différenciés** : coiffures distinctes (mèches/couettes), tenues détaillées (cape courte pour Marc, tutu pour Claire), visages plus expressifs (sourire, joues) ; anim : jambes battantes en swing (déjà), bras tendus en vol, salut au catch PERFECT.
3. **Menu podium 3D** : remplacer les pastilles 2D par les deux persos 3D sur un podium tournant sous projecteur, celui sélectionné salue ; rideau 3D qui s'ouvre au premier affichage.
4. **Éclairage/matériaux** : env. de teinte par zone, rim light des persos, sol réfléchissant léger (MeshStandardMaterial metalness/roughness ajustés — PAS de Reflector coûteux).
**Budget perf** : 60 fps mobile → pas de nouvelles ombres dynamiques au-delà de l'existant, instancing pour tout ce qui se répète, drawcalls < 120.
**Critères** : captures avant/après nettes ; 0 erreur JS ; le menu montre les persos 3D animés.

### Session 3D-3 — Diversité & mondes (🔴)
1. **4 mondes** de 12-14 barres enchaînés : Cirque (actuel) → **Jungle** (lianes à la place des cordes, feuillage, lucioles, vert/or) → **Plage** (coucher de soleil, palmiers, mouettes, sable) → **Espace** (néon, gravité de vol réduite −20%, étoiles filantes). Palette lumière + fog + props par monde ; bannière de transition « World 2 — Jungle » + fondu.
2. **1 mécanique par monde** : Jungle = barres qui *avancent/reculent* lentement (±1.5 sur X) ; Plage = rafales de vent visibles (particules) qui poussent l'arc (compensable à la vrille) ; Espace = gravité réduite + anneaux en mouvement.
3. **Filet bonus** : sous chaque monde, à mi-hauteur de chute, un filet *une fois par monde* rattrape le héros (rebond, pas de vie perdue, « SAVED BY THE NET! ») — généreux pour des enfants.
**Critères** : les 4 mondes traversables d'affilée en headless ; captures de chaque monde ; 0 erreur JS.

### Session 3D-4 — Addiction & rétention (🟡)
1. **Audio** : musique WebAudio générative par monde (réutiliser l'approche du jeu 2D : `playCircus/playJungle/...` adaptables) + SFX (woosh au lâcher, ding au catch, fanfare PERFECT, applaudissements au monde bouclé).
2. **Persistance** (localStorage `ts3d_*`) : high score, meilleur combo, médailles par monde (Bronze/Silver/Gold/Diamond selon score), affichés au menu.
3. **Mode infini** : après le monde 4, boucle avec vitesse de balancer +5%/monde et fenêtre PERFECT −5% (plancher raisonnable) ; le « run » devient le cœur addictif.
4. **Écran de fin enrichi** : récap étoiles/combos/médaille + « Made with ❤ for Marc & Claire » + bouton replay immédiat (< 1 s pour relancer — crucial pour l'addictivité).
**Critères** : reload → high score conservé ; mode infini atteint en headless ; 0 erreur JS.

**Prompt de lancement prêt à copier (modèle : Fable 5) :**
> Lis CLAUDE.md puis AUDIT.md (racine du repo trapeze) — ne re-diagnostique pas, applique l'Étape 0 (resync git). Exécute la **Session 3D-4 — Addiction & rétention** exactement comme décrite : musique WebAudio générative par monde + SFX (woosh/ding/fanfare/applaudissements), persistance localStorage `ts3d_*` (high score, best combo, médailles par monde affichées au menu), mode infini après le monde 4 (+5 % vitesse et −5 % fenêtre PERFECT par boucle, avec plancher), écran de fin enrichi avec replay < 1 s. Étends `window.__game` et `smoke3d.mjs` pour vérifier les critères (persistance après reload, mode infini atteint). À la racine, `npm run build` (rafraîchit `/3d` et `/_site`, jamais `docs/`). Mets à jour AUDIT.md (statut 3D-4 → ✅ + historique + NEXT → 3D-5), commit, push sur main. Réponds concis, diffs seulement.

### Session 3D-5 — Manette & podium local (🟡)
1. **Gamepad API** (jeu 3D d'abord) : bouton A = maintenir/lâcher (mapping identique à Space), détection à chaud (`gamepadconnected`), petit badge « 🎮 » au HUD quand une manette est active. Zéro dépendance, API native.
2. **Podium local top 10** : à la fin d'un run classé dans le top 10 (localStorage `ts3d_board`), écran de saisie de 3 initiales (style arcade, molette de lettres jouable au clavier/tactile/manette) ; tableau affiché au menu (rang, initiales, score, médaille).
3. **Intégration menu** : le podium des scores partage l'écran menu sans casser le podium 3D des persos (panneau latéral ou onglet).
**Critères** : manette simulée ou mapping vérifié en headless si possible, sinon vérif clavier du flux de saisie ; top 10 persistant après reload ; 0 erreur JS.

**Prompt de lancement prêt à copier (modèle : Opus 4.8) :**
> Lis CLAUDE.md puis AUDIT.md (racine du repo trapeze) — ne re-diagnostique pas, applique l'Étape 0 (resync git). Exécute la **Session 3D-5 — Manette & podium local** exactement comme décrite : Gamepad API (bouton A = maintenir/lâcher, badge 🎮 au HUD), top 10 local avec saisie de 3 initiales style arcade (localStorage `ts3d_board`), tableau des scores au menu sans casser le podium 3D. Étends le test headless (top 10 persistant après reload). À la racine, `npm run build` (rafraîchit `/3d` et `/_site`, jamais `docs/`). Mets à jour AUDIT.md (statut, historique, NEXT → 3D-6), commit, push sur main. Réponds concis, diffs seulement.

### Session 3D-6 — Accessibilité & partage (🟢)
1. **Accessibilité** : respecter `prefers-reduced-motion` (couper shake/slow-mo visuel excessif), option « réduire les flashs » dans le menu (persistée), passe de contraste sur le HUD (fond semi-opaque derrière les textes fins).
2. **Photo finish** : à la fin d'un run, capture du plus beau moment (`canvas.toBlob()` sur le catch PERFECT au combo max) + bouton « Share » (Web Share API, fallback téléchargement PNG).
3. **Polish final** : tout petit backlog restant (curseurs, focus clavier des menus, titre de page, favicon 3D).
**Critères** : option persistée après reload ; blob de partage généré en headless ; 0 erreur JS.

**Prompt de lancement prêt à copier (modèle : Sonnet 5) :**
> Lis CLAUDE.md puis AUDIT.md (racine du repo trapeze) — ne re-diagnostique pas, applique l'Étape 0 (resync git). Exécute la **Session 3D-6 — Accessibilité & partage** exactement comme décrite : `prefers-reduced-motion` + option « réduire les flashs » persistée, contraste HUD, photo finish (canvas.toBlob du catch PERFECT au combo max + Web Share API avec fallback téléchargement), micro-polish (focus clavier, titre, favicon). Étends le test headless (option persistée, blob généré). À la racine, `npm run build` (rafraîchit `/3d` et `/_site`, jamais `docs/`). Mets à jour AUDIT.md (statut, historique, NEXT → « aucune session ⬜ : proposer la suite »), commit, push sur main. Réponds concis, diffs seulement.

### Session 3D-7 — Premium showcase (🟡) — ✅ Fait (2026-07-22)
Transformer le jeu en démo commerciale de premier plan, budget 0 € (aucune API payante, tout en navigateur) :
1. **Intro cinématique** au premier menu : dolly aérien 3,6 s (ease-out) qui descend du rail vers le podium, spots qui s'allument en séquence (SFX `spot`), logo « TRAPEZE STARS » animé en DOM/CSS, fanfare finale, puis rideau. Skippable au premier input (clavier/pointeur/manette, écouteur en phase capture), auto-sautée si `?lowfx` ou reduced-motion, rejouable via le bouton 🎬. Harnais : `intro()`, `skipIntro()`, `playIntro()`.
2. **Mode attract/démo** : après 20 s d'inactivité au menu (navigateurs réels uniquement — désactivé sous `navigator.webdriver`), un bot joue tout seul (même stratégie que le bot du smoke test : pomper, lâcher au pic, vrille contre le vent Plage) avec bandeau « DEMO — press any key to play ». Tout input rend la main au menu ; la run démo n'écrit ni records ni board. Harnais : `attract()`, `startAttract()`, `toMenu()`.
3. **Feu d'artifice + ovation** : un seul système `THREE.Points` additif poolé (260 particules), 2-4 salves selon « réduire les flashs », déclenché en fin de run si tour complet (lap ≥ 1), score n°1 du board, ou nouveau best du daily ; SFX `firework` (boom+sifflement) et `ovation` (crescendo d'applaudissements ~3,5 s).
4. **Daily challenge** : bouton 📅 DAILY au menu — LCG seedé sur la date UTC (AAAAMMJJ) qui re-tire hauteurs de pivot et dérives Jungle (X du rail et décor inchangés → mêmes mondes, drawcalls intacts), même rail pour tout le monde le même jour ; best du jour persisté `ts3d_daily`, « Today's best » au menu ; les scores daily ne rentrent pas dans le board principal (rail différent). Un flag `G.daily`, pas de duplication de boucle. Harnais : `daily()`, `startDaily()`.
5. **Page vitrine** source `game3d/public/showcase.html` (émise dans `/3d` et `/_site`, autonome, dark, responsive, anglais) : hero + « ▶ Play the demo », 3 captures compressées (`game3d/public/shots/*.jpg`, ~60-110 kB), grille de 8 features, chips tech, section « Built session by session with Claude », footer contact + dédicace Marc & Claire discrète. Zéro JS, zéro tracking.
6. **Scaffold leaderboard mondial** `game3d/src/net.js` (non branché, non bundlé tant qu'il n'est pas importé) : classe `LocalBoard` (sémantique identique au board actuel) + `SupabaseBoard` (REST fetch, zéro dépendance, fallback local silencieux) + `createBoard()`. **Pour l'activer (0 €)** : créer un projet Supabase gratuit, table `scores` (SQL fourni en commentaire du fichier), politiques RLS insert/select anonymes, coller URL + clé anon dans les constantes en tête de `net.js`, puis brancher `createBoard()` dans `main.js`. Non configuré = comportement strictement identique à aujourd'hui.

### Session 3D-8 — Leaderboard mondial (🟡) — ✅ Fait (2026-07-23)
Leaderboard mondial complet, budget 0 € (Supabase free tier), il ne manque que les 2 valeurs publiques d'Emmanuel :
1. **Config en un fichier** : `game3d/src/net-config.js` exporte `SUPABASE_URL` + `SUPABASE_ANON_KEY` (vides par défaut = comportement local strictement identique, zéro requête réseau). Mode d'emploi en commentaire + guide pas-à-pas `game3d/SUPABASE_SETUP.md` (compte gratuit sans CB, script SQL avec RLS, où trouver URL/clé anon, pourquoi la clé anon est publique par conception).
2. **Client REST** dans `net.js` : fetch direct sur PostgREST (pas de @supabase/supabase-js — bundle léger), timeout 3,5 s, 1 retry sur les GET (jamais sur les POST), échec toujours silencieux. Anti-abus client : initiales A-Z0-9 (3 chars), score clampé 0..500 000 (= contrainte SQL), un envoi max par run — la vraie garde est la RLS côté serveur (INSERT/SELECT anonymes bornés, pas d'UPDATE/DELETE).
3. **UI onglets LOCAL / WORLD** sur le panneau HIGH SCORES (menu + écran de fin), WORLD visible seulement si configuré ; « … » pendant le fetch, repli LOCAL silencieux si échec ; entrée du joueur surlignée ; envoi du score au moment de la saisie des initiales existante (les runs DAILY restent hors classement — rail différent). Fetch uniquement au menu/fin de run, jamais en jeu.
4. **Tests** (smoke3d) : (r) non configuré → onglet WORLD absent + zéro régression sur tout le flux existant ; (s) endpoint Supabase mocké (`page.route`) + `__game.netTest(url,key)` → GET remplit l'onglet WORLD, run terminé → POST vérifié (initiales/score, 1 seul envoi) ; (t) réseau en échec → repli LOCAL sans erreur JS.

## 🔍 RÉFÉRENCE TECHNIQUE (game3d/ — pour ne pas relire le code)
- **Stack** : Three.js 0.160 + Vite 8, modules dans `game3d/src/` : `main.js` (état `G`, physique pendule `stepBar`, `release()`, arc assisté kinématique `flyFrom/flyTo/flyT`, caméra, boucle, UI DOM, **menu podium 3D** `menuGroup`/`turntable`/`menuHeroes`/`curtain`, **filets** `nets[]`, **rafales** `updateWind`, `window.__game` pour tests) ; `scene.js` (renderer, ACES, bloom UnrealBloomPass 0.7/0.85/0.82, rim light froide + fill chaud — expose `ambient/key/rim/fill` pour le mood) ; `world.js` (**4 mondes** : chapiteau complet sur son segment (parois/toit rayés `stripeTexture`, mât, arche de sortie, piste, foule+fanions InstancedMesh, spots), **Jungle** arbres/lianes/lucioles, **Plage** soleil couchant émissif + mer + palmiers + mouettes battantes, **Espace** grille néon additive + 5 portes toriques néon + planète annelée + étoiles filantes ; **`applyMood(stage,x)`** = blend fog/bg/hémisphère/key par smoothstep ±4 autour de chaque frontière ; `update(t)`) ; `player.js` (héros low-poly différenciés, `poseHero` états swing/fly/salute/idle).
- **Mondes (3D-3)** : `BARS_PER_WORLD=12`, `NWORLDS=4` → `NBARS=48` ; `worldSegs[]` = bornes X à mi-chemin entre mondes ; premier bar de chaque monde à `PY0` (entrée douce). Espacement par monde : Cirque/Espace 4.5–7.5, **Jungle 4.2–5.6** (ses barres dérivent en X : `mv≈±1.0`, suivi de cible en vol → toujours rattrapable), **Plage 4.5–6.5** (rafales `G.wind` sinusoïdales ; en vol `G.windOff` dérive l'arc, vrille = dérive ×0.3, catch raté si `|windOff|>1.35` → « GUSTED! »). **Espace** : `flyDur ×1.25`, `reach ×1.12`, chute `GF×0.8`, anneaux bonus oscillants en Y. **Filet bonus** : 1 par monde à `NET_Y=-3.6`, rebond sans perte de vie (« SAVED BY THE NET! »), opacité 0.1 une fois utilisé. Bannière DOM `#banner` « World N — Nom » au premier catch du monde + `#worldTag` sous le score + `#windTag` 💨.
- **Constantes clés** (`main.js` haut de fichier) : `PY0=6.2` (pivot, varié ±1.2 par barre), `L=3.3`, `AMP_MIN/MAX=0.85/1.25` (pompage), `NBARS=48` (4×12, seed LCG déterministe), `MISS_Y=-7`, `NET_Y=-3.6`, `COMBO_TIME=6`, `MEDAL_T=[800,1800,3500,6000]` (Bronze/Silver/Gold/Diamond sur le score par monde).
- **Audio (3D-4)** : `audio.js` — WebAudio 100 % synthétisé, zéro asset. Musique générative par monde (scheduler à lookahead 0.3 s piloté par `updateAudio(mode)` dans la boucle rAF ; BPM/progression/mélodie par monde dans `BPM/PROG/MEL`, fade in/out via `musG`). SFX exportés dans `sfx.*` (whoosh, catch(combo), perfect, flip, star, ring, net, fumble, fanfare, applause, click). `initAudio()` appelé au premier geste (et dans `startGame` pour le headless), `setMuted` piloté par le bouton 🔇 (persisté `ts3d_mute`).
- **Rétention (3D-4)** : localStorage `ts3d_high/ts3d_combo/ts3d_medals/ts3d_mute` via `REC`+`loadRec/saveRec`. Médailles par monde sur `G.wScore` (score gagné dans le monde), records max en mémoire + affichage menu (`#best`) et écran de fin (`#overStats/#overMedals/#newBest`, boutons REPLAY direct + MENU). **Mode infini** : attraper la barre 48 → `lapComplete()` (médailles, respawn étoiles/anneaux/filets, warp barre 0, combo conservé) ; chaque monde traversé en endless incrémente `G.diffN` → vitesse du balancer ×(1+0.05·diffN) cap 1.4, fenêtres PERFECT/GOOD ×0.95^diffN planchers 0.065/0.20.
- **Manette & podium local (3D-5)** : `pollGamepad()` appelé chaque frame lit `navigator.getGamepads()` (guardé). Bouton A = grip/release en jeu (edge-detecté, `gpPrevA`), action primaire ailleurs ; d-pad 12-15 + stick gauche débounce (`gpAxPrimed`) → `gpNav` (au menu : gauche/droite change de perso ; sans effet sur l'écran de saisie, une manette ne pouvant pas taper de texte). Badge `#gpBadge` (fixe, hors `#hud`) piloté par `gpActive`/`updateGpBadge`. Leaderboard : `BOARD` (localStorage `ts3d_board`), `boardRank(score)` (nb d'entrées ≥ score, ex-æquo dessous, -1 si hors top 10), `boardAdd(name,...)` (push+sort+slice 10, renvoie l'index ; champ `.i` conservé pour compat avec les anciennes entrées 3-lettres déjà en localStorage). **Saisie du nom (correctif 2026-07-23, remplace la molette arcade 3-lettres)** : vrai champ `<input id="entryInput" maxlength="20">` dans `#entry`, autofocus (ouvre le clavier virtuel mobile), `sanitizeName(v)` filtre lettres (tout script)/chiffres/espace/apostrophe/tiret, trim, cap 20, fallback `'PLAYER'` si vide. `openEntry(rank)` vide+focus le champ ; `entryConfirm()` lit/sanitize `ui.entryInput.value` → `showOver()`. Clavier : Enter confirme (Space n'est plus intercepté globalement quand un `<input>`/`<textarea>` a le focus — `typingTarget()` — pour pouvoir taper des espaces dans le nom). Manette : le bouton A ne peut pas taper, donc il **valide** le nom déjà tapé si le champ n'est pas vide, sinon il se contente de refocus + un shake visuel `.needsName` (`gpA`). `renderBoard` : colonne `.bIn` passée en `flex:1` avec `text-overflow:ellipsis` (au lieu d'une largeur fixe à 3 caractères) pour accueillir des noms jusqu'à 20 caractères sans dépasser le panneau (menu latéral étroit ou écran de fin plus large). Harnais : `board()`, `entry()` → `{open, value}`, `setEntry(str)` (tape le nom directement, tronqué à 20), `entryConfirm()`, `gp()`.
- **Leaderboard mondial (3D-8)** : `net-config.js` = SEUL fichier à éditer pour activer (URL + clé anon, vides par défaut ; guide `game3d/SUPABASE_SETUP.md`). `net.js` = client REST PostgREST par `fetch` (aucune dépendance) : `netConfigured()`, `netSetConfig(url,key)` (hook de test), `fetchWorldTop(10)` → `[{i,s,w,l}]` sanitizés ou `null`, `submitWorldScore({name,score,world,lap})` (clamp 0..500000, throttle 1 envoi/run réarmé par `netNewRun()` dans `startGame`), timeout 3,5 s + 1 retry GET. **Depuis le correctif nom complet (2026-07-23)** : `cleanName(v)` remplace `cleanInitials` — mêmes règles que `sanitizeName` côté `main.js` (letters/chiffres/espace/apostrophe/tiret, cap 20, fallback `PLAYER`) ; le champ *wire*/colonne SQL reste `initials` pour la compat avec un projet Supabase déjà déployé (voir la note de migration dans `SUPABASE_SETUP.md` si la contrainte SQL limite encore à 3 caractères). Dans `main.js` : `boardTab`/`worldRows`/`lastNetSubmit`, `renderBoard` génère les onglets `.bTabs/.bTab` quand configuré, `refreshWorldBoard()` (fetch au menu/fin de run uniquement, échec → retour silencieux à l'onglet LOCAL), envoi dans `entryConfirm` (hors daily/attract). Table SQL `scores` (initials/score/world/lap/created_at) avec RLS INSERT+SELECT anonymes bornés, pas d'UPDATE/DELETE.
- **Contrôles (depuis 3D-1)** : *maintenir* = s'accrocher & pomper, *relâcher* = lâcher la barre, *tap en vol* = vrille. **Manette : A = maintenir/lâcher (identique Space).** `releaseBar()` note le timing (`diff = |θ−0.45·amp|/amp`) : PERFECT <0.12 (arc 0.6 s, portée 5.0, gain ×2, slow-mo 0.35× au catch), GOOD <0.35 (0.75 s, 4.2), OK sinon (0.95 s, 3.0) ; portée ×(0.85+pompage×0.3) ; cible hors de portée → arc court puis chute (« TOO FAR! »). Arrière/faible → fumble.
- **États** : `G.mode` menu/playing/win/over ; `G.state` swing/fly/fumble. Le choix Marc/Claire est appliqué en jeu (`rebuildHero`).
- **Harnais** : `window.__game` = `start(char)`, `down()`, `up()`, `action()` (tap), `pick(char)` (sélection menu), **`warp(i)`** (téléporte sur la barre i, caméra recalée — pour captures/tests), `state()` → {mode, state, active, score, lives, combo, grade, flips, flipBonus, theta, omega, amp, timeScale, hero, world, worldName, netSaves, wind, windOff, **lap, diffN, starsGot, flipsTot, maxCombo**}, `menu()` → {podium, heroes, curtainOpen, char}, **`records()`** → {high, bestCombo, medals, mute}, **`over()`** (force la fin de partie), **`wipe()`** (efface les records ts3d_*, y compris `ts3d_daily`), **`audio()`** → {ready, running, muted}, **`mute(bool)`**, **3D-7 : `intro()`/`skipIntro()`/`playIntro()`, `attract()`/`startAttract()`/`toMenu()`, `daily()`/`startDaily()`**, **3D-8 : `net()` → {configured, tab, loading, rows, lastSubmit}, `netTest(url,key)` (injecte une config à chaud et bascule sur l'onglet WORLD)**. `?lowfx` dans l'URL = rendu sans bloom (fallback GPU lents + accélère le headless).
- **UI** : DOM overlay (`#hud #menu #over #combo #tapBtn #flash`), pile de polices système arrondies sans requête tierce.
- **Build/deploy moderne** : installer une fois avec `npm ci --prefix game3d && npm ci --prefix tools`, puis lancer `npm run verify:deploy` à la racine. `npm run build` rebuild le 3D, synchronise le snapshot versionné `/3d` et prépare l'artefact complet `/_site`; `npm run test:site` couvre les sept pages dans quatre viewports (28 passages), les liens, contrôles tactiles et règles d'accessibilité de base ; `npm run test:sw` couvre la migration des caches historiques, le redéploiement et le rechargement hors ligne. Le workflow `.github/workflows/deploy-pages.yml`, déclenché sur `main`, publie `/_site` et refuse toute autre référence. **`docs/` est exclusivement documentaire et ne doit jamais recevoir de build.**
- **Test headless** : `node game3d/test/smoke3d.mjs` (flags SwiftShader déjà dans le script). **Agnostique env.** : utilise `tools/browser_helpers.mjs` et le `playwright-core` verrouillé dans `tools/`, résout un Chromium disponible, lit `dist/` relativement au script et écrit les captures dans `DELIVER_DIR` ou, par défaut, `game3d/test/out/`. Vérifie WebGL, menu 3D, progression via `__game`, erreurs console. Critères 3D-1 (a)-(f) + 3D-2 (g) menu + 3D-3 (h) filet 1×/monde, (i) captures des 4 mondes via `warp`, + **3D-4 : (d) tour complet puis mode infini enclenché (lap ≥ 1, diffN ≥ 1), (e) écran de fin enrichi + records écrits (NEW BEST, stats, médailles), (f2) records intacts après reload, (j) contexte WebAudio créé** (flag `--autoplay-policy=no-user-gesture-required`) + **3D-5 : (k1) manette simulée (`navigator.getGamepads` mocké) → badge actif, A démarre la partie, débranchement détecté (code 17), (k2, depuis le correctif nom complet) frappe clavier réelle dans `#entryInput` d'un nom de 21 caractères → tronqué à 20, entrée en tête du board sur l'écran de fin (code 18), top 10 persistant après reload (code 19)** + **3D-8 : (r) non configuré → onglet WORLD absent (code 27), (s) Supabase mocké via `page.route` → GET remplit WORLD (28) + POST du run vérifié avec un nom complet (« SUPER CHAMPION »), 1 seul envoi (29), (t) réseau en échec → repli LOCAL silencieux (30)** → EXIT 0. ⏱ la traversée complète prend plusieurs minutes.
- **Jeu 2D installable** (`2d/`) : logique de jeu conservée ; PWA, responsive paysage, zoom navigateur, reduced-motion, sortie mobile et focus clavier durcis pour la livraison.

## ✅ HISTORIQUE
- [2026-09-14] Sélecteur central des cinq versions + navigation de retour ✅ — `index.html` présente désormais Classic, Deluxe, City, Circus Alzahir et Stars 3D au même niveau, dans cinq cartes entièrement cliquables. Chaque jeu expose **Toutes les versions** avec cible tactile, focus clavier et chemins relatifs compatibles GitHub Pages/Coolify; le retour reste au premier plan sur les écrans de rotation mobile. `tools/site_smoke.mjs` vérifie les cinq destinations, l'ordre avant le comparatif, la visibilité/cliquabilité des retours et peut capturer les sept routes dans quatre viewports. QA locale : **PASS** sur 28 couples route/viewport, 11/11 scénarios Canvas, PWA 2D/3D en ligne/hors ligne et parcours Three.js complet. GitHub Pages : run `34783583874` vert au SHA `a5bd5bb`. Miroir Coolify historique remis en ligne sans recréation : déploiement `ccpqtdpd7ftrfs4fiib57peu`, même SHA, certificat Let's Encrypt valide, HTTP→HTTPS, sept routes `200`, 404 personnalisée et consoles accueil/2D/3D sans erreur. QA physique : **BLOCKED_ACCESS**, recette consignée dans `docs/QA-APPAREILS-REELS.md`.
- [2026-09-13] Déploiement GitHub Pages et documentation d'exploitation ✅ — les **8 sessions 3D restent livrées**. Pipeline unifié à la racine : `npm run build` produit `/3d` + `/_site`, `npm run verify:deploy` enchaîne build, smoke du site et validation PWA/offline, puis `.github/workflows/deploy-pages.yml` publie `_site` depuis `main` uniquement. `docs/` est désormais réservé à la documentation; les anciennes mentions historiques « build déployé dans `docs/` » décrivent l'ancienne topologie et ne sont plus des instructions. QA locale : **PASS** sur 28 couples route/viewport (320×568 à 1280×720), liens internes, contrôles tactiles, zoom/focus, caches historiques, upgrade/offline des deux PWA et parcours 3D intégral (WebGL, quatre mondes, endless, photo/partage, scores). Production : **PASS_PRODUCTION** sur <https://wonderself.github.io/trapeze/> avec le commit initial `a69e34d` et le run `34778875942`; sept routes HTTP 200 et 404 personnalisée vérifiées. Activation Supabase : **DEFERRED_USER** (optionnelle; classement LOCAL fonctionnel). Miroir Coolify : **BLOCKED_ACCESS** (optionnel et non requis). QA sur téléphones iOS/Android physiques : **NOT_RUN**.
- [2026-08-07] Réorg repo ✅ (Sonnet 5) — **page de choix 2D/3D + hébergement Coolify**, demande directe d'Emmanuel (voir un domaine Coolify pointé sur le repo). Racine `index.html` remplacée par une page de choix statique (design circus, deux cartes 🕹️ 2D / 🚀 3D, zéro dépendance/JS de jeu). Jeu 2D déplacé tel quel dans `2d/` (`index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png` — tous en chemins relatifs, donc rien à changer dans le code du jeu, scope PWA devient `2d/`). Jeu 3D : `docs/` (build GitHub Pages) **copié** dans `3d/` (nouveau, servi par Coolify) — contenu strictement identique, chemins relatifs (`base:'./'` dans `game3d/vite.config.js`) donc aucun changement de build nécessaire ; les deux dossiers doivent être régénérés ensemble à chaque futur build 3D (`CLAUDE.md` étape 5 mise à jour en conséquence). Aucun Dockerfile/nginx.conf ajouté : Coolify sert le dépôt comme site statique classique (index.html à la racine du domaine configuré dans la ressource → « Domains »). `test/smoke.mjs` mis à jour (`2d/index.html` au lieu de `index.html`). Docs (`README.md`, `CLAUDE.md`, `GAME_DESIGN.md`, `CHARACTERS.md`, `ROADMAP.md`) mises à jour pour refléter la nouvelle arborescence. **N'affecte ni la logique de jeu 2D ni 3D** (fichiers déplacés/copiés, jamais réécrits).
- [2026-07-23] Fix ✅ (Sonnet 5) — **saisie du nom complet (20 caractères) au lieu des 3 initiales arcade**, demande directe d'Emmanuel. Remplacé la molette 3-lettres (`LETTERS`, `entryChars[3]`, `entrySlot`, `entrySpin/entryMove`) par un vrai `<input id="entryInput" maxlength="20">` dans `#entry` : focus auto (clavier virtuel mobile natif), Enter ou bouton ✔ OK confirment, `sanitizeName()` filtre lettres/chiffres/espace/apostrophe/tiret + trim + cap 20 + fallback `PLAYER` si vide. Piège corrigé au passage : le listener global Space (contrôle de vol) interceptait la barre d'espace même quand le champ avait le focus, empêchant de taper des espaces dans un nom — ajout d'un garde `typingTarget()` (ignore Space si un `<input>`/`<textarea>` est actif). Manette : ne peut pas taper, donc le bouton A valide un nom déjà saisi (clavier/tactile) si le champ n'est pas vide, sinon refocus + shake visuel `.needsName` (`gpA`), et le d-pad ne fait plus rien sur cet écran (plus de molette à piloter). `renderBoard`/CSS `.bIn` passés en `flex:1;text-overflow:ellipsis` (au lieu d'une colonne fixe 3 caractères) pour des noms jusqu'à 20 caractères sans dépasser le panneau, ni au menu (rail étroit, ellipsis vérifiée visuellement : « Marc-An… ») ni à l'écran de fin (plus large, nom complet affiché). **`net.js`** (leaderboard mondial 3D-8, toujours inactif par défaut) : `submitWorldScore({name,...})` + `cleanName()` élargi au même filtre (20 car.), colonne SQL/wire laissée `initials` pour compat avec un projet déjà déployé. **Rétrocompatibilité locale** : `BOARD`/`ts3d_board` ne change pas de forme (`{i,s,m,l}`), les anciennes entrées 3-lettres s'affichent normalement, aucune migration nécessaire. `window.__game` : `entry()` → `{open, value}`, `setEntry(str)` tape le nom (tronqué 20), `entryConfirm()` inchangé ; `entrySpin/entryMove` retirés (n'ont plus de sens sans molette). Smoke test réécrit (k2 : frappe clavier réelle de « MARC THE GREAT WONDER » (21 car.) → vérifié tronqué à 20 exactement dans le champ, sur le board et après reload ; s : soumission monde avec « SUPER CHAMPION ») : **EXIT 0** — 0 erreur JS hors fonts sandbox + mock volontairement coupé, captures vérifiées (aucun dépassement visuel, ni au menu ni à l'écran de fin). Build déployé dans `docs/`.
- [2026-07-23] Session 3D-8 ✅ (Sonnet 5, session lancée en Fable 5) — **leaderboard mondial (Supabase, 0 €)**. **Client complet** : `net-config.js` (seul fichier à éditer, URL + clé anon vides par défaut) + `net.js` réécrit en client REST PostgREST par `fetch` pur (zéro dépendance npm) : GET top-10 `?select=initials,score,world,lap&order=score.desc&limit=10`, POST du score, timeout 3,5 s, 1 retry sur les GET, échec toujours silencieux (repli local), anti-abus client (initiales A-Z0-9, score clampé 0..500 000, 1 envoi/run). **UI** : onglets LOCAL/WORLD sur le panneau HIGH SCORES (menu + fin), WORLD seulement si configuré (ou via le hook de test `__game.netTest`), « … » pendant le fetch, entrée du joueur surlignée, envoi au moment de la saisie d'initiales existante, daily hors classement, fetch jamais en jeu. **Guide** `game3d/SUPABASE_SETUP.md` : pas-à-pas FR (compte gratuit sans CB, SQL table `scores` + RLS INSERT/SELECT anonymes bornés sans UPDATE/DELETE, récupérer URL/clé anon, coller, rebuild) + pourquoi la clé anon est publique. Smoke test étendu (r absent si non configuré / s mock `page.route` GET+POST vérifiés / t échec réseau → repli silencieux) : **EXIT 0** — flux 3D-1→3D-7 inchangé (zéro régression), POST unique {initials:"SUP", score:100, world:0, lap:0} capturé, 0 erreur JS hors fonts sandbox et mock volontairement coupé. Build déployé dans `docs/`. Reste pour allumer : suivre SUPABASE_SETUP.md (5 min) et coller 2 valeurs dans `net-config.js`.
- [2026-07-22] Session 3D-7 ✅ (Sonnet 5, session lancée en Fable 5) — **premium showcase**. **Intro cinématique** (dolly aérien 3,6 s + spots séquencés + logo CSS animé, skippable au 1er input, auto-skip `?lowfx`/reduced-motion, rejouable 🎬, harnais `intro/skipIntro/playIntro`). **Mode attract** (bot autonome après 20 s d'inactivité menu, bandeau « DEMO — press any key to play », tout input rend la main, aucune écriture de records ; auto-déclenchement coupé sous `navigator.webdriver`, harnais `attract/startAttract/toMenu`). **Feu d'artifice + ovation** (un pool `THREE.Points` additif 260 pts, 2-4 salves, SFX `firework`/`ovation`/`spot` ajoutés à `audio.js`) sur tour complet, top-1 ou best daily. **Daily challenge** (bouton 📅, LCG seedé date UTC re-tirant hauteurs+dérives Jungle, X/décor inchangés, `ts3d_daily`, « Today's best » au menu, hors board principal, harnais `daily/startDaily`). **Page vitrine** `docs/showcase.html` + 3 captures compressées `docs/shots/*.jpg`. **Scaffold leaderboard mondial** `game3d/src/net.js` (Local+Supabase, inactif, mode d'emploi 0 € en commentaire). Smoke test étendu (n intro skippable, o attract start/stop, p daily déterministe sur 2 loads + distinct du rail de base, q showcase dans dist avec CTA) : **EXIT 0** ×2 — endless lap 1 score 57 125, combo x47, « ACE » en tête, 0 erreur JS hors 4× `ERR_CONNECTION_RESET` fonts sandbox. Build déployé dans `docs/`. Aucune session ⬜ restante — suite proposée dans le bloc NEXT (activer Supabase, trailer, vitrine FR/EN).
- [2026-07-19] Session 3D-6 ✅ (Sonnet 5) — **accessibilité & partage**. **Accessibilité** : `prefers-reduced-motion` détecté (`matchMedia`) et respecté (atténue shake/slow-mo visuel excessif) + option HUD « réduire les flashs » (`#fxBtn`) persistée (`localStorage ts3d_reducefx`), état combiné exposé par `window.__game.a11y()` (`osReducedMotion`, `reduceFx`, `effective`) ; passe de contraste sur le HUD (fonds semi-opaques derrière les textes fins pour la lisibilité). **Photo finish** : capture automatique du plus beau moment (`canvas.toBlob()` sur le catch PERFECT au combo max de la run) exposée via `window.__game.photo()` (blob PNG + URL), bouton **Share** sur l'écran de fin (Web Share API `navigator.share` avec le blob, fallback téléchargement PNG si indisponible). **Polish final** : favicon 3D dédié (`game3d/public/favicon.svg`), titre de page, focus clavier des menus. Smoke test étendu (l : toggle a11y en direct + persistance après reload ; m : blob photo généré + bouton Share visible) : **EXIT 0** — run endless score 53 275, combo x47, médailles [🥈,💎,💎,💎], "ACE" en tête du board, 0 erreur JS hors font sandbox (3× `ERR_CONNECTION_RESET` Google Fonts en sandbox, ignorées). Build déployé dans `docs/`. **Les 6 sessions du plan 3D (3D-1 à 3D-6) sont maintenant ✅ Fait** — aucune session ⬜ restante ; suite à définir avec Emmanuel (voir bloc NEXT).
- [2026-07-19] Session 3D-5 ✅ (Opus 4.8) — **manette & podium local**. **Gamepad API** : polling par frame (`pollGamepad`), bouton A (index 0) = maintenir/lâcher, mapping strictement identique à Space en jeu (press→`handleDown`, release→`handleUp`) ; hors jeu, A = action primaire (menu → PLAY, écran de fin → REPLAY, saisie → valider) ; d-pad (12-15) + stick gauche débounce → navigation (menu : gauche/droite change de perso ; saisie : haut/bas fait défiler la lettre, gauche/droite change de colonne) ; détection à chaud via `gamepadconnected`/`gamepaddisconnected` + **badge 🎮** fixe au HUD. **Podium local top 10** : `localStorage ts3d_board` (initiales, score, médaille, lap), `boardRank`/`boardAdd` (ex-æquo placés en-dessous, cap 10), **écran de saisie arcade** de 3 initiales (`#entry`, molette A-Z0-9 jouable clavier ⬆⬇⬅➡/Enter, tactile ▲▼, manette) déclenché quand un run entre dans le top 10 avant l'écran de fin ; tableau des scores rendu au **menu** (`#menuBoard`, panneau latéral droit qui ne masque pas le podium 3D) **et** sur l'écran de fin (`#overBoard`, entrée du run surlignée). Harnais étendu : `board/entry/setEntry/entrySpin/entryMove/entryConfirm/gp`, `wipe` efface aussi `ts3d_board`. Smoke test enrichi (k1 gamepad simulé : badge + A démarre la partie + débranchement ; k2 flux de saisie piloté au clavier → "ACE" ; e écran de fin + entrée écrite ; f top 10 persistant après reload) : **EXIT 0** — run endless score 51 100 combo x47, "ACE" en tête du board, records et board intacts après reload, 0 erreur JS hors font sandbox. Build déployé dans `docs/`. Prochaine étape : **Session 3D-6 — Accessibilité & partage** (Sonnet 5).
- [2026-07-19] Session 3D-4 ✅ (Fable 5) — **addiction & rétention**. **Audio** : `audio.js` 100 % WebAudio synthétisé — musique générative par monde (Cirque oom-pah 132 BPM, Jungle percussions+marimba 116, Plage nappes chaudes 92, Espace basse saw filtrée+arpèges 124 ; scheduler lookahead dans la boucle rAF, fondu selon l'état de jeu) + 11 SFX (whoosh, ding gradé par combo, fanfare PERFECT, flip, étoile, anneau, filet « boing », fumble, fanfares, applaudissements, clic UI) + bouton 🔊/🔇 persisté. **Rétention** : high score, best combo et médailles par monde (Bronze 800 / Silver 1800 / Gold 3500 / Diamond 6000 sur le score par monde) persistés en localStorage `ts3d_*`, panneau BEST au menu, écran de fin enrichi (NEW BEST animé, grille stats étoiles/flips/combo/laps, rangée de médailles, bouton REPLAY qui relance sans passer par le menu). **Mode infini** : la barre 48 boucle vers la barre 0 (bannière « TOUR COMPLETE — ENDLESS MODE! », combo conservé, étoiles/anneaux/filets respawnés) ; chaque monde traversé accélère le balancer +5 % (cap ×1.4) et rétrécit les fenêtres PERFECT/GOOD −5 % (planchers 0.065/0.20). Harnais : `records/over/wipe/audio/mute` + état enrichi. Smoke test réécrit (d endless, e écran de fin+records, f2 persistance après reload, j WebAudio) : **EXIT 0** — tour complet score 53 175, combo x47, médailles [🥈,💎,💎,💎], records intacts après reload, 0 erreur JS hors font sandbox. Build déployé dans `docs/`. Prochaine étape : **Session 3D-5 — Manette & podium local** (Opus 4.8).
- [2026-07-19] Réconciliation & plan de sessions (Fable 5) — la Session 3D-3, terminée mais restée sur la branche `claude/lance-3d-3-gwjxwe` (push sur `main` jamais effectué → session « fantôme » invisible depuis un clone frais), a été **vérifiée en headless** (rebuild + `smoke3d.mjs` EXIT 0 : 4 mondes traversés, victoire score 51 175, combo x47, filet testé, 0 erreur JS) puis **ramenée sur `main` en fast-forward**. Docs : colonne « Modèle conseillé » + règle de choix du modèle dans le tableau des sessions, fiches et prompts pour 3D-4/3D-5/3D-6, **Étape 0 de resync git** ajoutée au protocole de `CLAUDE.md` (leçon : un clone de session peut être périmé/mono-branche — toujours `git fetch origin main` avant d'analyser quoi que ce soit). Note : la branche `claude/derniere-session-3d-72w49o` contient une passe pseudo-3D du jeu 2D faite depuis une base périmée (avant la refonte des personnages) — **archivée, à ne pas merger** (le 2D est gelé ; tout son contenu est déjà couvert ou dépassé par le jeu 3D).
- [2026-07-19] Session 3D-3 ✅ (Fable 5) — **diversité & mondes** : rail porté à 48 barres = 4 mondes de 12 (Cirque → Jungle → Plage → Espace), chapiteau resserré sur son segment avec arche de sortie, sols par monde. **Jungle** : lianes vertes, arbres, lucioles additifs, barres qui dérivent en X (suivi de cible en vol pour rester généreux). **Plage** : coucher de soleil émissif + halo, mer, palmiers, mouettes battantes, rafales de vent visibles (streaks) qui poussent l'arc — la vrille réduit la dérive ×0.3, « GUSTED! » si la rafale gagne. **Espace** : gravité de vol réduite (arcs ×1.25, portée ×1.12, chute ×0.8), grille néon, 5 portes toriques néon, planète annelée, étoiles filantes, anneaux bonus oscillants. **Filet bonus** 1×/monde (« SAVED BY THE NET! », rebond sans perte de vie, filet grisé ensuite). Transitions : `applyMood` blende fog/fond/lumières autour de chaque frontière + bannière « World N — Nom » + tag de monde au HUD. Harnais étendu (`warp`, world/netSaves/wind) ; smoke test enrichi : filet sauve 1× puis vie perdue, captures des 4 mondes, traversée intégrale par bot (EXIT 0, 0 erreur JS hors font sandbox). Build déployé dans `docs/`. Prochaine étape : **Session 3D-4 — Addiction & rétention**.
- [2026-07-19] Identité personnages (hors-session, demande d'Emmanuel) — canon fixé dans `CHARACTERS.md` : **Marc le petit** (jeune, blond, cheveux longs, **natte animée** dans le dos) et **Claire la grande** (blond clair, cheveux longs, étoile d'or). Appliqué en **2D** (natte 5 segments réactive à l'état, chevelures refaites, échelles 1.22/1.38, spotlight suiveur, Wake Lock) et en **3D** (`player.js` : deux blonds différenciés, natte en pivot animée dans `poseHero`, tailles 0.92/1.06 compensées au point de prise `GRIP_Y`). Docs musclées : README, GAME_DESIGN, CHARACTERS, ROADMAP. Smoke test a–g verts, build redéployé dans `docs/`.
- [2026-07-12] Audit 2D complet (Fable 5) — 4 bugs critiques identifiés, plan 2 sessions.
- [2026-07-13] Session 1 (2D) ✅ — delta-time 60 Hz, musique infinie, fichier unique, UI anglais, pause auto, fix crash Game Over.
- [2026-07-18] Repo « Cowork-ready » (Opus) — consolidation sur `main`, `CLAUDE.md` autopilote, `AUDIT.md` optimisé.
- [2026-07-18] Session 2 (2D) ✅ — écran-titre cadeau, game feel, polish, PWA, « Made with ❤ for Marc & Claire ». Testé headless, 0 erreur.
- [2026-07-18] 🚀 **Trapeze Stars 3D** (Opus) — verrous levés par Emmanuel ; base Three.js+Vite jouable : arène, pendule→arc assisté→catch, combos, étoiles, PWA, build→`docs/`. Testé headless WebGL (progression vérifiée, 0 erreur JS).
- [2026-07-18] Roadmap 3D rédigée (Fable 5) — 4 sessions planifiées (jouabilité/feel → beauté → mondes → rétention), diagnostic des manques, critères testables, prompts prêts.
- [2026-07-18] Session 3D-2 ✅ (Opus) — **beauté & identité** : chapiteau complet (parois + toit rayés rouge/crème via CanvasTexture, mât + pennant, entrée lumineuse, piste disque brillant à liseré doré, sol légèrement réfléchissant), fanions passés en InstancedMesh (budget drawcalls), rim light froide + fill chaud dans `scene.js`. Marc & Claire vraiment différenciés (Marc cape rouge + mèche + bleu ; Claire tutu + couettes/nœuds + rose), visages expressifs (sourire, joues, éclat des yeux), bras en pivots d'épaule → bras tendus « en étoile » en vol + **salut** au catch PERFECT. **Menu podium 3D** : les 2 persos sur un podium doré tournant sous projecteur (rim light), le sélectionné se lève et salue ; **rideau de velours** qui s'ouvre au 1er affichage ; DOM du menu refondu (pastilles 2D supprimées, chips de nom, centre dégagé pour le podium). `smoke3d.mjs` rendu agnostique (Playwright/chemins) + critère (g) menu 3D + captures. Test headless EXIT 0 (a–g verts, 0 erreur JS hors font sandbox). Build déployé dans `docs/`. Prochaine étape : **Session 3D-3 — Diversité & mondes**.
- [2026-07-18] Session 3D-1 ✅ (Fable 5) — le timing est devenu le cœur du jeu : contrôle « maintenir pour pomper, relâcher pour voler », lâcher noté PERFECT/GOOD/OK (fenêtres sur la phase du pendule), portée d'arc dépendante du grade + pompage (les grands écarts exigent pompage + bon timing, sinon « TOO FAR! » et chute), vrille bonus au tap en vol (+50×combo par tour complet), slow-mo 0.35× + confettis + gain ×2 au catch PERFECT, FOV kick au lâcher, shake au fumble, dolly-in en slow-mo, trail additif (arc-en-ciel en vrille), rail varié déterministe (espacement 4.5–7.5, hauteur ±1.2, 3 anneaux bonus +75), combo qui expire en 6 s avec jauge, score « pop ». Équilibrage validé par bot : partie gagnable sans perdre de vie en pompant + visant le pic (score 4850, combo x15). Critères (a)-(f) du plan tous verts en headless (EXIT 0), `?lowfx` ajouté comme fallback GPU. Build déployé dans `docs/`. Prochaine étape : **Session 3D-2 — Beauté & identité**.

### Correctif ciblé du 2026-10-16 — reprise des sauvegardes 3D

Des valeurs JSON locales mal formées structurellement (`ts3d_medals=null`, ligne de podium sans score, défi du jour sans score) provoquaient une exception dans le menu. Les lecteurs normalisent maintenant les compteurs et les quatre médailles, conservent les lignes valides du top 10 et ignorent les défis invalides. Aucune suppression ni réécriture de stockage au chargement.

Régression réelle reproduite avant correction (TypeError dans `refreshBest`), puis `node game3d/test/storage3d.mjs` : **10 contrôles réussis** sur les lecteurs et fonctions de rendu de production, sans WebGL. Syntaxe JavaScript et `git diff --check` validés. Aucun build ni déploiement : le snapshot `/3d` et les sites publiés ne contiennent pas encore ce correctif ; la validation navigateur et la régénération restent à effectuer lors de la prochaine livraison autorisée. Les huit sessions restent clôturées ; aucune fonctionnalité ajoutée.
