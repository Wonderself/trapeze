# Trapeze Stars — consignes du dépôt

## Direction actuelle

La passe **Pixel14** part de `8696235`. L'utilisateur rejette désormais les
personnages détaillés et demande de les refaire de zéro en petits personnages
pixelisés, plus sympathiques et beaucoup plus légers, tout en gardant surtout
les mouvements, les figures et les sensations. Cette demande remplace les
anciennes exigences de conservation des visages, maillages et cheveux visuels.
Le garçon et la fille restent blonds, reconnaissables, en bleu/blanc vif, avec
des cheveux plus longs pour Claire. Le rendu actif utilise une nouvelle source
voxel éditable, simple et honnêtement qualifiée, sans charger ou construire les
anciens personnages détaillés. Le squelette logique, les ancrages des paumes,
les articulations, la physique, le COM et les inerties restent partagés et sont
comparés numériquement sur les mouvements continus. Les anciennes géométries,
sources Blender et preuves deviennent des références explicites, sans être
présentées comme les nouvelles apparences. Les portraits viennent des nouveaux
héros réellement jouables. Corriger les annulations tactiles et les à-coups,
mesurer les coûts réels et vérifier des sauts avec des commandes natives. Garder
le préchargement réel dès l'accueil, le menu statique avec oiseaux, les trois
mondes colorés et toutes les figures. Ne pas élargir artificiellement les prises
ni transformer un saut mal déclenché en réussite pour masquer un bug.

La passe **Swift13** part de `6f9f9af`. L'utilisateur signale un lancement
bloqué et demande explicitement de préparer le jeu dès l'arrivée. Cette demande
remplace les anciennes règles interdisant l'import moteur ou le contexte GPU
avant PLAY : afficher d'abord l'accueil statique interactif, puis préparer en
arrière-plan le moteur, le personnage et le monde sélectionnés, sans lancer
la partie, le score ou la simulation. PLAY réutilise cette préparation réelle.
Les erreurs doivent permettre une reprise visible et les attentes sont bornées.
Le menu reste une image avec oiseaux ; la boucle de jeu reste arrêtée au menu.
Conserver les deux enfants blonds et les tenues bleu/blanc, refaire les cheveux
en grandes masses cartoon originales plus légères, avec nouveaux masters et
exports vérifiés. Les décors conservent leurs géométries, ciels, eau et lumière,
avec un profil de surfaces cartoon explicite évitant les textures de relief
coûteuses. Renouveler les portraits du même héros, les identités et les preuves.
Préserver les contraintes de source, visage, poids, paumes, COM et physique.

La passe **Azure12** part de `2d731c7` et reste limitée à la reconnaissance des
deux héros : mêmes modèles et coiffures entre l'accueil et le jeu, tenues de
sport bleu et blanc vifs, avec une signature distincte par enfant. Les nouveaux
portraits sont de vrais bustes du même héros, du même renderer et de la même
lumière que le jeu ; leur cadrage laisse voir le visage, les cheveux et la tenue
sans recadrage CSS qui les coupe. Garder le menu statique et compact. Renouveler
identités et pixels après le changement des pigments ; préserver les preuves
Festival11. La physique, les animations, le gameplay, les mondes et le logo
restent ceux déjà approuvés.

La passe active **Festival11** part de `0aeb148`. L’utilisateur apprécie les
couleurs et la base cartoon10, mais demande des bras et jambes nettement plus
souples, des personnages plus originaux, un logo de marque plus fort et un jeu
plus vivant : combinaisons de figures choisies, animaux utiles, feux d’artifice
et détails de décor. Garder les deux enfants blonds et les cheveux longs de
Claire. Améliorer le dessin et les expressions sans défaire les sources de
tête originales approuvées. Les enchaînements restent facultatifs, utilisent
les vraies figures qualifiées et ne valent des points qu’après une vraie prise.
Les animaux ajoutés donnent des repères visibles honnêtes ; le contact et
l’impulsion du capucin existant restent vérifiés. Les célébrations sont
bornées, respectent la pause, HOME et les réglages d’effets. Le menu reste
statique, avec portraits du même modèle et logo vectoriel léger. Toute nouvelle
apparence ou animation renouvelle les identités et les portraits ; les preuves
cartoon10 restent historiques. Vérifier de vrais mouvements continus et les
parties complètes avant publication, sans affaiblir paumes, COM, inertie,
coutures, sources, anneaux ni qualification des figures.

La passe active **Cartoon10** part de `a8612c8`. Les personnages Cartoon09 ont
été rejetés par l’utilisateur : leur apparence de poupée adulte ne répond pas
à la demande. Repenser les proportions, le regard et son espacement, le bas du
visage, le sourire et les grandes mèches dans une direction cartoon affirmée.
Le plafond1.25 des globes était une ancienne limite artistique ; le contrat
partagé permet désormais2.00, avec une cible source autour de1.80 et de vrais
tests des paupières. La physique, les mains, les coutures, les sources exactes
et les portraits du même modèle restent vérifiés. Le profil technique de
matière Toon09 peut être conservé : le style10 ne prétend pas changer sa BRDF.
Les anciennes fibres photoréalistes ne sont plus une préférence artistique.
La publication exige de nouvelles vues natives réellement plus cartoon.

La direction retenue est désormais une **tête originale construite pour le
cartoon**, avec sa propre topologie, ses paupières et sa coiffure en volumes.
Le mode actif est déclaré `authored-cartoon-head-v1`. Les objets Blender
`bright.cartoon-head` et `bright.cartoon-hair` doivent être exportés de nouveau
et comparés aux attributs réellement consommés. L’ancienne HEAD reste une
référence de liaison du corps ; elle ne peut pas servir de faux témoin de la
tête active. Les tests de la topologie native restent des tests de référence
séparés. Toutes les contraintes de physique, mains, corps, coutures cervicales,
sources éditables et paupières réellement fermées restent strictes.

La passe active **Cartoon09** part de `ac9b6a9`. La demande récente veut
explicitement **des personnages beaucoup plus cartoon, moins réalistes et
plus beaux**. Elle remplace la priorité de naturalisme de la passe précédente.
Changer réellement la silhouette du visage, les joues, le regard, la bouche,
le cou et les masses de cheveux ; ne pas se limiter à une nouvelle teinte.
Conserver les deux enfants blonds, les cheveux longs de Claire, la lisibilité
sur téléphone, le soleil et le mix audio réduit de Sun07. Les portraits statiques
d’accueil doivent toujours montrer les mêmes modèles retenus, sans moteur au menu.
Le vieux corridor facial Source03 et eyeScale1.08 ne sont pas des objectifs
artistiques. Les contraintes à garder portent sur les sources éditables et
leur consommation réelle, les vrais yeux/paupières fermés, la continuité
cervicale, les UV/morphs et toute la physique/COM/paumes/inertie. Un changement
de matière doit déclarer son vrai type et ses canaux réellement utilisés :
une peau Toon ne peut pas prétendre consommer IBL ou rugosité R8 Standard.
La décision artistique repose sur de vraies vues comparables et des figures ;
les tests verts seuls ne prouvent pas la beauté. Garder les essais rejetés.

La passe active **Sun07** part de `35fa2fb` : bruit répété de balancement
nettement plus bas ; vrai ciel, eau et lumière plus ensoleillés ; accueil moderne
et coloré ; visages/coiffures plus agréables. Les nouvelles cartes d’accueil
doivent montrer **les mêmes modèles jouables** : quatre images statiques320/640
produites hors ligne avec le héros et le renderer réels du jeu, puis chargées
par les `<img>` existantes, sans moteur ni WebGL au menu. Cette demande récente
remplace la conservation des portraits dessinés ; archiver leur provenance et
leurs sources exactes sans les réétiqueter en captures3D. Le manifeste des cartes
distingue identité du modèle, recette/rendu et build de capture ; il ne prétend
pas qu’un build intégrant les nouvelles images puisse avoir le même hash que
celui qui les a produites. Garder les prises, les six figures, le timing et le
score de WholeGame06. Les changements de lumière doivent être couplés entre
dôme, eau et HDR avant PMREM, sans passe ou ressource lourde supplémentaire.

La passe active **WholeGame06** améliore ensemble design, personnages,
mouvements et gameplay à partir de la release `26dcd10`. Garder le soleil,
les couleurs, les deux enfants blonds, les portraits dessinés et le menu léger.
Une demande de prochaine figure peut attendre le vrai premier tour qualifié
de la figure courante ; elle doit être visible immédiatement et partir avec
la vraie pose au moment du raccord. OPEN, chute et nouveau vol annulent cette
intention. Ne jamais attribuer une figure à son appui. Le marqueur blanc garde
le timing réel du lâcher ; le marqueur creux annonce la fin des **0,28 s de
pleine charge**, sans attendre une autre fenêtre après le lâcher.
Les nouvelles formes et matières exigent des vues comparables et des séquences
réelles, les tests seuls ne valident pas leur qualité. Les préflights visuels
rejetés restent historiques. Voir [la passe complète](docs/WHOLE-GAME-06-2026-11-30.md).

La direction Sunny05 conservée veut **beaucoup plus de soleil et de couleur**, avec
**des personnages enfants mieux modelés et plus naturels**. Elle remplace la
préférence précédente pour un cartoon très plat. Garder les deux enfants blonds,
les cheveux longs de Claire, les portraits dessinés et le chargement léger.
Travailler de vrais ciels clairs, la lumière et les reflets couplés, les couleurs
du décor, les volumes du visage et la coiffure. Le rendu Standard simple sans
cartes de pores/relief/tissu lourdes est évalué face à l'ancien Toon ; ne retenir
la nouvelle combinaison qu'après de vraies vues comparables et des séquences
natives. Les compteurs et gardes suivent le profil réel, sans faire passer
Standard pour Toon. Garder deux petites cartes512 par acteur et le chunk choisi
en priorité ; les anciennes preuves Toon/PBR restent historiques.

La refonte courante suit le
[méga-prompt personnages et mondes lumineux](docs/MEGAPROMPT-VAGUES-PERSONNAGES-DESIGN-LUMINEUX-2026-11-30.md).
Marina est une baie Riviera Art déco ensoleillée, Airshow une gorge karstique jade/calcaire sous un ciel clair,
Regatta un archipel basaltique maritime lumineux de jour. `environmentId` provient du
spectacle, avec `boardwalk` comme alias historique d’Airshow ; il ne remplace
jamais `bar.w` ou `G.world`, qui restent les quatre secteurs physiques du rail.
Le contrôleur construit uniquement le pack choisi et libère le précédent.
Préserver les nouveaux mains/rig/expression et leurs sources éditables ; les empreintes
des modèles doivent être renouvelées après une modification du graphe de
`tools/character_identity.mjs`. Les illustrations d’accueil ont une provenance
artistique distincte et ne prétendent pas être des photos des modèles.

La priorité utilisateur actuelle est **un accueil fixe : deux portraits dessinés originaux des
personnages, une image du spectacle choisi adaptée au format et seulement des oiseaux
légers en mouvement**. Cette demande remplace le décor WebGL animé au menu.
La demande explicite suivante autorise le préchargement pendant le choix du
joueur : après les images peintes et les commandes prêtes, télécharger en idle
les octets communs et les cartes actives du joueur choisi déclarées par le profil actif aux URL de la release
exacte. Respecter SaveData, réseau contraint, page masquée, déduplication et
concurrence bornée ; annuler les atlas devenus inutiles lors d'un choix rapide.
Ce travail optionnel n'exécute aucun module moteur, ne construit aucun acteur
et ne crée aucun contexte WebGL avant PLAY ou Daily. Le menu reste immédiat.
Aucun contexte WebGL ni boucle du moteur au premier accueil. Au retour HOME, arrêter la boucle 3D
et retrouver cet accueil ; ne pas reconstruire le monde ou les portraits.
Suivre les sources et critères du
[méga-prompt de réalisme mobile](docs/MEGAPROMPT-REALISME-MOBILE-2026-11-29.md),
sans confondre ses propositions artistiques avec des chantiers déjà terminés.

Les deux cartes sont des `<img>` du HTML initial, avec dimensions réservées,
`srcset` 320/640, `loading="eager"` et `decoding="async"`. Chaque image devient
visible indépendamment. Garder noms, sélection, spectacles, réglages et clavier
utilisables sans importer le moteur. Les portraits sont des illustrations originales cohérentes avec les deux
enfants blonds jouables ; conserver prompts, images sources et empreintes
artistiques sans les présenter comme des captures 3D. L’empreinte réelle du
modèle reste vérifiée séparément. Le fond fixe
portrait/paysage et sa provenance sont sous `public/assets/welcome/`.
Les oiseaux légers respectent reduced motion. Aucun second renderer, héros,
PMREM ou studio WebGL ne doit être créé pour produire ces cartes ou ce fond.

PLAY évalue le moteur, éventuellement déjà téléchargé, puis prépare les cartes actives du personnage
choisi, avec déduplication et annulation des intentions dépassées. Le score,
les vies et la physique commencent après la préparation du bon acteur.
`__game` peut être absent au menu froid ; après PLAY, `__game.whenReady()`
expose l'intention et `__game.boot()` distingue module, textures, building,
compiling, ready et error. Les tests doivent attendre l'accueil interactif et
les vraies images décodées, puis l'acteur réel après la commande native.

Le manifeste hors ligne distingue `welcome` et `assets` complets (version 2).
Exclure les métadonnées cachées comme `.nojekyll` des URL à télécharger :
GitHub Pages ne les sert pas. Le contrat public v3 vérifie aussi les empreintes
de toutes les URL hors ligne exactes, queries des atlas et icônes comprises.
L'installation du service worker ne met en cache que l'accueil. Le préfetch
idle ultérieur remplit seulement des octets utiles, sans annoncer la readiness
du jeu ou des sept packs. Après PLAY,
`prepareOfflineGame()` lance sans bloquer le démarrage le téléchargement complet,
dédupliqué, de la release ; un marker et un accusé confirment sa fin avec
`documentElement.dataset.offlineGame === 'ready'`. L'accueil déjà installé
reste rouvrable hors connexion avant cela ; une première partie hors connexion
n'est garantie qu'après ce téléchargement volontaire terminé. Les cartes actives
des deux acteurs sont alors conservées, avec la query de build runtime ; ne
jamais servir de vieux atlas au nouveau modèle. Garder les anciens caches du
jeu jusqu'à la disponibilité complète de la nouvelle release et ne jamais
mélanger un ancien HTML avec le moteur d'une autre release.

La demande actuelle double les spectacles à **20/28/36 traversées** et éloigne
encore les barres de 18 à 20 % nominalement. Elle veut aussi un vrai timing de
lâcher : avant ou après une large fenêtre lisible, le départ peut manquer.
Ne pas attendre automatiquement le bon créneau pour sauver tout appui. La
charge reste rapide à 0,28 s. Le mode **FLOW / Auto-open**, activé par défaut,
aide la fin du vol ; il ne doit pas supprimer le risque choisi au départ.
OPEN reste volontaire et le réglage manuel reste disponible. Ces priorités
complètent l’accueil fixe et le chargement différé ci-dessus.

Six commandes composables : **FLIP** (groupé), **LAYOUT** (tendu), **TWIST**
(vrille axiale), **PIKE** (carpé), **STAR** (écart en rotation axiale) et **CORK**
(salto avec vrille sur les deux axes). Seules les vraies figures réalisées
rapportent des points ; une pression rapide sans mouvement qualifié ne suffit
pas. Le corps reste balistique et les deux paumes doivent réellement atteindre
la barre. Les vols plus longs donnent de la place aux enchaînements.

La priorité visuelle est la continuité du corps : genoux et coudes souples,
transmission épaules → bassin → genoux → chevilles, vraie préparation puis
absorption à la prise, six silhouettes reconnaissables et transitions sans
reset de pose. Ne pas faire tourner une posture figée comme un mannequin.
Les surfaces des articulations et des vêtements suivent leurs vrais os ; les
visages et cheveux restent ceux des modèles 3D jouables. Vérifier les gros plans
et surtout des vidéos continues, pas seulement les chiffres d'un test.
L'ouverture doit freiner naturellement, sans accélération brutale pour forcer
un tour supplémentaire. Les éléments de support qui cachent le personnage
peuvent s'effacer en rendu, sans déplacer la physique ou la barre de réception.

Un seul jeu propose MARINA **0→20** (20 traversées), AIRSHOW **24→52** (28)
et REGATTA **56→92** (36), trois variantes chacun sur un rail de **96 barres**,
quatre districts de 24. Chaque district contient deux phrases différentes de
rencontres ; ne pas doubler un bloc plat identique. Les positions X restent
déterministes et partagées par le décor, les modèles et les tests. Le rail
mesure 566,878 unités ; les gaps vont de 4,932 à 7,689, avec une moyenne de
5,967 contre 5,006 auparavant (+19,2 %). Les impulsions et la portée gardent
leurs bornes physiques ; les fenêtres doivent être testées sur les deux corps.
La pleine charge prend **0,28 s** ; la jauge, le mouvement préparatoire et
l'impulsion doivent partager cette durée. Un maintien prolongé ne doit pas
retarder artificiellement le départ.

Finir assure une étoile. Les annexes sont : MARINA 2 styles + 2 anneaux ;
AIRSHOW 3 styles + 2 vols réellement reçus avec au moins 2 styles chacun ;
REGATTA 4 styles + 3 anneaux. Les objectifs restent trois lignes, sans nouveaux
modes ni panneaux permanents. Les figures et objets restent
provisoires en vol ; seule une réception réelle les valide. La diversité et les
enchaînements ont une valeur, répéter mécaniquement la même figure est moins
rentable. NEXT et REPLAY sont immédiats, sans saisie de nom obligatoire.
Conserver les anciens records à part ; le nouveau progrès utilise
`ts3d_show_progress_v3` et `ts3d_show_daily_v3` par date/spectacle/variante.
Ne jamais réécrire les clés v2, v1 ou `ts3d_daily`. Afficher les deux archives
sanitisées sous Scores : 10/14/18 pour v2, 6/8/10 pour v1. Leurs médailles
ne valident pas les nouveaux parcours. `progress.archives` contient v2 puis
v1 ; `progress.previous` conserve v1 pour les lecteurs existants. Une chute offre RETRY rapide, avec un premier secours
gratuit par partie puis un coût en vies. La scène eau/nage/requin reste visible
si le joueur la regarde. Retry garde le parcours exact de la partie.

La sensation d'envol repose sur la charge visible, l'allongement réel du vol,
la caméra continue, le rythme sonore et l'impact. La caméra doit donner de la
présence au corps et montrer le receveur avant la prise ; pas de rotation de
caméra avec la vrille. Respecter reduced motion et la coupure du son. Les sons
CC0 locaux et leur provenance sont documentés dans `docs/AUDIO-ASSETS.md`.

Les anneaux sont facultatifs et exigent le passage réel du corps. Le singe
agit par contact avant une impulsion plus haute. Les prises mobiles, anneaux et
objectifs doivent être réellement faisables avec les deux personnages. Tester
par les vraies commandes, y compris maintien, répétition, pause, ratés choisis,
OPEN précoce/tardif, score provisoire perdu et Retry. Revoir des séquences du
moteur et les silhouettes ; des métriques vertes ne prouvent pas le plaisir.

La dernière demande utilisateur remplace la direction adulte : **Marc et Claire sont
deux enfants blonds**, avec une stylisation soignée et naturelle, des visages chaleureux
et des proportions enfantines cohérentes. Viser environ 10–12 ans, avec des
vêtements de sport couvrants et simples. Retravailler les vrais volumes de tête,
les traits et les silhouettes ; une simple recoloration des adultes ne suffit pas.
Conserver la maniabilité, les contraintes physiques et la correspondance exacte
entre les illustrations de sélection et les identités enfantines jouables, sans
revendiquer une identité de pixels avec le rendu 3D. Le menu ne reconstruit
jamais les modèles dans le navigateur.
Une revue de gros plans, de silhouettes entières et de séquences sur téléphone
est obligatoire : des métriques vertes ne prouvent ni beauté ni plaisir.
Conserver l'identité à deux lignes, les polices locales et très peu de texte.

Le saut suit un centre de masse physique explicite. Barre et corps forment une
suspension couplée. L'aide au départ est une impulsion bornée, avec sa réaction
sur la barre, pas une attraction vers le receveur. L'envol reste balistique et
la prise change les vitesses sans repositionner le COM. Mesurer les deux vraies
paumes avant admission. Les figures commandent une manœuvre angulaire
assistée et continue ; documenter cette aide de jeu sans la présenter comme une
conservation parfaite du moment angulaire. Aucun salto imposé au vol normal.
La portée doit rester respectée pendant tout l'attachement, y compris un cycle
après une figure. Une prise juste au premier contact ne valide pas la suspension ;
ne pas remplacer la contrainte par un gainage visuel qui expire après un délai.
La barre est orientée sur Z, perpendiculaire au déplacement X ; le personnage
regarde dans le sens du vol. Les mains restent contraintes à la vraie barre
pendant la prise, même lorsque le bassin et les coudes absorbent l’impact.

Les têtes, cheveux et vêtements utilisent des données CC0 documentées dans
`docs/HUMAN-ASSETS.md`, `docs/HUMAN-WARDROBE.md` et leurs manifestes de sources.
Conserver les URL épinglées, les empreintes et les licences. Les modèles sont
des assets MakeHuman adaptés ; ne pas les présenter comme des scans humains.
Les illustrations fixes du menu ne dépendent pas des atlas. Le profil JSON
actif est autoritatif : un acteur choisi attend son chunk géométrique et ses
deux cartes réelles, couleur de visage et cheveux, en 512×512. Peau, cheveux
et vêtements suivent les types exacts déclarés par le profil actif ; les
vêtements restent sans atlas.
Les six anciens atlas PBR/textiles restent hors public. Après le premier PLAY,
le cache complet peut télécharger les quatre cartes et les deux chunks, sans
en déduire leur décodage ou leur résidence GPU. Les atlas gardent la même
query de build que les URL runtime pour échapper aux anciennes cartes. Le thorax, les cols,
les manches et les cheveux doivent rester raccordés dans les mouvements,
y compris bras levés, carpé et vrille.

Marina emploie les neuf cartes PBR côtières ; Airshow et Regatta ont chacun
trois cartes de géologie propres. Chaque environnement partage une texture
RGBM 2048×1024 entre dôme et eau, décodée en radiance linéaire dans les shaders ;
son IBL HDR512 provient de la même source et de la même transformation.
Préserver le canal multiplicateur alpha, l’absence de prémultiplication et le
range explicite ; une WebP RGBM n’est pas une image de couleur sRGB ordinaire.
Les sources et hashes sont sous
`game3d/public/textures/environments/provenance.json` et
`game3d/public/textures/geology/provenance.json`. L’ancienne façade et le
panorama urbain ne font plus partie du graphe runtime ; leur historique reste
dans Git et leur petite provenance documentaire peut être conservée. La référence visuelle
oriente le travail ; ne pas déclarer un niveau AAA ou GTA VI atteint.
Les copies P1/P2 rejetées pour déformations ou visage masqué ne sont pas une
validation de la copie suivante. La revue doit vérifier le bind des vêtements,
leurs poids positifs normalisés, l'intérieur des cols et la natte visible.
Tous les assets doivent être locaux et chargés avant les captures de jeu.
Le précache complet ne commence qu’après PLAY ; l’accueil seul reste léger.
L'envergure doit rester proche de la hauteur debout (actuellement 1,031) ; les
anciens bras de 0,54 + 0,54 produisaient un rapport de 1,269. Les segments
actuels sont 0,43 + 0,38. Recalibrer portée et inertie sur le rig mesuré après
toute modification morphologique, puis vérifier les prises et le parcours réel.
La caméra doit rendre l’action lisible et rester continue à la réception.
Les mouvements du lagon, des oiseaux, des piétons et des véhicules sont réels.
Les preuves comprennent des séquences du moteur, pas seulement des poses ou
des tests numériques. Les captures à temps de simulation fixe ne sont pas
une mesure des performances d’un téléphone physique.

Les photos de réception sont bornées : première prise, une composition améliorée,
finale, au plus trois captures par partie. HOME et un nouveau run annulent le
travail en attente. Le chemin WebGL2 utilise PBO/fence puis lecture/encodage
hors de la frame ; conserver les mesures d'enqueue, d'attente, de readback et
de PNG. Ne jamais déduire de cette architecture que le pilote ne bloque pas.
Le renderer garde `preserveDrawingBuffer:false` ; le test natif `test:render`
doit produire un vrai PNG lisible avec les bons paramètres GL. Le repli Canvas
et les pertes de contexte restent testés. Voir la
[note de cette passe](docs/LIGHT-NATURAL-2026-11-29.md).

Conserver un seul jeu et l’interface minimale. Son aide, ses scores et les
réglages secondaires restent accessibles uniquement sur demande.

## Garde-fous

- Source du jeu : `game3d/src/` et `game3d/index.html`. Interface anglaise.
- Cadeau pour Marc & Claire : échec généreux, récupération après la scène d'eau, commandes lisibles.
- Boucle centrale : charger → lâcher → composer → ouvrir → rattraper. Une action principale et six figures.
- Cible mobile, avec un décor lisible, une caméra adaptée et peu de draw calls.
- Conserver `window.__game`, l’architecture modulaire et les sauvegardes `ts3d_*`.
- Les anciennes variantes restent récupérables dans Git ; elles ne sont plus
  publiées comme des jeux séparés.

## Build, validation et publication

À la reprise, vérifier l’état local et le HEAD distant. Préserver les edits
existants ; ne jamais réécrire l’historique pour simplifier une restauration.

```sh
npm ci --prefix game3d
npm ci --prefix tools
npm run verify:deploy
# test:render vérifie un PNG natif ; il ne remplace pas les tests purs.
# Le test de rig Three.js se lance après installation de game3d.
```

Le build copie le jeu à la **racine de `_site/`**. Les anciennes routes sont des
redirections vers ce jeu unique. Les workers `2d/sw.js` et `3d/sw.js` sont des
passerelles de migration pour les installations existantes, pas d’autres jeux.
Le worker racine utilise le namespace `trapeze-stars-*` et respecte les caches
étrangers à ce projet.

Le workflow `.github/workflows/deploy-pages.yml` vérifie le jeu, le responsive,
les commandes, les migrations PWA et le bundle exact avant de publier Pages.
Séparer la preuve du menu de celle du jeu : images statiques et choix ne
nécessitent aucun acteur. Après Play, attendre `whenReady()` et le bon héros,
puis vérifier les deux cartes actives réelles attachées par acteur et l'animation du monde. Pour les
captures finales du décor, attendre `gameAssets` et le pack exact exposé par
`__game.environment()` : stage prêt, un seul groupe actif, ciel/eau sur le vrai
ciel RGBM et son IBL HDR réellement décodés, et toutes les cartes du monde attachées. Les anciens flags de
façade ne s’appliquent qu’aux publications historiques. Les textures téléchargées mais absentes du matériau ne satisfont
pas la provenance. Les chunks lazy, toutes les tailles de photos et les
décodeurs émis par Vite doivent être présents après le warmup complet. Avant
PLAY, le préfetch idle autorisé conserve seulement des octets : vérifier les
illustrations peintes, le menu interactif, l'absence d'exécution moteur/acteur/GL et
la politique SaveData/réseau/visibilité. Couvrir le cas normal préchargé et le
cas contraint sans préfetch. Ce n'est ni un FPS matériel ni une readiness
offline complète. Tester le premier Play
de Claire hors ligne même si elle n'a jamais été chargée en ligne, puis Airshow
et Regatta jamais visités, après `offlineGame` à `ready` pour les sept packs.
Ce statut concerne les octets du cache ; il ne charge pas trois mondes GPU.
Relever 404, erreurs GLSL et
requêtes externes ; vérifier rechargement hors ligne et mises à jour de cache.
Les captures sont à relire visuellement. Un test vert ne suffit pas à déclarer
un jeu agréable ; distinguer les critères mesurés et le jugement de qualité.

Après validation, commit et push sur `main` selon le périmètre autorisé. Attendre
la réussite du déploiement puis vérifier les octets sur
<https://wonderself.github.io/trapeze/> avant d’annoncer que c’est en ligne.
Le miroir Coolify nécessite sa propre preuve de déploiement. Ne jamais présenter
une copie locale ou un ancien miroir comme la release actuelle.
