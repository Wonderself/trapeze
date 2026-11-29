# Méga-prompt — réalisme cinématographique et légèreté mobile

Préparé le 29 novembre 2026 à partir de la demande utilisateur, du code réellement
livré et de recherches documentaires. Point de départ vérifié :
`2a5fd88615492f4a378135d181538f631e44c2c3`, dépôt propre.

Ce document est un prompt d'exécution et un dossier de décision. Il remplace les
anciennes instructions de sélection calculée en WebGL et les anciens prompts
V3 à cinq sessions. Il ne certifie pas que les travaux ci-dessous sont déjà livrés.

## Ce que l'audit a effectivement établi

- Le jeu actuel possède déjà une physique à 120 Hz, des contacts de paumes
  mesurés, six familles de figures, FLOW et Manual, des parcours 10/14/18,
  une charge de 0,28 s, des archives de records et une publication unique.
- La dernière recette a réussi : trois jobs CI, mêmes 59 fichiers du contrat,
  puis 76 vérifications publiques indépendantes. Elle ne prouve ni la beauté,
  ni le plaisir, ni les performances d'un téléphone physique.
- Les portraits ne sont pas animés en continu. À chaque ouverture, leur module
  attend dix textures, construit deux personnages, un second contexte WebGL,
  un environnement PMREM et des ombres VSM 2048, rend les portraits puis détruit
  ce contexte. Des images déjà préparées évitent ce calcul initial.
- `main.js` importe encore les modèles et construit Marc immédiatement. Le
  simple remplacement des deux canvases ne retire donc pas tout le coût initial.
- Le bundle livré fait 2 854 129 octets, environ 907 ko gzip local. Les JSON
  tête/cheveux/vêtements représentent 1 677 120 octets bruts, environ 526 ko gzip.
  Les dix WebP font 1 664 556 octets de transfert, mais environ 53,3 Mio en
  RGBA8 avec mipmaps. Les 26 textures de fichier recensées approchent 109 Mio
  selon cette même estimation, avant buffers de rendu, HDR et textures générées.
- Marc représente 40 814 triangles, 33 maillages et 18 matériaux ; Claire
  43 381 triangles, 32 maillages et 17 matériaux. Ce ne sont pas des mesures
  de draw calls toutes passes confondues. La densité est mal distribuée : les
  sourcils consomment plusieurs milliers de triangles.
- Sur cet exécutant Node, sans GPU, construire un héros prend environ une
  seconde. Ce n'est pas un benchmark de téléphone, mais c'est un avertissement
  contre une fabrication monolithique sur le thread qui anime le menu.
- Une Box3 de caméra déclenche ensuite les bornes des vêtements skinnés à
  chaque pose. Un témoin CPU constate des milliers de transformations de
  sommets supplémentaires ; le gain possible doit être profilé.
- La chaîne de rendu place FXAA avant OutputPass. La documentation officielle
  demande une entrée sRGB pour FXAA : vérifier la correction sur Three r160.
- La ville et les façades sont fusionnées en très grandes meshes ; elles
  manquent de découpage spatial pour le culling et les LOD.
- TUCK, PIKE et LAYOUT associent actuellement forme et sens de rotation :
  TUCK→LAYOUT peut inverser le salto en vol. Une continuité de position ne rend
  pas cette inversion sportive ou naturelle.

Les images examinées montrent aussi un écart entre un ciel riche et une côte
encore géométrique : sol vide, répétitions, côtés nus, véhicules simples,
palmes en panneaux. Les gros plans de peau ne suffisent pas à résoudre cela.

## Prompt à exécuter

Tu reprends le dépôt **Wonderself/trapeze**. Ta mission est de produire une
amélioration visible, jouable et mesurée du même jeu, en donnant la priorité à
la demande suivante : **portraits fixes immédiatement visibles, décor toujours
animé, réalisme et mise en scène beaucoup plus soignés, poids et coût adaptés
au téléphone**. Le langage visuel de GTA VI sert de référence artistique ;
il ne constitue ni une promesse de parité technique, ni une autorisation de
copier ses assets, logos, personnages, interfaces ou code.

Travaille comme une équipe de direction artistique, personnage, animation,
graphisme temps réel, performance et QA. Fais des choix appuyés par des preuves.
Ne remplace pas un défaut visible par une déclaration de qualité. Ne traite
pas l'ajout de polygones, de bloom, de secousses ou de détails aléatoires comme
une stratégie de réalisme.

### 1. Reprendre la bonne base et protéger le jeu

Lis `CLAUDE.md`, `README.md`, la tête d'`AUDIT.md`, puis les rapports récents :
`CINEMA-LONG-2026-11-29.md`, `HUMAN-ASSETS.md`, `HUMAN-WARDROBE.md`, les sources
de peau/cheveux/vêtements et les provenances des matériaux côtiers/façades.
Lis les fichiers de code avant de proposer de refaire des systèmes existants.
Vérifie HEAD, l'état local et l'origine distante ; conserve les changements
existants. Les vieux prompts, anciens personnages et anciens tests ne sont
pas automatiquement le contrat actuel.

Conserve un seul jeu public, les routes de migration, l'interface sobre et
les données `ts3d_*`. Préserve les progrès v2 et les archives v1 sans les
fusionner. Conserve les six familles, FLOW accessible, OPEN volontaire, le
mode manuel, la charge de 0,28 s et les parcours longs. Les nouveaux travaux
ne doivent pas multiplier les modes, versions, panneaux ou instructions.

La physique est prioritaire : centre de masse balistique, impulsion bornée
au départ, pas de homing, pas de téléportation à la réception, portée humaine
respectée, deux paumes réellement admises et suspension stable après la prise.
Le singe doit garder au moins 160 ms de contact réel avant son impulsion.
La figure, l'anneau et les points ne sont acquis qu'après une réception réelle.

### 2. Mesurer avant de choisir les optimisations

Établis une référence froide et chaude, avec le même appareil, viewport,
réseau, caméra, séquence et options graphiques. Sépare :

1. HTML et première apparition des cartes ;
2. première image du décor réellement animé ;
3. temps avant que le choix réponde ;
4. préparation du joueur choisi et premier vrai saut ;
5. transfert, décodage, construction CPU, compilation GPU et rendu ;
6. jeu après plusieurs minutes, température et stabilité mémoire.

Utilise PerformanceObserver, traces DevTools, Long Tasks, `renderer.info`,
captures Spector.js et, si disponible, timer GPU non disjoint. Estime la mémoire
à partir des dimensions/formats/mips/échantillons ; le nombre de textures ne
donne pas leurs octets GPU. Un test SwiftShader, un viewport émulé ou une vidéo
à temps simulé ne prouve pas un framerate de smartphone réel.

Choisis ensuite les limites CPU, GPU, mémoire ou réseau à traiter. Ne diminue
pas la qualité de tout le jeu avant d'identifier la limite. Priorise héros,
mains, lisibilité des silhouettes et cadence ; réduis d'abord les coûts de
fond et de passes dont le bénéfice est faible.

### 3. Livrer d'abord les photos fixes et le menu vivant

Remplace les portraits calculés au lancement par de vrais éléments `<img>`
présents dans le HTML initial. Produis les images hors exécution depuis les
mêmes identités et modèles que le jeu, sous un éclairage photographique soigné.
Ce sont des images fixes du personnage, pas les photographies d'autres gens
ou des images publicitaires sans rapport avec le modèle jouable.

Réserve les dimensions pour éviter les sauts de mise en page. Utilise des
noms de fichiers hachés, `loading="eager"`, `decoding="async"` et une priorité
élevée seulement pour les images réellement critiques. Ne mets pas ces cartes
visibles en lazy loading. Chaque carte apparaît indépendamment ; n'attends
pas un Promise.all des deux `decode()` pour afficher le menu entier. Les noms,
le focus clavier, l'état sélectionné et les boutons restent utilisables si
une image échoue. Aucun fallback ne recrée un studio WebGL.

Supprime de la sélection ses imports de Three, ses héros, PMREM et ombres.
Conserve le renderer principal, l'eau, les oiseaux, le vent et les véhicules.
Ne transforme pas tout le fond en capture fixe, GIF ou vidéo pour masquer
l'absence d'une scène vivante. Vérifie sa continuité pendant le téléchargement,
les changements de choix et la préparation du joueur.

Découple l'état « cartes du menu prêtes » de « joueur prêt » et « finition
du monde prête ». Le menu n'a pas besoin de deux corps 3D ni de dix textures.
Prépare seulement le personnage choisi ; déduplique les promesses et annule
les intentions périmées avec un jeton. Un clic Marc suivi de Claire ne doit
pas lancer Marc plus tard. Les pressions répétées ne créent pas plusieurs runs.

Ne te contente pas d'un `import()` ou d'un `requestIdleCallback` autour d'une
seconde de construction synchrone. Découpe la fabrication en étapes courtes
qui rendent le thread, ou livre des buffers déjà préparés hors ligne. Garde
une API synchrone de référence pour les tests physiques. Utilise la compilation
asynchrone disponible dans la version réelle du renderer, sans bloquer le fond.
Une intention de jouer reçoit un retour immédiat, mais le score, les vies et
la physique de partie ne démarrent qu'une fois le bon acteur prêt.

Les futurs chunks JS importés et les décodeurs doivent entrer dans le précache.
Le SW actuel ne découvre pas automatiquement les imports référencés seulement
par le JS. Teste le premier choix Claire et le premier Play hors connexion,
même si Claire n'a jamais été jouée en ligne. Conserve les URL versionnées des
textures qui empêchent un ancien cache de fournir de vieux atlas au nouveau rig.

### 4. Passer d'un assemblage procédural à un travail d'assets cohérent

Le chemin recommandé est un **master Blender/MPFB travaillé**, dont on dérive
les images de sélection et les modèles de jeu. Garde les identités adultes
de Marc et Claire et les contrats physiques actuels. Le changement de moteur
ou l'achat implicite d'un pack ne remplace pas le travail d'auteur.

Travaille d'abord les proportions, la ligne du corps, les yeux/paupières,
l'implantation et les volumes des cheveux, le col, les coutures et les vrais
plis des épaules, coudes, bassin et genoux. Contrôle les formes à la distance
réelle de jeu, sur 390 px, et en gros plan. Une peau pleine de pores avec un
regard figé ou un vêtement incohérent reste peu crédible.

Réserve la géométrie aux contours et aux déformations ; bake les détails fins
en normales tangentes, roughness et occlusion modérée. Ne bake pas une lumière
directionnelle dans l'albedo du héros. Réduis la densité inutile des sourcils,
microdétails, éléments cachés et matériaux invisibles à cette taille. Évalue
`MeshStandardMaterial` pour les petites pièces dont les options physiques
coûteuses ne changent pas l'image.

Préserve le bind A-pose, quatre influences positives normalisées, les frontières
de tête et les normales jointives. Les masques de vêtements s'appliquent aux
seules faces réellement couvertes ; le masque d'un pantalon extrait d'un
ensemble complet ne doit jamais supprimer le haut du corps. Ajoute des
correctifs de déformation ciblés si nécessaire, plutôt que gonfler les tissus
ou effacer des sections entières de bras. Les drivers Blender ne sont pas
magiquement exportés : bake-les en morphs/animations compatibles ou reproduis
explicitement leur pilotage.

Prépare les normales, tangentes, UV et données répétitives hors ligne pour
retirer la construction évitable du navigateur. Un GLB doit être adapté au
rig/aux API existantes ; sa root motion ne déplace pas le COM physique.
Les variantes de LOD partagent les mêmes repères de mains, masses et contacts.

### 5. Réduire réellement transfert et mémoire

Inspecte les assets avec glTF Transform, glTF Validator et les outils KTX.
Simplifie avec contrainte d'erreur et comparaison des silhouettes, du visage,
des mains et des positions extrêmes. Ne décime pas uniformément les articulations.
Ne cumule pas Draco et Meshopt sans bénéfice mesuré.

Le moteur est actuellement Three **0.160**. Vérifie chaque API et extension
contre cette version. En particulier, `EXT_meshopt_compression` et le nouveau
`KHR_meshopt_compression` ne sont pas interchangeables pour son loader. Une
montée de version éventuelle est une étape isolée, pas un changement caché.

Teste KTX2/Basis pour les grosses cartes : WebP réduit surtout le fichier,
alors qu'une texture GPU compressée peut aussi réduire VRAM et bande passante.
Compare ETC1S pour les couleurs adaptées et UASTC pour normales/alpha fin.
Préserve le canal alpha de roughness des cartes de peau actuelles et la
couverture des cheveux/feuillages. Garde albedos en sRGB et normales/ARM en
données linéaires. Une compression plus petite qui change fortement les
normales ou détruit une mèche est une régression.

Le transcoder, ses workers et ses WASM sont locaux, versionnés, précachés et
testés hors connexion. Vérifie le format GPU finalement choisi et le fallback
sur appareil ; annoncer un gain mémoire sans vérifier ce fallback est interdit.

### 6. Construire un vrai petit décor cinématographique

Analyse les références officielles de GTA VI pour leurs qualités visibles :
échelle des matières, cohérence de lumière, profondeur, densité choisie,
variations de façades, composition et crédibilité des réactions. N'invente
pas son pipeline interne à partir d'un trailer et ne confonds pas son rendu
console avec le budget d'un navigateur mobile.

Commence par un court segment exemplaire : un quai, quelques adresses
réellement distinctes, un sol crédible, des embrasures/auvents/balcons et une
végétation qui s'ancrent dans l'espace. Évite l'horizon très riche devant
une grande pelouse vide et des côtés d'immeubles plats. Utilise des indices
d'échelle cohérents : joints du sol, bords usés, zones humides, feuillage,
accessoires et silhouettes. Évite de multiplier les mini-objets qui deviennent
du bruit et des draw calls.

L'éclairage mobile recommandé combine lumière indirecte/AO/lightmaps statiques
bien préparées, IBL/PMREM cohérente et un soleil dynamique réservé à ce qui
bouge. Le héros ne doit ni flotter, ni être éclairé différemment de la scène.
Vérifie échelle UV, roughness, énergie des reflets et contact avec le quai.
La ville doit rester lisible en mouvement, pas seulement dans une capture flatteuse.

Corrige l'ordre espace couleur/tone mapping/FXAA avant d'empiler des filtres.
Évalue toute modification avec les mêmes plans et réglages. DOF, SSR, SSAO,
bloom et MSAA ne sont pas des cases à cocher : garde seulement ce qui améliore
réellement l'image au coût cible. L'alphaToCoverage nécessite un rendu
multisample ; sa présence dans un matériau ne garantit pas son effet.

Découpe le décor en cellules cohérentes pour le frustum/distance culling.
Préserve batching et instancing à l'intérieur des cellules. Trop fusionner
toute la côte peut rendre le culling inefficace. Utilise des silhouettes/LOD
pour le lointain et quelques vrais volumes près de la caméra, avec transitions
sans disparition brutale. Végétation : mipmaps à couverture préservée,
alpha test maîtrisé et vent coordonné ; pas de couches alpha infinies.

### 7. Rendre le mouvement sportif et la maîtrise lisible

Sépare **forme**, **sens du salto** et **vrille**. Changer TUCK→PIKE→LAYOUT
ne doit pas inverser implicitement le salto acquis. La forme change inertie,
vitesse et silhouette ; toute aide de jeu reste bornée, continue et documentée.
Ne prétends pas à une conservation stricte du moment angulaire si le jeu
applique volontairement un couple assisté.

Conserve les six commandes simples. N'ajoute pas de panneau technique ou
d'accord tactile à deux doigts. Des séquences corporelles soignées valent
mieux qu'une avalanche de nouvelles figures mal coordonnées.

Capture aussi les vitesses articulaires utiles lors d'une interruption.
Évalue inertialisation/springs amortis pour conserver orientation et vitesse,
puis applique les contraintes anatomiques et l'IK de contact en dernier.
Travaille les plans de coude, poignets, regard vers le receveur, mains ouvertes
puis fermeture au contact, épaules qui absorbent et décalage du bassin.
Les pieds ne sont verrouillés que lorsqu'ils portent réellement sur un support.

Étudie les références FIG/biomécaniques et les mouvements libres autorisés
pour le rythme et la coordination. Le jeu reste une fiction de trapèze de
barre en barre : ne transforme pas un délai biologique ou un règlement de
compétition en fenêtre tactile punitive.

La qualité de réception ne doit plus être automatiquement « perfect » parce
qu'une figure a rapporté des points. Sépare difficulté choisie, exécution,
chaîne et sortie maîtrisée. Récompense une décision que le joueur comprend,
pas le petit résidu numérique d'une IK qui colle automatiquement les mains.
Garde FLOW accueillant ; la maîtrise peut venir des anneaux, de la variété,
du contrôle de sortie et des chaînes, sans QTE GRAB obligatoire.

Caméra : corps lisible, receveur annoncé, inertie de cadrage discrète, horizon
stable pendant les vrilles et pas de coupe à la prise. Son et vibrations
servent une accélération ou un contact précis, pas un bruit constant.
Respecte reduced motion et mute. Fais jouer un nouveau joueur et demande-lui
d'expliquer son dernier succès/échec ; des compteurs verts ne prouvent pas le plaisir.

### 8. Retirer les coûts invisibles avant de réduire le héros

Profile `poseHero`, les résolutions COM/IK, les normales et les bornes skinnées.
Sépare les calculs indispensables aux contacts physiques des mises à jour
de surface purement visuelles. Évite de reconstruire les vêtements ou leurs
bornes complètes à chaque sous-pas quand ils ne servent pas la physique.

Pour la caméra, étudie des bornes conservatrices issues des os ou des capsules.
Avec des influences positives normalisées, des bornes par os préparées hors
ligne peuvent envelopper les sommets sans les reskinner tous à chaque pose.
Prouve cette enveloppe sur toutes les poses extrêmes et les morphs ; elle ne
doit jamais rogner les doigts, les cheveux ou les pieds. Les anneaux conservent
leur mesure exacte du corps au franchissement et les paumes leur vraie IK.

Réutilise les buffers, limite allocations/compilations, et diminue la cadence
des éléments secondaires selon leur distance. Examine résolution interne,
buffers HDR/MSAA, shadow maps et `preserveDrawingBuffer`. Ne désactive ce dernier
qu'après avoir garanti les photos de résultat et toutes les captures au bon
moment de rendu. Ne remplace pas une économie réelle par un chiffre supposé.

### 9. Budgets initiaux, à confirmer par le prototype

Ces valeurs sont des objectifs de travail, jamais une garantie matérielle :

| Domaine | Cible initiale | Vérification |
| --- | --- | --- |
| Portrait mobile | environ 35 ko chacun ; deux grandes versions ≤180 ko | qualité à taille réelle, waterfall, décodage |
| JS de démarrage | viser ≤400 ko gzip, données de héros différées | rapport Vite + réseau froid |
| Préparation joueur | aucune tâche monolithique >50 ms ; slices nettement plus courtes | trace main thread, fond non figé |
| Héros proche | 25–40 k triangles mieux placés ; 6–10 appels principaux | silhouette + `renderer.info`, toutes passes séparées |
| LOD distant | 12–20 k triangles, 4–6 appels | transitions filmées, aucun déplacement des paumes |
| GPU du héros choisi | ordre de grandeur 12–24 Mio avec compression adaptée | formats réels + mips, hors buffers globaux |
| Cadence | 30 fps stables sur appareil moyen ; 60 si le budget le permet | temps de frame p50/p95/p99 après plusieurs minutes |
| Exactitude | paumes ≤1 mm, COM visuel ≤5 mm ; admission réelle | tests existants et véritables commandes |

À l'échelle de la scène, additionne textures, render targets, multisampling,
depth, ombres et ressources CPU. Le budget final dépend des appareils testés.
N'annonce ni 60 fps garantis, ni une division précise du poids, avant mesure.

### 10. Exécution par étapes et équipe

Commence par une tranche verticale courte et comparable. Ordre recommandé :

1. Mesures de référence ; portraits fixes ; menu/rendu indépendant du joueur.
2. Hydratation différée du seul héros choisi et premier Play fiable/offline.
3. Corrections peu coûteuses démontrées : pipeline couleur/AA, calculs évitables,
   cohérence du sens des figures et transitions.
4. Un master personnage et un segment de décor vraiment améliorés, puis
   comparaison aveugle ou côte à côte à éclairage/caméra identiques.
5. Optimisation des assets retenus, KTX2/GLB/LOD/culling mesurés ; généralisation
   uniquement si la tranche est meilleure visuellement et respecte le budget.
6. Recette, publication unique et contrôle des octets réellement en ligne.

Répartis les travaux indépendants entre jusqu'à six agents plus l'intégrateur :
chargement/menu, personnages/assets, rendu/décor, mouvement/gameplay,
performance/QA, documentation/licences. Un seul propriétaire pour `main.js`
et pour chaque interface partagée. Aucun conflit de modifications simultanées.
Une seule session GPU locale à la fois ; des jobs CI sur machines distinctes
peuvent fonctionner en parallèle. Les agents ne créent pas des versions publiques
concurrentes et ne réécrivent pas chacun la physique.

Ne garde pas les anciens tests de signes de rotation s'ils codent précisément
le défaut que la nouvelle direction corrige. Remplace leur attente par la
nouvelle propriété physique explicite et une preuve indépendante. En revanche,
ne baisse jamais un seuil de contact, une vérification de portée ou un critère
de vraie réception pour cacher une régression.

### 11. Recette obligatoire et définition de terminé

Les images de sélection sont visibles avant toute construction de portrait 3D.
Bloquer les textures ou le chunk joueur ne bloque pas leur affichage, leur
choix ni l'animation du fond. Aucune création de second contexte WebGL au boot.
Teste choix rapides Marc/Claire, Play répété, erreur d'image, réseau lent,
cache froid/chaud, hors ligne après installation et mises à jour depuis un
ancien worker/anciens atlas. Vérifie les décodeurs et chunks lazy hors ligne.

Teste le monde et le corps entier sur petit portrait, petit paysage, tablette
et desktop. Les noms et boutons restent lisibles, les cibles fréquentes font
au moins 44 px CSS dans le navigateur testé, sans chevauchement. Les animations
CSS ne doivent pas être confondues avec les rangées de la grille : mesurer la
structure avec ses offsets, et les vraies cibles avec leurs rectangles rendus.

Rejoue TAP/charge, six figures, changements interrompus, chaînes, FLOW/Manual,
OPEN tôt/tard, anneaux, singe, prises mobiles, chute/eau/requin/Retry, pause,
Daily, records et rechargement. Ajoute des invariants sur sens de rotation et
vitesses articulaires, pas seulement les poses de début et de fin.
Conserve les gates existants pertinents, dont 104 prises/objets, 52 rencontres
et les risques choisis. Les photos et métriques ne remplacent pas les films.

Livre des comparaisons avant/après reproductibles : mêmes inputs, caméra,
éclairage, viewport et options. Annote ce qui relève d'un appareil réel, d'une
émulation, d'une estimation mémoire ou d'un jugement visuel. Refuse une scène
qui respecte un budget mais paraît moins bonne, et une scène magnifique qui
gèle un téléphone ou cache une régression de jeu.

La publication attend tous les jobs requis. Les builds indépendants doivent
produire les mêmes empreintes avant déploiement. Contrôle ensuite la racine
canonique, les routes de migration, les textures, chunks, modèles, décodeurs,
licences, 404 et les octets du bundle public. Le jeu installé conserve ses records.

Le résultat attendu est un jeu plus beau, plus crédible et plus immédiat à
ouvrir, accompagné des mesures qui l'établissent. Ne déclare pas avoir atteint
GTA VI. Explique les améliorations réellement livrées et les limites restantes.

## Outils et références vérifiés

Les outils déjà présents dans l'environnement sont Blender, FFmpeg, Node/npm,
Python avec Pillow et NumPy, ainsi que Playwright dans le dépôt. `toktx`,
`basisu`, `gltf-transform`, `gltfpack` et `cwebp` n'étaient pas des commandes
installées lors de cet audit : leur gratuité ne prouve pas leur disponibilité.
Installer/pinner seulement ce que le pipeline retenu nécessite.

| Référence primaire | Utilité et limite |
| --- | --- |
| [Rockstar — GTA VI Trailer 2](https://www.rockstargames.com/VI/trailer-2) | Référence de mise en scène ; pas une preuve du pipeline interne ni une licence d'assets. |
| [Filament — PBR](https://google.github.io/filament/Filament.html) | Principes de matériaux/éclairage conçus notamment pour le mobile ; ne demande pas de remplacer Three. |
| [Arm — éclairage mobile](https://developer.arm.com/-/media/Arm%20Developer%20Community/PDF/Unity/102109_0100_02_RealTime3dArtBestPractices_Lighting.pdf) | Bake, lumière et contacts ; recommandations à adapter à notre moteur. |
| [Three — OutputPass](https://threejs.org/docs/pages/OutputPass.html) | FXAA après la sortie sRGB ; vérifier l'implémentation r160 réellement employée. |
| [Three — color management](https://threejs.org/manual/pages/color-management.html) | Différencier couleurs sRGB et données linéaires. |
| [Three — textures](https://threejs.org/manual/pages/textures.html) | Poids téléchargé différent de la mémoire GPU. |
| [Three — beaucoup d'objets](https://threejs.org/manual/pages/optimize-lots-of-objects.html) | Coûts des soumissions, regroupement et géométries. |
| [Three — libération des ressources](https://threejs.org/manual/pages/how-to-dispose-of-objects.html) | Nettoyer géométries, matériaux, textures et ImageBitmap. |
| [MDN — WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) | Résolution, mémoire, allocations, synchronisations et buffers. |
| [Android — game performance](https://developer.android.com/games/optimize/gameperformance) | Distinguer CPU/GPU et vérifier stabilité/thermique. |
| [Spector.js](https://spector.babylonjs.com/) | Captures WebGL pour analyser passes, ressources et draw calls ; outil de développement. |
| [web.dev — Fetch Priority](https://web.dev/articles/fetch-priority) | Donner une priorité utile aux vraies images critiques. |
| [web.dev — longues tâches](https://web.dev/articles/optimize-long-tasks) | Restituer le thread ; un import différé ne découpe pas un constructeur. |
| [MDN — decode](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode) | Décodage asynchrone d'image sans bloquer l'ensemble du menu. |
| [MDN — formats d'images](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types) | Choisir WebP/AVIF selon taille, support, qualité et décodage. |
| [MPFB — licence](https://raw.githubusercontent.com/makehumancommunity/mpfb2/master/LICENSE.md) | Code GPL ; actifs/exports/rendus CC0, vérifier aussi chaque asset tiers. |
| [MPFB — export](https://static.makehumancommunity.org/mpfb/docs/exporting.html) | Préparer vrais rigs et matériaux de jeu. |
| [Blender — baking](https://docs.blender.org/manual/en/4.5/render/cycles/baking.html) | Préparer le détail hors ligne plutôt que le recalculer au lancement. |
| [Blender — export glTF](https://docs.blender.org/manual/en/4.5/addons/import_export/scene_gltf2.html) | UV, matériaux, skinning, morphs et limites d'export. |
| [Blender — bases humaines](https://www.blender.org/download/demo-files/) | Bases anatomiques CC0 à travailler ; pas des personnages terminés. |
| [glTF Transform](https://gltf-transform.dev/cli) | Inspection/optimisation ; préserver joints, morphs, canaux et silhouettes. |
| [glTF Validator](https://github.com/KhronosGroup/glTF-Validator) | Contrôle structurel, distinct du jugement artistique. |
| [gltfpack / Meshoptimizer](https://github.com/zeux/meshoptimizer/blob/master/gltf/README.md) | Compression/simplification, version d'extension à choisir pour r160. |
| [Khronos — BasisU dans glTF](https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_texture_basisu/README.md) | Contrat KTX2 des textures GPU compressées. |
| [Three — KTX2Loader](https://threejs.org/docs/pages/KTX2Loader.html) | Formats supportés, transcoder et workers à livrer localement. |
| [Poly Haven — licence](https://polyhaven.com/license) | Bibliothèque CC0 de matériaux/HDR/modèles ; conserver auteurs et empreintes. |
| [ambientCG — licence](https://docs.ambientcg.com/license/) | Surfaces CC0 ; ne pas importer leur résolution maximale par défaut. |
| [Epic — inertialisation](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-blueprint-blend-nodes-in-unreal-engine) | Principes de transitions et ordre avant IK, à adapter sans importer Unreal. |
| [Holden — vitesses d'animation](https://theorangeduck.com/page/propagating-velocities-through-animation-systems) | Conserver le mouvement à travers les changements. |
| [Holden — springs](https://theorangeduck.com/page/perfect-tracking-springs) | Suivi amorti et continu. |
| [Unity — Two Bone IK](https://docs.unity3d.com/Packages/com.unity.animation.rigging@1.3/manual/constraints/TwoBoneIKConstraint.html) | Cibles de position/rotation et hint, système déjà présent ici. |
| [FIG — code 2025–2028](https://www.worldgymnastics.sport/publicdir/rules/files/en_1.1%20-%20TRA%20Code%20of%20Points%202025-2028.pdf) | Référence des formes et de l'exécution, pas règle tactile punitive. |
| [Yeadon/Hiley — vrilles](https://pubmed.ncbi.nlm.nih.gov/24576588/) | Coordination et contrôle aérien ; ne pas transformer un corps en moteur inversé. |
| [ACCAD — mocap](https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data) | Certains mouvements CC-BY 3.0, attribution ; pas de capture de trapèze prête. |
| [CMU — mocap](http://mocap.cs.cmu.edu/) | Utilisation autorisée sous conditions, pas CC0 ni revente des données brutes. |
| [Celeste — forgiveness](https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html) | Soutenir l'intention sans retirer la maîtrise. |
| [Apple — game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls) | Commandes adaptées au tactile et cibles suffisamment grandes. |

Lumen/ray tracing sur certains Android haut de gamme ne signifie pas support
général dans un jeu WebGL/iPhone. WebGPU, motion matching massif, simulation
complète des tissus, cheveux brin par brin, flou de mouvement coûteux et packs
non vérifiés sont des options séparées, pas le socle de cette passe. Mixamo
nécessite un compte et ses conditions Adobe ; « gratuit » ne signifie pas
CC0 ni autorisation de publier les sources d'un personnage dans ce dépôt.

Les MCP utiles ici sont la recherche web et GitHub pour sources/historique/CI.
Les builds d'assets et les bakes passent par Blender/CLI. Aucune API extérieure
ne doit devenir nécessaire au lancement ou pendant une partie. La présence
d'un outil de génération d'images ne le transforme pas en API publique gratuite.
