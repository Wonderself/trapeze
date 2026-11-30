# Trapeze Stars

[![Publication main](https://github.com/Wonderself/trapeze/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/Wonderself/trapeze/actions/workflows/deploy-pages.yml?query=branch%3Amain)

Un seul jeu de trapèze pour Marc & Claire, dans trois lieux distincts : une baie
Art déco au soleil couchant, une gorge tropicale et un archipel volcanique à
l’heure bleue.
Trois spectacles — **MARINA**, **AIRSHOW**, **REGATTA** — proposent désormais
**20, 28 et 36 traversées**, des anneaux, des prises mobiles et jusqu'à trois
étoiles. Chaque spectacle a trois variantes de parcours.

| Spectacle | Traversées | Objectifs supplémentaires |
| --- | ---: | --- |
| MARINA | 20 | Réussir 2 styles et passer 2 anneaux |
| AIRSHOW | 28 | Réussir 3 styles et enchaîner 2 styles dans 2 vols distincts |
| REGATTA | 36 | Réussir 4 styles et passer 3 anneaux |

Finir suffit pour une première étoile. Le rail comporte **96 barres**, réparties
en quatre districts de 24. Chaque district a deux séquences différentes de
rencontres, avec des passages élevés, des traversées et des prises mobiles.
Les distances nominales augmentent encore de 18 à 20 % ; le rail mesure
566,878 unités. L'écart moyen est de 5,967 unités, contre 5,006 auparavant
(+19,2 %).

**Maintenir JUMP puis relâcher** dose un envol haut et long ; la pleine charge
est atteinte en **0,28 seconde**. Relâcher dans la large fenêtre de départ
affichée : un départ trop tôt ou trop tard peut réellement manquer le receveur.
La charge ne remplace pas ce timing. Composer avec six figures :
**FLIP** (groupé), **LAYOUT** (tendu), **TWIST** (vrille), **PIKE** (carpé),
**STAR** (écart) et **CORK** (salto avec vrille sur deux axes).

**FLOW / Auto-open est activé par défaut** : le jeu prépare le déploiement et
la réception pendant que le joueur choisit ses figures. OPEN permet aussi de
se déployer volontairement. Le réglage Auto-open peut être désactivé pour
reprendre le contrôle manuel, avec sa vraie possibilité de manquer la prise.
Changer Auto-open pendant un vol applique la préférence au saut suivant.
Une jauge sur la figure et le compteur de tours montrent ce qui est réellement
réalisé. Les points ne sont acquis qu'à la réception ; varier et enchaîner les
figures rapporte davantage. NEXT et REPLAY relancent immédiatement une partie.

Au clavier : **Espace** pour charger/relâcher ou ouvrir, **1 / F** pour FLIP,
**2 / L** pour LAYOUT, **3 / T** pour TWIST, **4 / P** pour PIKE, **5 / S** pour
STAR et **6 / C** pour CORK. Les six figures ont leurs boutons tactiles en deux
rangées, à côté de JUMP / OPEN. Pour les anneaux serrés de REGATTA, passer
compact avec FLIP ; les anneaux d'introduction de MARINA sont plus généreux.

Après une chute, **RETRY** permet de repartir rapidement ; laisser la scène se
dérouler montre la nage et les requins. Le premier secours est gratuit, les
suivants coûtent une vie. **Pause → DIVE** permet aussi de regarder cette
séquence. Le singe donne une véritable impulsion de contact plus haute.

La trajectoire suit le centre de masse du personnage. Le balancement couple le
corps et la barre ; les deux paumes doivent atteindre le receveur. Le départ et
les figures utilisent des aides bornées de jeu, avec rotation continue et
vrille sur l'axe longitudinal du corps. Les six familles ont des postures distinctes.
Les genoux et les coudes restent souples, les mains suivent des arcs continus
et la réception est absorbée des épaules aux chevilles. Les surfaces des
manches, des coudes, des genoux et de la taille suivent les vrais os.
La caméra, la charge et les sons de corde, de tissu et de réception renforcent
les étapes de l'envol. Les sons sont locaux, CC0 et disponibles hors ligne :
voir [provenance audio](docs/AUDIO-ASSETS.md).

Le choix affiche deux photos fixes exportées des modèles réels, avec des
images adaptées au petit écran. L’accueil utilise un fond fixe du spectacle choisi,
adapté au format ; seuls des oiseaux
légers bougent. Le moteur et les données 3D ne se téléchargent qu’après PLAY
ou Daily. Le menu ne crée ni contexte WebGL ni deux personnages ni studio de
portrait. Le modèle jouable choisi se prépare après cette intention.
Les têtes anatomiques dérivent
de données MakeHuman CC0, avec peau, cheveux et vêtements natifs adaptés au
rig jouable : voir [les têtes et peaux](docs/HUMAN-ASSETS.md) et
[les vêtements](docs/HUMAN-WARDROBE.md). Après PLAY, le téléchargement hors ligne
conserve les dix textures locales
des deux personnages ; seules les cinq cartes du personnage choisi sont
attachées à son modèle pour sa première partie. Les URL versionnées empêchent
une ancienne installation de fournir de vieux atlas au nouveau modèle.
Chaque spectacle construit sa propre géométrie : loggias, patios et jetée pour
Marina ; calcaire, corniches végétales et cascade pour Airshow ; basalte,
voiliers et caldeira pour Regatta. Un seul environnement est résident après
activation. Le ciel et l’eau partagent une image RGBM locale haute définition, décodée en
lumière linéaire ; les reflets sont précalculés depuis le même HDR source ;
les deux derniers mondes utilisent leurs propres matières photographiques de
roche CC0. L’identité du décor est indépendante des quatre secteurs physiques.
Voir [la direction des personnages](docs/CHARACTER-ART-DIRECTION.md),
[la vie des environnements](docs/ENVIRONMENT-LIFE.md) et
[les critères de validation](docs/QA-TROIS-MONDES-2026-11-29.md).

Les personnages possèdent des mains anatomiques continues, des corrections de
prise, des articulations secondaires de clavicule et d’avant-bras, et des
expressions liées à l’effort et à la réception. Les sources Blender éditables
et les générateurs sont sous `art/characters/` et `tools/`. Une empreinte des
vrais modèles, du rig et des cartes relie chaque portrait à son acteur jouable.
Le cache distingue sept packs d’octets ; le marqueur global hors ligne exige
les deux personnages et les trois mondes complets, sans construire trois
scènes GPU. Les sources haute définition ne sont pas distribuées au navigateur.

L’accueil final a été contrôlé sans moteur : zéro contexte WebGL et aucune
requête 3D avant PLAY. Son JavaScript initial mesure 51 665 octets
(environ 19,4 Ko avec `gzipSync` local par défaut). Les quatre variantes de photos
totalisent 71 066 octets ; le navigateur choisit la taille utile.
Ces chiffres ne sont ni des temps de chargement garantis, ni des FPS mesurés sur
un téléphone. La publication canonique exige trois jobs QA, les mêmes octets
construits, le déploiement et leurs empreintes publiques ; le badge CI indique
son état. Les captures de réception utilisent une lecture GPU différée, avec
lecture CPU de secours et un nombre de photos borné par partie.

Le logo à deux lignes et les polices locales Bowlby One SC / Barlow Condensed
remplacent la précédente typographie générique.

Les nouveaux records et défis du jour utilisent `ts3d_show_progress_v3` et
`ts3d_show_daily_v3`. Les spectacles précédents de 10/14/18 traversées restent
dans leurs clés v2, ceux de 6/8/10 dans leurs clés v1. Les deux archives sont
accessibles sous **Scores → Previous shows**, avec leurs anciennes longueurs.
Les autres records historiques `ts3d_*` sont conservés.

L’interface laisse la place au décor. Les réglages, records et instructions
restent accessibles depuis l’icône dédiée, sans panneaux permanents.

**Adresse canonique : <https://wonderself.github.io/trapeze/>**

Le build publie directement le jeu à cette adresse. Les anciens liens `2d/`,
`3d/`, Classic, Deluxe et City ramènent tous au même jeu ; les anciennes versions
restent récupérables dans l’historique Git, sans être incluses dans le site publié.

## Historique de la base

La branche `claude/showtime-3d9`, commit **`bff2759` du 28 juillet 2026**, contenait
une scène de cirque et des optimisations absentes du site à cinq jeux : façade
lumineuse, affiches et masquage du décor éloigné. Ce travail n’avait jamais été
intégré à `main`. Cette base a servi à la première reprise. La nouvelle direction côtière remplace
son décor de cirque ; les correctifs de sauvegarde, de commandes et de publication
sont conservés.

Le choix de cette base est un jugement de qualité appuyé sur la comparaison de
l’historique ; il ne prouve pas qu’il s’agit exactement de la version dont le
joueur se souvient. L’ancienne publication GitHub Pages lançait directement la
3D, avant l’ajout du sélecteur à cinq versions.

## Installer sur un téléphone

Ouvrir le lien canonique dans le navigateur :

- **iPhone / iPad** : Safari → Partager → Sur l’écran d’accueil → Ajouter.
- **Android** : Chrome → ⋮ → Installer l’application ou Ajouter à l’écran d’accueil.

Le service worker installe d’abord seulement l’accueil : photos, fond fixe,
polices et commandes. Il ne télécharge pas le moteur en arrière-plan avant
PLAY. L’accueil installé peut être rouvert hors ligne. Après un premier PLAY
en ligne, un téléchargement complémentaire prépare le jeu complet ; une fois
celui-ci terminé, le même build et les deux personnages restent jouables hors
connexion. Ouvrir seulement l’accueil ne rend pas encore le moteur disponible
hors ligne. Les
anciennes installations 2D/3D sont dirigées vers le jeu unique lors de leur
prochaine mise à jour en ligne. Les scores historiques sont conservés séparément du progrès des nouveaux spectacles. L’émulation tactile automatisée ne remplace pas un essai sur iPhone ou
Android physique.

## Développement

```sh
npm ci --prefix game3d
npm ci --prefix tools
npm --prefix game3d run dev
```

`game3d/src/` contient le jeu Three.js ; `game3d/index.html` son interface.
`npm run build` génère `game3d/dist/`, synchronise le snapshot historique `3d/`,
puis prépare le site isolé `_site/`. Le workflow GitHub Pages publie uniquement
`_site/`, après les contrôles. `docs/` ne sert jamais de build.

```sh
npm run test:logic        # sauvegardes, transitions, physique, routines et spectacles
npm run build            # jeu + artefact public unique
npm run test:rig          # contacts, portée et axes 3D du corps
npm run test:choreography # silhouettes et continuité des six figures
npm run test:events       # contact du singe, eau et sensations de vol
npm run test:publication # contrat de vérification des octets publiés
npm run test:site         # menu, résultats et tailles téléphone/desktop
npm run test:sw           # mises à jour PWA, migrations et hors ligne
npm run test:input        # vraies entrées clavier/tactile
npm run test:audio        # vrais sons décodés, mute/pause et secours synthétique
npm run test:risk         # OPEN, ratés, charge et score provisoire
npm run test:experience   # spectacles, objectifs et progrès
npm run test:encounters   # anneaux et rencontres réelles
npm run test:controls     # parcours complets en WebGL
npm run verify:deploy     # tous les contrôles ci-dessus
```

Les revues de mouvement utilisent le vrai moteur à temps de simulation contrôlé :

```sh
node tools/motion_capture.mjs _site game3d/test/out/tuck tuck --fullfx --phone
node tools/motion_capture.mjs _site game3d/test/out/layout layout --fullfx --phone
node tools/motion_capture.mjs _site game3d/test/out/twist twist --fullfx --claire --phone
node tools/motion_capture.mjs _site game3d/test/out/chain chain --fullfx --phone
node tools/motion_capture.mjs _site game3d/test/out/no-open no-open --fullfx --phone
```

Ces vidéos servent à lire les poses et les contacts, pas à mesurer les FPS d'un téléphone.
La direction actuelle, les recherches et les critères de validation sont
décrits dans le [méga-prompt réalisme et mobile](docs/MEGAPROMPT-REALISME-MOBILE-2026-11-29.md).
Ce document de travail ne vaut pas preuve de livraison. La
[passe des parcours longs et du rendu](docs/CINEMA-LONG-2026-11-29.md) décrit
la base précédente à portraits calculés au lancement.
Les preuves datées de cette base ne valident pas automatiquement les nouvelles
photos ni le chargement différé ; leur recette doit suivre l'artefact courant.
La [passe de figures et personnages](docs/FREESTYLE-2026-11-29.md) décrit
la base antérieure, avec charge plus lente et spectacles de 6/8/10 traversées.
La [refonte précédente](docs/GAMEPLAY-2026-11-29.md) décrit la base à trois figures. Les rapports datés du
28 novembre décrivent les versions précédentes, remplacées par cette boucle.

Le miroir Coolify historique est un hébergement distinct ; un push sur GitHub
Pages ne prouve pas qu’il a été redéployé. Seule l’adresse canonique fait foi pour
la livraison de cette reprise.
