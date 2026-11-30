# Sources sculptées autoritaires et dérivés mobiles

La voie de fabrication courante **FULL native** autorise une nouvelle anatomie,
une nouvelle topologie de peau et un vêtement neuf. Elle exporte le corps
complet et les deltas de tête/cheveux/mains depuis **le même fichier Blender
sauvegardé**. La voie V1 à topologie conservée reste le transport de ces
pièces et la preuve historique de vague 1 ; elle ne verrouille plus le corps.

Les chemins canoniques de promotion sont
`art/characters/sculpt/{marc,claire}/source.blend`. Tant que le candidat n'a
pas été accepté puis promu explicitement, ces chemins conservent leurs
anciennes bases et le candidat garde son chemin et son hash de preuve.
Le manifeste doit décrire cet état sans annoncer un casting validé.
`art/characters/masters.json` et les anciens `master.blend` restent des
prévisualisations reconstruites de f640 ; ils ne deviennent pas les nouveaux
maîtres artistiques et ne sont ni renommés ni écrasés. Aucun fichier Blender
ni outil de production n'est chargé par le navigateur.

## Sens de fabrication

```text
source.blend sauvegardé et éditable
  → bright_human_full_pipeline.mjs (sans rendu, source inchangé)
    → full_export.py + full_compile.mjs : peau/top/bas complets
    → export.py + compile.mjs : tête/cheveux/mains conservés
  → paire human-sport.json + head-sculpt.json, hash .blend identique
  → assemblage des deux paires acceptées
  → src/data/human-sport.json + src/data/human-sculpt.json
  → vrai constructeur skinné, adaptation de raccord, jeu et portraits
```

`bright_human_snapshot.mjs` et `bright_human_source.py` servent uniquement à
amorcer une nouvelle source. Ils ne constituent pas la commande de rebuild.
Le second refuse d'écraser un fichier existant sans `--overwrite`. Une fois
la source créée, son export relit sa géométrie et son baseline embarqué ; il ne
reconstruit pas le sculpt depuis `casting-master.json` ou depuis le runtime.
Les anciens masters restent récupérables et ne sont pas remplacés.

Le choix JSON permet de garder l'adaptateur skinné, les contacts et les
matériaux déjà intégrés. Un GLB n'a pas été implémenté ni mesuré dans cette
preuve : aucun gain comparatif n'est revendiqué. Les deux propositions de
polo refusées ont conduit au transfert FULL avec de nouveaux sommets, UV,
triangles et poids de rendu exportés. Le proxy physique 15 liens et le préfixe
historique des 19 matrices de bind restent immuables ; les anciens IDs corporels
ne limitent plus la sculpture. La migration de rendu 21 décrite ci-dessous
ajoute deux stations d’avant-bras sans ajouter de lien physique.

## Contenu réellement éditable

Chaque source contient `bright.head`, `bright.hair`, `bright.chest`,
`bright.top`, `bright.bottom`, `bright.handNegative` et `bright.handPositive`,
des UV par coin, les poids et un armature de référence nommée
`bright.render-bind`. Les cartes couleur existantes sont emballées pour la
prévisualisation. Les matériaux de cette scène ne remplacent pas les matériaux
runtime : cette chaîne exporte des formes, normales, UV, poids, morphs et
landmarks, pas un nouveau graphe PBR ni une animation d'armature Blender.

La référence de tête/cheveux/mains vient des géométries **déjà assemblées par
`createHero`**. Le snapshot CPU force les deux flags d'auteur
`__TRAPEZE_SCULPT_DISABLED__` et `__TRAPEZE_FULL_HUMAN_DISABLED__` pour éviter
de réabsorber une ancienne dérivation. La construction FULL remplace les
trois parties natives par l'extraction anatomique source corrigée, puis
reconstruit peau et haut dans le master.

**Limite historique V1 uniquement :** son `chest` était la peau visible
masquée et son « argile » gardait aussi les volumes habillés. La peau FULL
inclut le torse, bassin, jambes et pieds sous les vêtements ; elle reste
ouverte au cou et aux deux poignets pour les pièces articulées. Le diagnostic
`--anatomy` masque les vêtements sur ce vrai acteur FULL, sans créer de
variante nue dans l'interface du produit. Ni cette extraction ni un test vert
ne constituent à eux seuls un sculpt accepté.

La source est soudée là où Basis, toutes les cibles et les poids concordent.
La table `runtimeToMaster` rétablit les sommets dupliqués par les UV ; les UV
restent par coin. Le texte embarqué `BRIGHT_HUMAN_BASELINE.json` garde la
référence complète, les correspondances et les empreintes. Les IDs, triangles,
UV, poids et matrices restent vérifiés pour les pièces conservées V1. Les
pièces FULL peuvent être retopologisées ; leur export vérifie directement
les attributs courants et la palette. Un sculpt peut traverser une vraie
couture UV sans ouvrir le personnage.

Les coordonnées de mesh sont locales : runtime `(x,y,z)` devient Blender
`(x,-z,y)`. Les objets tête/cheveux ont une transformation de présentation
distincte `.62` et `+1.23` en Y runtime. Les surfaces natives sont dans le bind
du corps. Ne pas appliquer les matrices de pose, l'armature ou la transformation
d'objet aux coordonnées exportées.

Les shape keys stockent les cibles absolues existantes : visage
`Blink`, `Expression`, `Effort`, `Relief`, cheveux `Air inertia`, mains
`Anatomical finger grip`. Lors d'une modification structurelle, porter la même
translation de chaque sommet sur Basis **et sur toutes les cibles absolues**.
`bright_human_apply_edits.py` le fait depuis des deltas explicites. Les scripts
de sculpt peuvent travailler directement dans le fichier, mais doivent
respecter cette relation. Exporter Basis seul ferait revenir les expressions
à l'ancien visage. Aucun nouveau morph de corps n'est admis dans cette preuve,
car les bounds natifs actuels ne couvrent que la géométrie de base.

L'export refuse une divergence des déplacements structurels Basis/cibles
supérieure à `3e-7` si elle n'est pas déclarée. Un vrai correctif artistique
reste autorisé avec une intention persistée dans la propriété d'objet
`bright_morph_authoring_intent` ; le résidu et cette intention figurent au
rapport. Les modifiers non pris en charge, notamment Multires/Subdivision ou
Geometry Nodes, sont refusés explicitement. Ils doivent faire l'objet d'une
dérivation contrôlée, jamais d'un export réussi qui ignorerait le sculpt.

Les empties `bright.landmark.*`, parentées à la tête, portent les positions
locales des yeux, sourcils et bouche. Les landmarks modifiés sont exportés.
Une refonte orbitale doit également mettre en cohérence yeux, sourcils et
masques régionaux du visage ; l'existence de ces empties ne prouve pas à elle
seule cette cohérence.

## Palette de rendu 19 ou 21 explicitement déclarée

Le format d’attributs FULL reste `schema:1`. Une palette de 21 noms doit porter
`actor.renderRigVersion:21` ; un ancien pack de 19 noms reste 19, avec version
absente ou 19. Le contrôle final peut imposer `--require-render-rig=21`, tout en gardant les
anciennes preuves 19 exécutables. Le compilateur, le merge et le constructeur
refusent une palette mixte, un nom modifié ou une version incompatible. Aucun ancien modèle n’est
converti implicitement.

Les noms 0 à 18, les bind inverses initiaux et `bindArms` sont inchangés.
Les entrées ajoutées sont `forearmProximalNegative` (19) et
`forearmProximalPositive` (20). Leurs inverses initiaux dupliquent exactement
4 et 7, à l’origine du coude. Les quatre stations de peau sont 19→4→17→5
et 20→7→18→8, avec poids longitudinaux C1 mesurés entre coude et vrai contour
de main. La frontière 44 points reste à 100 % sur le poignet 5 ou 8.
Le quart de pronation n’appartient plus au helper de l’épaule dans cette voie.

`bright_human_palette21.py` crée une copie du source 19 accepté et ajoute
uniquement armature, groupes vides et témoins de bind. Il prouve après
sauvegarde/réouverture que géométrie, UV, normales, morphs, poids existants,
landmarks et ancien préfixe de bind sont exacts. Ce seed n’est pas un modèle
animé qualifié : `author_human_forearm_stations.py` doit ensuite écrire les
poids réels et `BRIGHT_HUMAN_FOREARM_STATIONS.json` dans une autre copie.
Le compilateur refuse un source 21 sans cette intention ou sans poids
positifs utilisant réellement 19 et 20.

Le `.blend` garde son `renderBind` INITIAL et sa migration ; la paire exportée
transporte `renderRigVersion`, le témoin de matrices et l’intention artistique.
Le vérificateur contrôle les 21 os consommés, compare les 19 inverses initiaux
au vrai constructeur historique et impose 19=4/20=7. Ses contrôles physiques,
COM, inerties, paumes, fermeture du cou, morphs et poignets restent exacts.
Le corps/vêtement et leurs poses doivent encore passer leurs revues d’images
et de films ; le nombre d’os ne constitue pas un jugement de qualité.

## Normales et raccord cervical

Pour les parties FULL, les normales absolues des coins lisses ou durs du
`.blend` sauvegardé sont exportées et consommées sans recalcul général au
chargement. Seul le raccord final avec la vraie tête est adapté. Hors de ce
raccord, le vérificateur exige les mêmes valeurs Float32 ; les deltas et
`normalReference` décrits ci-dessous concernent uniquement la voie V1.

Dans la voie V1, les normales sont dérivées hors ligne. Une rotation
différentielle des normales calculées sur la géométrie préserve le champ natif
de référence, notamment les normales du cou provenant de la tête avant sa
découpe. Les doublons UV sont lissés ensemble. Sans édition, aucune normale
n'est remplacée : le round-trip donne zéro delta de position, normale et morph.

Le bord exact de la tête et ses correspondances 3D sur le corps sont protégés.
Ce garde-fou porte sur les positions correspondantes, **pas sur tout le plan
Y du cou**, qui contient aussi des portions d'épaule. L'ancienne base possédait
43 sommets au plan inférieur et une vraie frontière non plane de 80 points.
Ce bord a ensuite été migré : les gardes utilisent toujours la frontière réelle
du source courant, jamais ces anciens comptes comme limite artistique.

Le runtime recalcule ensuite le raccord de normales à partir de la tête
réellement sculptée. Le compilateur reproduit ce même couplage final. Il
fournit aussi `normalReference`, valeurs absolues clairsemées du baseline
post-raccord lorsque le champ brut de `geometryFor` diffère. Marc en compte
77 dans la première preuve V1 ; quatre ont révélé le conflit initial. Le
loader applique cette référence avant les deltas, puis garde le raccord final.
La vérification contrôle chaque correspondance avec le vrai champ de tête ;
elle ne supprime pas ces points de la comparaison.

La politique actuelle `skin-seam-neighbor-cells-2e-6-v2` utilise un rejet par
bounds et les cellules voisines d'une grille comme accélération. La tolérance
reste strictement `2e-6` ; une frontière de cellule ne remplace plus la vraie
proximité. La dérivation et le runtime emploient le même matcher, tandis que
le vérificateur recalcule les correspondances par recherche directe.

Hors de ce raccord, le vérificateur exige l'addition Float32 exacte des
normales exportées. Sur le raccord, il reconstruit indépendamment la normale
de tête et conserve le contrat `2e-7` déjà utilisé par la preuve initiale.
L'addition d'un delta quantifié puis la normalisation finale peuvent différer
d'un ULP ; comparer ces deux chemins par identité binaire serait un mauvais
contrat. Les positions, UV, poids et cibles morph restent vérifiés exactement.

Les nouvelles têtes portent dans le source la propriété explicite
`bright_morph_normal_policy='basis-transport'`. Chaque normale de cible est
transportée depuis la géométrie et le champ normal de **Basis**, puis son
delta est calculé contre la vraie référence de cette cible. Le chemin
historique reste disponible pour les anciens sources et les autres pièces.
Lorsque le voisinage complet d'un sommet reste géométriquement identique,
la cible conserve exactement la normale Basis réellement consommée. Cette
règle corrige la référence des morphs auparavant recalculée après découpe,
qui changeait l'éclairage du cou pendant un clignement sans déplacer le cou.

Ces deltas de normales morphes déclarent
`morphNormalEncoding='exact-float32-difference'` : ils échappent à la
quantification décimale pour éviter même un saut d'un ULP sur les voisinages
stationnaires. Les positions et normales Basis restent celles de la
dérivation existante ; le loader additif schema1 et les hashes de factory
ne changent pas. `bright_human_head_normal_checks.mjs` vérifie le résultat
réel par une reconstruction indépendante des one-rings et exige aussi des
normales actives pour les expressions. La recette finale FULL exige cette
politique et ce test pour les deux acteurs.

Une évolution de ce bord nécessite une migration explicite du raccord et de
ses métadonnées. Modifier des volumes de rendu ne modifie jamais les quinze
liens, longueurs, sockets, paumes, masses, COM ou inerties du proxy.

## Voie FULL courante après changement de base

Après les deux propositions de polo refusées, la production dispose d'une
voie de production réellement implémentée : **géométrie native complète**, séparée
des deltas V1. Elle conserve le préfixe de bind 19 entrées et le proxy 15 liens,
mais autorise une nouvelle topologie pour la peau et le vêtement.

Un amorçage FULL depuis l'extraction native corrigée utilise
`bright_human_source.py --full-native`. La première migration d'une étude
existante employait `bright_human_full_promote.py` ; elle reste historique.
Ces chemins embarquent les `bindArms` exacts et marquent le source
`full-native-v1`. Ce statut technique ne constitue pas une acceptation
artistique et ne remplace pas la promotion canonique d'un candidat accepté.

Le nouveau haut est fabriqué par l'auteur depuis les surfaces anatomiques,
avec ses bords et sa propre aisance. Il remplace `bright.top` ; les anciens
IDs/UV du polo ne contraignent plus cet export. `bright_human_full_export.py`
lit les vrais sommets, triangles, UV par coin, normales de coin lisses/dures
et groupes de poids du fichier sauvegardé. Il refuse les modifiers ignorés,
les matrices natives non identité et plus de quatre influences positives.
Le compilateur vérifie la palette et les frames exactes, puis dérive le
raccord final de normales avec la tête du même source.

Le nouveau corps doit conserver uniquement ses trois ouvertures anatomiques
(cou et deux poignets), sans branches ni bords non manifold. Chaque point et
chaque arête de la frontière réelle de tête doit retrouver une arête du corps.
Le vérificateur contrôle aussi le hash complet de la tête non sculptée et ses
quatre morphs : un export de tête sans delta n'est pas validé par son seul tag.

```sh
node tools/bright_human_full_pipeline.mjs /path/to/accepted-candidate.blend --output-dir=/tmp/new-full-export
node tools/bright_human_full_verify.mjs /tmp/new-full-export/human-sport.json /tmp/new-full-export/head-sculpt.json --report=/tmp/new-full-export/consumer.json
```

Le wrapper produit une **paire indivisible issue du même `.blend`** :

- `human-sport.json`, chargé par le constructeur natif après PLAY :
  `schema:1`, `kind:authored-full-human-geometry`, `bones`, puis
  `characters.<name>.source`, `bindArms`, `buttons`, `footwear`,
  `headBaselineSHA256`, `headReference`, `wristInterface` et `top/chest/bottom`.
  Chaque pièce contient `positions`, `normal`, `uv`, `index`, `skinIndex`,
  `skinWeight`, `asset` et `materialMode`.
- `head-sculpt.json`, consommé par la voie V1 pour tête, cheveux et mains.
  Ses deltas sont exportés avec `--parts=head,hair,handNegative,handPositive`.
  Ils ne peuvent pas provenir d'une autre itération de corps.

Pour un personnage full-native, le runtime utilise les attributs exportés
complets et désactive ses anciens deltas corporels V1. Les poids sont déjà
normalisés puis encodés Float32 par la dérivation ; ils sont consommés tels
quels, avec la petite erreur de somme mesurée et bornée. Le chemin historique
garde sa normalisation initiale. Le nouveau top en UV de corps déclare
`plain-fabric` : l'ancien atlas polo n'est pas réappliqué à ces nouvelles UV.
Le pantalon natif conserve son atlas tant que sa coupe/UV restent les mêmes.
Un pantalon neuf dérivé de la peau déclare aussi `plain-fabric` et demande
son propre rebake depuis les nouvelles UV ; l'ancien atlas de pantalon ne
constitue pas sa texture de production.

`full_verify` exige la paire réellement installée, contrôle chaque attribut
géométrique et les normales hors raccord, reconstruit les correspondances de
tête, puis vérifie les vrais sommets skinnés et leurs bounds dans huit poses.
Il compare séparément les matrices, COM, inerties et paumes avec le modèle
historique. Il ne valide ni la silhouette, ni la coupe, ni la matière.

### Assemblage éditable d'un visage et d'une tenue

Si la correction de visage/cheveux et la fabrication de tenue ont avancé sur
deux copies artistiques, `bright_human_combine.py` ouvre la première et
importe seulement `bright.chest/top/bottom` depuis la seconde dans un **nouveau
`.blend` local et éditable**. Il conserve la tête, les cheveux, mains, clés,
IDs, landmarks et baseline de la première, exige les mêmes palette, bind
initial et témoins de poignets, puis réassigne le seul modifier ARMATURE au
rig conservé. Parents, contraintes, drivers et dépendances géométriques
liées sont refusés. Aucun transform ou modifier n'est appliqué.

Le helper sauvegarde et rouvre le résultat, compare les empreintes réelles de
positions, triangles, normales, UV, poids, IDs et configuration des clés,
puis conserve les deux origines dans `BRIGHT_HUMAN_COMPOSITION.json`.
Les deux fit-maps peuvent être copiées à l'identique et hashées. La paire
runtime est ensuite fraîchement exportée depuis **ce seul fichier** ; ce
procédé ne mélange jamais des JSON provenant de `.blend` différents.

### Qualification des vêtements et de leur superposition

`bright_fit_checks.mjs` contrôle séparément haut et bas avec leurs maps
barycentriques exactes vers la même peau complète. Le champ historique
`topFaces` reste le tableau de faces dans chacune des deux maps ; `garment`
précise la pièce. Les triangles et le proxy sont évalués sur le vrai rig et
les poses enregistrées. Un offset positif aux seuls sommets ne suffit pas :
un tissu doit notamment franchir les creux anatomiques au lieu de suivre
chaque concavité de la peau.

`bright_human_garment_overlap.mjs` mesure séparément les croisements réels
haut/bas, au bind, en quinze poses et dans trois fixtures historiques.
Son mode `--input=FULL.json --head-patch=PAIRE.json` utilise les vêtements
exportés sur le rig FULL réel sans installer le candidat. Le rapport indique
clairement ce consommateur et le template du constructeur. Les intersections
de taille et les contacts entre régions distantes restent distingués ; ni
le nombre de paires de triangles ni un rayon de couverture ne valent une
approbation esthétique automatique.

### Migration cervicale native

L'ancien plan local `−.34` coupait les trapèzes. Son tailoring cylindrique
produisait six auto-croisements du contour de Marc ; les champs scalaires et
les déplacements harmoniques vers ce bord ont été refusés. Ces études restent
archivées comme diagnostics et ne sont pas des entrées de production.

La nouvelle base utilise le vrai milieu cervical : `cut=−.235`,
`tailorNeck=false`, soit Y corps `1.0843`. Le pivot de tête et le proxy physique
restent exacts. Le snapshot conserve explicitement ce profil ainsi qu'un
témoin SHA256 liant le profil, tous les attributs de tête et ses quatre morphs,
et les empreintes des trois sources de factory. Ce témoin reste dans le
`.blend` sauvegardé et dans le pack ; export et consommation refusent un profil
absent ou un témoin incohérent. Le source de corps emploie la même projection native sans
cylindre, un raccord C1 de positions **et de poids** dont le départ dépend de
l'épaule propre à chaque morphologie, et le clip exact des chords de tête.
Marc possède désormais 4498 sommets de tête et 94 arêtes de raccord ; Claire
4548 et 96. Le bas restauré est conservé exactement.

Les premières mesures de cette base trouvent zéro croisement, zéro fan
supérieur négatif, trois ouvertures et la frontière entière correspondante.
Elles autorisent la construction d'un nouveau vêtement dans le master ; elles
ne remplacent pas la revue nue, habillée et en mouvement du vrai acteur.

Le fichier `source.blend` peut être amorcé explicitement avec
`bright_human_source.py --full-native --footwear barefoot`, depuis le nouveau
snapshot complet. Le choix pieds nus est une direction de rendu persistée
dans le source et exportée dans l'acteur. Le transfert des pieds conserve les
axes verticaux et avant du corps natif (Y/Z), avec l'origine commune de la
cheville pour les influences pied et orteils ; il ne redresse pas l'axe oblique
du bone de pied, ce qui avait relevé les orteils. Les groupes de cheville, masses et
contacts ne changent pas. Les mesures finales vérifient l'absence effective
des meshes de chaussures et la présence des véritables pieds de peau.

### Interfaces des poignets

Le contour natif de main possède 22 arêtes. Le source le subdivise en 44
points sans changer la géométrie de main, puis raccorde la peau au même
contour par un champ distal continu. La frontière porte 100 % du bone de
poignet de rendu. Dans la voie 19 historique, la transition passait par le
helper de mi-roll ; la voie 21 emploie les quatre stations décrites plus haut.
Elle évite l'interpolation directe entre deux orientations opposées. Le poignet
de rendu suit la vraie main ; les 19 bind inverses et le proxy 15 restent
inchangés. La longueur visuelle du champ d'avant-bras ne change pas la
longueur physique ni la prise.

Le repère de construction est strictement
`inverse(mesh.bindMatrix INITIAL) * inverse(boneInverse BIND)`.
`mesh.bindMatrixInverse` courant est une matrice de pose et ne convient pas
à l'authoring. Le snapshot conserve les matrices initiales ; le témoin de
source et le vérificateur contrôlent ce contrat. En huit poses, les 44 points
et les 44 milieux d'arêtes de chaque poignet doivent rejoindre les vraies
22 arêtes de la main à moins de `2e-6`. Ce test a refusé le candidat 05b
présentant un décalage de repère d'environ 17 mm ; ce candidat reste figé.

## Commandes de production FULL

Depuis les deux sources sauvegardées acceptées, exporter dans des dossiers
neufs, puis assembler les deux acteurs :

```sh
node tools/bright_human_full_pipeline.mjs art/characters/sculpt/marc/source.blend --output-dir=/tmp/marc-full-fresh
node tools/bright_human_full_pipeline.mjs art/characters/sculpt/claire/source.blend --output-dir=/tmp/claire-full-fresh
node tools/bright_human_full_merge.mjs /tmp/marc-full-fresh/human-sport.json /tmp/claire-full-fresh/human-sport.json --output=/tmp/human-sport.json
node tools/bright_human_merge.mjs /tmp/marc-full-fresh/head-sculpt.json /tmp/claire-full-fresh/head-sculpt.json --output=/tmp/human-sculpt.json
```

L'intégrateur installe cette paire seulement après revue, puis exécute le
consommateur réel avec `--require-casting --require-source-files`. Ce mode
final exige deux acteurs FULL, une véritable modification des volumes de
tête, leurs interfaces de poignets et les deux `.blend` canoniques dont les
hashes concordent avec le manifeste et la paire. Tant que ces sources ne
sont pas promues, ce contrôle final doit échouer.

```sh
node tools/bright_human_full_verify.mjs game3d/src/data/human-sport.json game3d/src/data/human-sculpt.json --require-casting --require-source-files --report=/tmp/full-source-consumption.json
```

Après promotion explicite, `bright_human_manifest.mjs` actualise les
empreintes. Ses options `--marc-status` et `--claire-status` gardent un statut
distinct par personne. La commande décrit une décision déjà prise ; elle ne
transforme jamais des tests numériques en acceptation artistique. Les
portraits et l'identité du runtime sont ensuite réexportés depuis la même
paire et le dernier adaptateur de rendu validé dans les huit poses.

### Amorçage et tests historiques V1

Amorçage unique, hors navigateur et sans rendu :

```sh
node tools/bright_human_snapshot.mjs /tmp/bright-human-baseline.json
blender --background --factory-startup --python-exit-code 1 --python tools/bright_human_source.py -- --snapshot /tmp/bright-human-baseline.json --character marc --output art/characters/sculpt/marc/source.blend
```

Faire la même opération pour Claire uniquement si sa source n'existe pas.
Sauvegarder ensuite les edits artistiques dans une copie candidate distincte.

Export usuel :

```sh
node tools/bright_human_pipeline.mjs art/characters/sculpt/marc/source.blend --output=/tmp/marc-sculpt.json --evidence=/tmp/marc-sculpt-export
node tools/bright_human_merge.mjs /tmp/marc-sculpt.json /tmp/claire-sculpt.json --output=/tmp/human-sculpt.json
```

Le wrapper exporte dans un nouveau répertoire temporaire, rend les exceptions
Python fatales, vérifie l'empreinte inchangée du `.blend`, puis copie seulement
les sorties terminées. Utiliser `--python-exit-code 1` pour tout appel Blender
direct : sans lui Blender peut terminer avec le code 0 après une exception.
Ne pas installer un diagnostic dans le jeu public ; l'intégrateur choisit le
candidat privé accepté et régénère ensuite ses portraits et son identité.

Vérifications :

```sh
node tools/bright_human_contract_test.mjs art/characters/sculpt/marc/source.blend /tmp/contracts.json
node tools/bright_human_verify.mjs /tmp/marc-sculpt.json --runtime --report=/tmp/consumer.json
```

`--runtime` exige que `human-sculpt.json` contienne exactement le candidat testé.
Il construit avant/après avec le vrai `createHero`, compare les attributs et
fait poser idle, les six figures et une prise. Sans cette option, le rapport
déclare explicitement utiliser son applicateur de vérification CPU. Aucun des
deux modes ne prouve la beauté du modèle ou une cadence sur téléphone.

Les options finales du vérificateur V1 concernent son ancien contrat de
deltas. La recette FULL actuelle utilise `bright_human_full_verify.mjs`
ci-dessus. Dans les deux cas, un chemin absolu d'une ancienne machine ne
remplace pas les sources déterministes du dépôt dans CI.

Après promotion explicite des sources acceptées, mettre à jour leur manifeste
avec `node tools/bright_human_manifest.mjs --status="casting accepté, preuve ..."`.
Cette commande ne constitue pas une acceptation : elle décrit la décision
déjà prise et calcule les empreintes des fichiers présents.

## Schéma V1 conservé pour tête, cheveux et mains

Une pièce modifiée contient `vertexCount`, les empreintes authoring du
baseline/index/UV, `positionDelta`, `normalDelta`, éventuellement
`normalReference`, `morphPositionDelta`, `morphNormalDelta` et `landmarks`.
Les deltas sont des quadruplets plats `[vertex,dx,dy,dz,...]`, quantifiés à
`1e-7`, sauf l'encodage morph-normal Float32 exact déclaré ci-dessus, puis
ajoutés aux attributs Float32. Les références de normales sont
`[vertex,nx,ny,nz,...]` absolues. Les morphs conservent leur index et leur nom ;
leurs deltas s'appliquent aux cibles absolues. Le navigateur ne calcule pas
d'empreinte cryptographique.

Un export individuel garde `source.blendSHA256`. L'assemblage de deux exports
garde `sources.marc` et `sources.claire`, avec un manifeste d'empreintes global.
Il refuse deux sources concurrentes pour la même identité. Les sources et leurs
licences MakeHuman restent hors du dossier distribué.

## Preuve initiale et limites

Les preuves privées de vague 1 se trouvent sous
`/workspace/trapeze-evidence/bright-human/wave-01/`. Les sources Marc et Claire
ont un export sans édition donnant zéro delta pour les sept pièces. Quatre
cas malformés (UV, ID, poids et bord cervical) sont rejetés avec un code
processus non nul, sans modifier le source sauvegardé.

Le diagnostic Marc, volontairement excessif, change la tête, une région
corporelle skinnée et le haut. Les quatre morphs du visage portent le changement.
Son réexport depuis le `.blend` sauvegardé dans un dossier neuf donne exactement
le même JSON v2. Les huit poses CPU conservent joints, COM, inerties sur trois
axes et paumes ; 77 correspondances de normales sont contrôlées séparément.
Ce témoin démontre le transport d'une édition artistique ; il ne constitue
pas une proposition de casting acceptée. La revue d'images et de films demeure
une porte indépendante avant la fabrication suivante.

## Première étude d'anatomie, historique refusé

`bright_human_fullbody_study.py` copie le générateur existant dans un nouveau
répertoire isolé, vérifie les 18 inputs déjà en cache, désactive les masques des
tenues et la coupe au-dessous du bassin, puis conserve la découpe de tête et
des poignets. Cette première extraction a révélé des défauts du transfert
historique et ne constitue pas la base anatomique corrigée courante.

```sh
python tools/bright_human_fullbody_study.py --output=/tmp/full-anatomy-study
node tools/bright_human_fullbody_snapshot.mjs /tmp/bright-human-baseline.json /tmp/full-anatomy-study/fullbody-wardrobe-study.json /tmp/full-anatomy-study/source-snapshot.json
```

La première extraction non masquée donne Marc 4682 sommets/8501 triangles et
Claire 4318/7843. Elle conserve UV, poids normalisés et palette de 19 entrées,
mais la revue nue a révélé deux défauts du transfert historique : le plan de
coupe des poignets supprimait aussi des faces latérales des jambes, et les
repères de pied/orteil étaient remappés verticalement. Cette première étude
reste un témoin refusé ; la présence de régions de jambes/pieds ne prouvait
pas une anatomie complète correcte. Les études suivantes ont restauré les
faces originales, limité la coupe aux influences réelles du bras et construit
un champ continu pour le bas du corps, puis migré le cou natif. Elles ont
ensuite corrigé les axes natifs du pied et le repère initial des poignets.
Aucun cap inventé ou empilement de rotations après fit ne remplace ce travail.

L'étude permet de préparer la cage et le bassin sous les vêtements ; elle ne
vaut ni sculpt approuvé ni intégration. L'atlas runtime des régions exposées
n'est pas une texture pigmentaire complète pour ce corps.

Un `.blend` de travail peut être amorcé depuis ce snapshot, dans le seul
répertoire d'étude. Son marqueur `study` est conservé et son export runtime
est refusé. Une utilisation dans le jeu exige d'abord une migration explicite
de topologie, du masque et des assertions concernées, puis les nouvelles
preuves de silhouette, raccords, contacts et coût.

## Encodage mobile exact après validation des sources

La voie FULL peut livrer les trois surfaces avec leurs nombres décimaux les
plus courts restituant exactement les mêmes bits Float32. Cette étape se fait
au write final, après les métriques. Positions, normales, UV et poids sont
concernés ; les bind inverses, indices et métadonnées restent inchangés.

Le sculpt schema2 factorise les quatre morphes autour du delta commun Basis.
Le runtime écrit une seule fois `F32(baseMorph + (commonDelta + residual))`.
Un arrondi du delta seul ou deux additions Float32 successives ne conviennent
pas. Le champ global `morphDeltaEncoding` décrit le stockage ; le champ source
`morphNormalEncoding` conserve la garantie du delta V1 décodé. La politique
artistique `basis-transport` et les cibles normales exactes sont conservées.

`bright_human_full_pipeline.mjs` choisit schema2 et texte FULL Float32 ; les
options `--sculpt-schema=1 --full-text=full` conservent l’export historique.
Le wrapper V1 conservé reste schema1 par défaut. Les deux merges refusent des
encodages ou palettes incompatibles. `bright_human_codec_test.mjs` couvre les
contre-exemples numériques et les entrées malformées.

Avant d’adopter ce stockage, figer un témoin du vrai loader V1 avant encodage,
puis comparer le vrai V2 à ce témoin : tous attributs/indices/morphs en octets,
sommets locaux et monde, huit poses, COM/inerties/paumes. Le vérificateur
indépendant emploie des tables distinctes du flux trié du runtime. Avec
`posed-garment-normals.js`, appeler `preparePosedNormals(wardrobe)` avant chaque
snapshot : `poseHero` marque seulement les normales sales. Comparer le buffer
initial de bind ne prouverait pas les normales réellement posées.

Les cartes d’auteur `top-fit-map.json` et `bottom-fit-map.json` sont conservées
à côté des sources canoniques, avec leurs empreintes dans le manifeste.
Elles proviennent de la fabrication du vêtement ; l’export de mesh ne les
réinvente pas. La configuration explicite des groupes de normales utilise
ces sources : voir `docs/POSED-GARMENT-NORMALS.md` et le générateur associé.
La compaction conserve les signatures de groupes exactement ; une nouvelle
édition de géométrie doit régénérer son binding avant consommation.

`--require-source-files` impose les chemins courants portables
`art/characters/sculpt/{actor}/source.blend` dans FULL et HEAD, puis contrôle
les fichiers et SHA canoniques. Les chemins historiques des étapes d’auteur
restent une provenance, jamais une dépendance du gate courant. Un réexport
depuis une copie du dépôt placée sous un autre chemin doit rester identique.
