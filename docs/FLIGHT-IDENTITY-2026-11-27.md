# Identité et véritable envol — 27 novembre 2026

## Problème et comportement obtenu

La version précédente présentait un arc balistique mais son mouvement affiché
n’était pas crédible : rotation ordinaire à vitesse imposée, tour arrondi à la
réception et membres peu articulés. Le trapèze était parallèle au sens du vol,
ce qui donnait aussi l’impression d’un personnage déplacé de côté.

La nouvelle version conserve la trajectoire physique et les vraies prises,
avec une animation complète : charge du balancement, extension au départ,
montée, suspension à l’apex, bras qui cherchent la barre et absorption au contact.
Le corps fait face au sens du vol X ; la barre est perpendiculaire, sur Z.
Deux bras articulés sont résolus vers les vraies positions de prise. Un saut
ordinaire ne produit aucun salto. Une figure requiert un appui volontaire ;
un appui tardif replie le corps sans précipiter une rotation complète.

Le temps de vol minimum passe de 0,54 à 0,72 seconde pour laisser lire l’élan.
L’assistance reste limitée et agit uniquement sur la vitesse de départ. La barre
ne se déplace pas artificiellement au contact et le maintien du doigt reste actif.

## Présentation

Le logo TRAPEZE / STARS reprend une construction massive, blanche à contour
noir, avec un emblème original au coucher du soleil. Deux polices OFL sont
réellement livrées localement : Bowlby One SC et Barlow Condensed. Sources et
licences sont dans `game3d/public/fonts/` ; aucun fichier de police propriétaire
n’est embarqué. Les couleurs, le contraste et la hiérarchie sont inspirés de la
[référence visuelle officielle](https://www.rockstargames.com/VI), sans son nom,
son logo ni ses personnages dans le jeu.

Le menu reste limité au titre, aux deux personnages, au lancement et aux réglages.
La caméra, l’air et les sons accompagnent l’envol. Le lagon contient deux yachts
en navigation avec sillages, deux bateaux amarrés et douze mouettes. La ville
contient trente-deux piétons articulés et dix véhicules, avec arrêts, groupes,
vitesses variables et vent dans les palmes.

## Preuves et validation

- `test:motion` : phases de l’animation, absence de salto ordinaire, figure
  volontaire et continuité des poses.
- `test:rig`, après installation des dépendances Three.js : 1 620 poses réelles,
  deux personnages, translation et orientation, mains à moins de 1e-6 unité
  de leurs prises et joints finis.
- `test:logic` : 47 traversées aux fréquences 30/60/120 Hz, même durée simulée
  de 180,04 s, plus sauvegardes, contrôleur, passage de jour et réseau.
- Clavier et événements tactiles réels du navigateur : trois prises chacun,
  trois vies et maintien après réception.
- Polices contrôlées chargées dans quatre tailles ; service worker vérifié avec
  les SHA-256 des deux fichiers WOFF2 et du panorama, même hors connexion.
- `tools/motion_capture.mjs` produit une vidéo à 30 images de simulation par
  seconde depuis le vrai jeu : ce n’est ni une animation dessinée séparément ni
  un relevé des FPS réels. Les versions avant/après sont conservées dans le dossier
  de preuves local, avec état du moteur par image.

La séquence finale du bundle `index-B_DrG5iw` a été revue indépendamment image
par image : charge, extension, vol vers l’avant, recherche de prise et amorti
sont lisibles. Le cadrage conserve sa continuité au contact. La capture du vrai
jeu contient 62 images de simulation, sans erreur JavaScript ou WebGL, sans
rotation automatique du corps. Le contrôle final clavier/tactile conserve les
trois vies et réussit les trois premières prises avec chaque méthode.

Les rendus restent ceux d’un jeu WebGL avec modèles procéduraux et panorama.
La direction artistique ne doit pas être présentée comme une équivalence aux
assets ou au moteur AAA de la référence.
