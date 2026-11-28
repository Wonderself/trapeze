# Trapeze Stars

Un seul jeu de trapèze pour Marc & Claire, sur une côte tropicale au crépuscule :
lagon animé, palmiers, marina, hôtels Art déco et skyline. Le balancement est
automatique : toucher **JUMP** ou appuyer sur **Espace** demande le prochain saut.
Le jeu garde la demande jusqu'à un départ atteignable. Pendant le vol, **SALTO**
ou **F** lance une figure si le temps restant permet sa réception.
Le même bouton passe de **WAIT** à **GRAB** : toucher **GRAB** (ou appuyer de
nouveau sur Espace) quand la main devient verte prépare la réception.
Un appui validé affiche **READY**. Oublier la prise ou agir seulement trop tôt
peut faire tomber ; une pression précoce peut être retentée. La fenêtre reste
large, avec davantage de marge sur les trois premières prises. Après un salto,
il faut aussi demander GRAB. Chaque nouvelle barre attend son propre JUMP.

Le parcours alterne désormais anneaux de précision facultatifs, traversées,
prises mobiles et lancements plus hauts avec un singe accroché au trapèze.
Pélicans, perroquet, poissons bondissants, canard et crabe sur une planche
animent la côte. Une chute se poursuit dans l'eau : nage, arrivée du requin,
morsure cartoon et reprise. Le premier sauvetage de chaque monde reste gratuit.
**Pause → DIVE** permet aussi de tenter volontairement le plongeon.

La trajectoire suit le centre de masse réel du personnage. Le balancement couple
le corps et la barre ; une réception projette leurs vitesses sans déplacer le
corps. Les deux paumes doivent atteindre la vraie barre. Le départ utilise une
impulsion d'aide bornée, avec sa réaction sur la barre ; le salto est une
manœuvre angulaire assistée. Ces aides de jeu ne déplacent pas le corps vers
la cible et ne remplacent pas le contact articulé des mains.

Le choix montre les visages du modèle 3D réel. Les têtes anatomiques dérivent
de données MakeHuman CC0, avec vrais cheveux texturés, peau native détaillée et
tenues d'acrobates contemporaines : voir [sources des modèles](docs/HUMAN-ASSETS.md). Peau, tissu, cheveux,
éclairage et reflets ont des traitements distincts.

Le logo à deux lignes et les polices locales Bowlby One SC / Barlow Condensed
remplacent la précédente typographie générique.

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

Le jeu dispose d’un manifest et d’un service worker. Après un premier chargement
en ligne, le dernier build mis en cache peut être rouvert hors ligne. Les
anciennes installations 2D/3D sont dirigées vers le jeu unique lors de leur
prochaine mise à jour en ligne. Les scores 3D stockés sur la même origine sont
conservés. L’émulation tactile automatisée ne remplace pas un essai sur iPhone ou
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
npm run test:logic        # sauvegardes, transitions, réseau et physique
npm run build            # jeu + artefact public unique
npm run test:rig          # contacts réels des mains et continuité des articulations
npm run test:catch        # intention GRAB, fenêtre généreuse et vrais refus de timing
npm run test:events       # contact du singe, eau, morsure et reprise sans fuite d'objets
npm run test:publication # contrat de vérification des octets publiés
npm run test:site         # menu mobile/desktop, commandes et anciens liens
npm run test:sw           # mise à jour, migration des anciennes PWA, hors ligne
npm run test:input        # vraies entrées clavier/tactile, trois prises chacune
npm run test:risk         # GRAB volontaire, vrais ratés, correction et grilles de timing
npm run test:experience   # prises volontaires, vrais ratés, grille de timings et salto
npm run test:encounters   # parcours varié, bonus et vrais plongeons depuis l'interface
npm run test:controls     # parcours complet des quatre mondes en WebGL
npm run verify:deploy     # tous les contrôles ci-dessus
```

Les revues de mouvement utilisent le vrai moteur à temps de simulation contrôlé :

```sh
node tools/motion_capture.mjs _site game3d/test/out/ordinary ordinary --fullfx
node tools/motion_capture.mjs _site game3d/test/out/salto salto --fullfx --claire --phone
node tools/motion_capture.mjs _site game3d/test/out/encounter encounter --fullfx --phone
node tools/motion_capture.mjs _site game3d/test/out/dive dive --fullfx --phone
node tools/motion_capture.mjs _site game3d/test/out/miss miss --fullfx --phone
```

Ces vidéos servent à lire les poses et les contacts, pas à mesurer les FPS d'un téléphone.
La conception et les preuves de cette nouvelle passe sont décrites dans
[le rapport des rencontres](docs/ENCOUNTERS-2026-11-28.md).
La prise volontaire et sa validation sont décrites dans
[le rapport des interactions](docs/INTERACTION-2026-11-28.md).

Le miroir Coolify historique est un hébergement distinct ; un push sur GitHub
Pages ne prouve pas qu’il a été redéployé. Seule l’adresse canonique fait foi pour
la livraison de cette reprise.
