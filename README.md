# Trapeze Stars

Un seul jeu de trapèze pour Marc & Claire, sur une côte tropicale au crépuscule :
lagon animé, palmiers, marina, hôtels Art déco et skyline. Maintenir pour prendre
de l’élan, relâcher pour s’envoler, toucher en vol pour une figure.

Le personnage dispose d’articulations et d’une prise à deux bras : préparation,
extension, vol et absorption remplacent la rotation automatique du saut normal.
Le vent sonore et la caméra accompagnent l’élan.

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
npm run test:publication # contrat de vérification des octets publiés
npm run test:site         # menu mobile/desktop, commandes et anciens liens
npm run test:sw           # mise à jour, migration des anciennes PWA, hors ligne
npm run test:input        # vraies entrées clavier/tactile, trois prises chacune
npm run test:controls     # parcours complet des quatre mondes en WebGL
npm run verify:deploy     # tous les contrôles ci-dessus
```

Le miroir Coolify historique est un hébergement distinct ; un push sur GitHub
Pages ne prouve pas qu’il a été redéployé. Seule l’adresse canonique fait foi pour
la livraison de cette reprise.
