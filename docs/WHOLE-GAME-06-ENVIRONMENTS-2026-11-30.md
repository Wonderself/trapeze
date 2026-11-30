# WholeGame06 — décors

La version Env02 garde les trois ciels clairs Sunny05 et leurs paires HDR/IBL,
leur soleil et leur exposition. Marina alterne maintenant des maisons basses,
des volumes corail plus hauts et étroits, un pavillon mint/ivoire et un petit
belvédère étagé. Airshow conserve sa gorge jade avec des contreforts moins
réguliers. Regatta garde ses îlots séparés et des couronnes de colonnes moins
pointues. Le rail, les barres, le plan d'impact, la caméra et les personnages ne
changent pas dans ce périmètre.

L'eau distingue une bordure claire et un chenal plus profond. La variation de
profondeur est un pigment visuel, pas une mesure de fond ni une collision. À
Marina, quatre emprises de façades réellement construites fournissent une
évocation bornée de leurs reflets. Elles sont initialisées une seule fois,
sans recherche par frame, nouvelle texture ou cible. Il ne s'agit ni de SSR ni
de ray tracing. Le décodage RGBM linéaire, son alpha multiplicateur et les six
fichiers de ciel/IBL restent exacts.

La première retouche trop discrète a été rejetée. Root a ensuite lu en plein
format les trois vraies vues ready/game Env02 de la comparaison native03 et
retenu cette version. Les trois cas capturent ready/air/catch, jeu et visage,
avec caméra, poses, matières des acteurs, temps, physique, soleil et exposition
stricts. Les trois seuls chemins d'index de poissons/oiseaux Marina sont
réindexés de +2 après ajout de deux batches statiques ; leur contenu reste
strict. Les sources, artefacts et échecs précédents ne sont pas réécrits.

Les comptes CPU réellement mesurés ajoutent à Marina **2 maillages, 4 464
triangles, 589 248 octets d'attributs/index et 2 maillages projetant des ombres**.
Airshow et Regatta gardent leurs budgets. Matériaux, textures, instances et
cibles de rendu restent inchangés. Le shader eau garde au maximum trois
lectures de ciel et deux itérations de sillage ; Marina ajoute quatre
rectangles et un sinus partagé hors de leur boucle. Ce ne sont pas des mesures
de draw calls natifs, de VRAM ou de FPS téléphone.

Cette revue de monde utilise les acteurs figés de la base26. Elle ne vaut pas
acceptation des nouveaux acteurs Source02/Source03 ni des matières finales. Les
six fonds d'accueil ont été recapturés depuis le vrai moteur Env02, humains
et supports masqués, dans leurs dimensions précédentes. Le budget autorisé est
**300 000 octets maximum pour les six WebP**, avec qualité83..70 si nécessaire,
sans flou ajouté ni grade. Les fichiers Sunny05 et leur provenance sont archivés
octet pour octet sous `art/environments/whole-game-06/inputs/welcome/sunny05/`.
Root a retenu les cinq premiers vrais PNG, puis le portrait Regatta récupéré.
Les six WebP promus totalisent **290 450 octets**, avec qualité75..79 ; leur
provenance compacte fait **8 248 octets**. Le premier rendu, arrêté uniquement
par un plafond individuel d’encodage, reste conservé. Ces fonds proviennent du
build Source03, humains masqués ; ils ne certifient pas les nouveaux visages. Les
quatre illustrations dessinées de sélection gardent leurs octets et leur
provenance distincte ; l'accueil garde zéro contexte WebGL, avec seulement les
oiseaux animés.
