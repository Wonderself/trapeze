# Trapeze Stars — étude indépendante de couleur et lumière

30 novembre 2026 · référence initiale `f640ba3` · propriétaire : couleur/mondes.

## Statut et portes

Cette fiche accompagne la vague 0 du méga-prompt dix vagues. Elle constitue une
recherche indépendante, pas la vague 6 exécutée. Aucun fichier runtime, asset
public, build, navigateur ou GPU n’a été modifié ou lancé pour cette étude.
L’intégrateur possède seul les captures. La production et l’intégration des
mondes attendent la porte 5, puis les comparaisons de la vague 6.

Le nouveau mandat remplace la direction historique « Regatta heure bleue » de
CLAUDE.md : Regatta doit devenir un archipel maritime de JOUR lumineux, sans
repeindre son basalte en calcaire. L’accueil demeure une image fixe du vrai jeu,
avec seuls les oiseaux mobiles, sans renderer ni import du moteur avant PLAY.

## Diagnostic documenté

Images natives déjà ouvertes : cinema Marc/Claire des trois lieux, portraits,
showcase Marc frame0144 et Claire frame0082, public-offline ready/catch et les
trois posters actuels. Les constats suivants sont visuels, pas des verdicts CPU.

- Marina : ciel orange dominant ; façades brun/kaki, palmiers olive et héros
  sombre. Le problème n’est pas corrigé par une hausse globale d’exposition.
- Airshow : valeurs déjà claires mais ensemble gris laiteux ; le brouillard
  efface les plans et la texture rocheuse monopolise le contraste fin.
- Regatta : ciel/eau/roche/supports trop proches en bleu-gris sombre ; peu de
  surfaces chaudes et claires. Son identité géométrique est toutefois réelle.
- Peaux : Claire paraît parfois cendrée ; Marc perd ses volumes contre son polo
  sombre. Contrôler les deux personnes dans chaque lumière, sans repeindre leur
  carnation pour compenser une IBL colorée.

## Direction et palettes

Références sRGB d’auteur, pas pixels finaux ni valeurs HDR à copier dans le ciel.
Évaluer les grandes masses avant les petits accents et préserver leurs volumes.

| Lieu | Dominantes | Matières et végétation | Accents rares |
|---|---|---|---|
| Marina, Riviera ensoleillée | turquoise #279DAA, faible profondeur #64CFC6, ciel bleu #80C5EB | ivoire #EAD9B5, abricot #E7A27C, sauge #91B9A4, bois miel #AF8155, feuilles #598A47 | corail #E87365, jaune #F0C86C, terre cuite #CD795F |
| Airshow, lagon karstique | jade #329E92, bord #75CBB2, ciel #A9D7E9 | calcaire #D9D0AF, humide #7F9284, forêt #326D47, feuilles #58A35D | pousses #A1BE66, abricot #E6A060, cascade #D8EAE1 |
| Regatta, journée maritime | océan #287AA8, bord #45AEBC, ciel #7EBAE2 | basalte #465D70, cassures #778894, roche humide #2E4656 | voiles #F0E4C8, coques #DF795E, jaune #E9BE53 |

Conserver Marina horizontale et habitée ; Airshow vertical, enveloppant et
végétalisé sur ses replats ; Regatta ouvert, discontinu, dominé par eau et voiles.
Les accents occupent peu de surface. Aucun filtre de saturation général, voile
blanc ou bloom ne doit porter seul le changement.

## Chaîne réelle à modifier

Le ciel affiché utilise `uPanoramaMix=1` : les champs skyTop/zenith du profil ne
remplacent pas le panorama RGBM. `build_environment_atmospheres.py` adapte le
master HDR linéaire, produit le RGBM 2048×1024 et son HDR512 d’IBL par moyenne
exacte 4×4. La même orientation nourrit la key et le panorama de l’eau.

Conserver ce contrat : pas de sRGB ou ACES dans le RGBM/HDR, alpha multiplicateur
exact, pas de prémultiplication, range explicite et orientation commune. Les PNG
CPU ACES de l’étude sont des références de lecture ; ils ne sont jamais des
textures runtime. L’approximation CPU ACES n’est pas une preuve du rendu Three.

Changer le master, l’adaptation et le range ensemble dans le générateur, puis
régénérer provenance et `environment-assets.json` après la porte 5. Ne pas écrire
à la main des hashes ou noms de fichiers générés. Garder ACES et les expositions
renderer initiales 1.03 / 1.03 / 1.08 pour les premiers A/B.

## Sources officielles de l’étude

Sources stockées hors dépôt dans
`/workspace/trapeze-art-sources/bright-daylight-2k/`. Manifest, vrais octets HDR,
pages HTML officielles et page licence sont conservés dans ce dossier.
L’API Poly Haven a retourné 403 ; les pages publiques et URL de téléchargement
officielles ont fonctionné. Les pages des assets déclarent CC0 1.0.

| Usage proposé | Master 2k | SHA-256 réel | Auteur |
|---|---|---|---|
| Marina | kloofendal_48d_partly_cloudy_puresky | 5244534e9cf5b606f2ff513aa00ddb161b0a4826ffd88a0d3bd03ac29247d198 | Greg Zaal, Jarod Guest |
| Regatta | kloofendal_43d_clear_puresky | 462a3cc63bfcd9fe0299137a0f33f4ade84e237f4cb6115fe46f5ab400693fe6 | Greg Zaal |
| Piste secondaire non retenue | kloppenheim_06_puresky | 99451201586489ef3288c97bfac2a2ac232a5491c51a1faf0ec8ea39f3ccd533 | Greg Zaal, Jarod Guest |

Pages :
[Marina](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky),
[Regatta](https://polyhaven.com/a/kloofendal_43d_clear_puresky),
[licence](https://polyhaven.com/license).
Les URL directes exactes et tailles sont dans `source-manifest.json`.
Airshow garde sa source CC0 déjà épinglée `kloofendal_misty_morning_puresky`,
SHA a59683cd08861fb18d69ee8f3938f50ec81c6feda5381e8b8576f340d5a25bb1.

Le premier patch02 réutilisait kloppenheim_07 pour Marina/Regatta : **non retenu**.
Sa relecture CPU montre un ciel couvert sombre et des points stellaires. Retirer
le gain bleu ne prouve pas une journée lumineuse. Ce témoin reste conservé,
avec ses sorties CPU ; ne pas le confondre avec le candidat aux nouvelles sources.
Kloppenheim06 est plus clair mais son soleil très bas est moins adapté à Regatta
JOUR que le master43d. Ne pas promouvoir une piste seulement parce qu’elle est
déjà disponible localement.

Les nouveaux masters contiennent un soleil de très forte radiance : après le
gain proposé, pics d’environ 55k / 72k. Un RGBM32 perd environ 50 / 56 % de
l’énergie intégrée si ces pics sont simplement écrêtés ; conserver ce soleil
intact dans le PMREM rendrait les deux dérivés incohérents. Une faible erreur
ACES d’affichage ne permet pas de cacher cette perte énergétique.

Le patch02b applique donc une **transformation d’authoring solaire explicite**,
avant de produire le ciel ET l’IBL : identité jusqu’au maximum RGB 8 ; au-dessus,
épaule exponentielle monotone vers 16, par un scalaire qui conserve les rapports
RGB. Ce n’est pas une courbe sRGB/ACES. La majorité du ciel et des nuages garde
ses valeurs. La key directionnelle auteur porte ensuite le soleil direct, avec
une intensité bornée, plutôt qu’un soleil énorme compté dans tous les termes.

Le rapport `daylight-softcap-quantization.json` sépare l’énergie de la source
retirée volontairement par cette transformation, sa fraction de pixels affectés,
et l’erreur du codec mesurée contre la radiance **déjà transformée**. Les deux
références ne sont jamais mélangées. RGBM16/32 sont comparés ; alpha exact,
absence d’écrêtage résiduel, erreur ACES et dérive du HDR512 sont contrôlés CPU.
Les presets de lumière restent des propositions à valider sur peau et eau.

Résultats CPU effectivement obtenus avec RGBM16 :

| Candidat | Pixels transformés | Énergie source retirée, pondérée en angle solide | Écrêtage codec | RMSE ACES codec | RGBM / HDR512 |
|---|---:|---:|---:|---:|---:|
| Marina48d | 0.0804 % | 50.80 % | 0 pixel | .00316 | 451986 / 377486 octets |
| Regatta43d | 0.0140 % | 56.49 % | 0 pixel | .00234 | 230642 / 317216 octets |

Le canal alpha RGBM est exact dans les deux cas. Dérive moyenne de Y du codage
RGBE512 : -.383 % / -.412 %, données finies. Le range32 réduit les octets WebP
mais augmente légèrement l’erreur de ces deux cas ; range16 est retenu pour le
prototype borné. Les pics exclus de l’énergie ambiante sont bien une décision
artistique déclarée ; ce n’est pas une fidélité radiométrique revendiquée.
J’ai ouvert les deux vrais PNG CPU2k résultants : Marina montre des nuages de
beau temps et beaucoup de bleu, Regatta un ciel diurne plus dégagé et moins
nuageux. Ces sources distinctes conviennent à l’essai natif, sans le valider.

## Textures sombres et surfaces

Mesures sur albedos actuels après décodage sRGB, avant tout éclairage : médiane
Y stucco .256, pierre côtière .086, bois .117. Ces textures sont multipliées par
les couleurs de matériaux : une pierre .086 multipliée par un ivoire ne devient
pas une façade ivoire claire. Le bois brun source multiplié par un autre brun
additionne aussi les deux choix de couleur.

L’étude propose des textures d’intensité neutre, non émissives, gardant le grain
et une variation limitée ; la couleur vient ensuite du matériau une seule fois.
Médianes proposées : stucco .76, pierre .68, bois .44, avant multiplication.
Ce sont des **candidats matériau**, pas des albedos physiques acceptés partout.
Conserver les joints, zones humides et contrastes structuraux ; ne pas blanchir
uniformément une pierre qui doit rester sombre. Les normales et ARM restent des
données inchangées. Le rapport conserve sources, hashes, octets et percentiles.

Pour les roches, le patch03 propose de réduire le contraste d’albedo de rock06,
viser une médiane calcaire .42 et conserver un basalte .11. Il conserve une
variation de pigment bornée, distincte de la lumière, sans nouveaux fichiers
de données. NormalScale proposé .32 Airshow / .38 Regatta contre .58 / .64 :
à isoler en sous-comparaison si le résultat change trop la matière. Les CC0
rock06/rock3 et leurs sources/hash restent ceux de la provenance existante.

## Feuillage : cause et prototype géométrique

`jungleCanopy` construit actuellement six branches portant chacune trois
feuilles de 2.4–3.1 m : dix-huit grandes lames, silhouette peu ramifiée. `plant`
peut aussi empiler des feuilles au même point sans branches intermédiaires.
Ce défaut de construction ne se résout pas par le vert du matériau.

Le patch04 est un premier prototype limité aux cinq canopées Airshow : deux
rameaux par branche, trois feuilles attachées par rameau, feuilles .82–1.16 m
avec largeur .21–.32 m et courbure réduite. Même matériau opaque partagé, mêmes
zones de batching ; aucune nouvelle texture alpha, passe ou simulation.
Il ne traite pas encore les autres plants, les racines ou l’accroche aux replats.
Leur refonte complète attend les portes 5/6 ; vérifier les points d’implantation
sur la géométrie réelle et le volume de la canopée depuis la caméra jouée.

## Patchs de recherche et ordre de comparaison

Tous les fichiers ci-dessous sont dans
`/workspace/trapeze-evidence/bright-human/color-studies/`, **non appliqués**.
Leur base est le code f640ba3 ; refaire `git apply --check` après les évolutions
des vagues humaines. Ne pas les appliquer automatiquement en série.

| Patch | Famille et dépendance | Consommateur |
|---|---|---|
| 01-palette-only.patch | profils eau et couleurs de matériaux ; base initiale | premier A/B, mêmes textures/lumières |
| 02-daylight-pair-and-lighting.patch | ancien témoin source07 partagée ; REJETÉ | conserver seulement comme recherche |
| 02b-new-daylight-sources.patch | nouveaux masters diurnes, paires RGBM/HDR, profils lumière ; sur palette01 | A/B lumière après palette figée |
| 03-geology-material-only.patch | génération albedo + force normale ; indépendant des formes | A/B matière, lumière acceptée figée |
| 04-canopy-geometry-only.patch | canopées Airshow ; sur biome palette01 | A/B forme, matière/lumière figées |
| 05-coast-neutral-albedo-attachment.patch | remplace trois albedos par les études neutres ; sur biome palette01 | après copie explicite et provenance réconciliée |

Les patchs04 et05 touchent le même fichier, mais des régions différentes.
Les études WebP neutres ne sont pas déjà présentes dans public ; copier leurs
trois vrais fichiers et écrire la provenance est un préalable au patch05.
La production finale doit intégrer ce dérivé dans un outil d’authoring possédé,
pas dépendre de fichiers temporaires d’une session.

Après porte5, l’intégrateur réalise seul :

1. A0 contre A1 : palette01 uniquement ; mêmes textures, masters, exposition,
   géométrie, caméra/FOV, viewport, DPR, preset, seed, pose et temps exacts.
2. A1 contre B : lumière02b uniquement ; chaque paire garde exposition et formes
   identiques. Nouveau ciel et IBL ont la même adaptation/orientation.
3. B contre C : albedos, puis force normale séparément ; mêmes lumières/poses.
4. C contre D : canopée seule ; regarder forme et implantation, pas juste vert.
5. Comparer Marc et Claire, trois lieux, suspension et pose déformante, portrait
   et paysage, plein cadre et crops peau/torse/matière. Relire aussi en désaturé.

Toute compensation finale d’exposition est documentée et accompagnée d’une
version à exposition commune. Le profil équilibré sans bloom doit porter le
même choix visuel ; ne pas accepter une direction qui dépend du preset high.

## Coût prévisionnel, mesures et rejets

- Palette/lumière : zéro nouvelle passe ou draw call. Les nouvelles sources
  remplacent les RGBM2k et HDR512 ; même taille GPU nominale, octets WebP à mesurer.
  L’encodage CPU proposé pèse 829472 octets pour la paire Marina et 547858 pour
  Regatta, contre 959769 / 576172 actuellement : environ 159 ko de moins au total.
- Matériaux : trois albedos remplacés à dimensions identiques, pas trois cartes
  supplémentaires résidentes ; normales/ORM partagées comme avant.
- Canopées : environ +4.7k triangles pour cinq exemplaires, sans matériau nouveau.
  Estimation analytique, pas mesure de frame time. Le batching par zone doit être
  confirmé après intégration et la silhouette doit justifier ces triangles.
- Aucun FPS mobile n’a été mesuré. CPU, SwiftShader et film déterministe ne sont
  pas des mesures de téléphone. L’intégrateur vérifie p95/p99 de frame time,
  compilation, décodage, octets et résidence sur matériel identifié si disponible.

Mesures couleur sur masques séparés ciel/décor/personne/peau : percentiles Y après
décodage sRGB, pixels très sombres, écrêtage par canal, distribution OKLCH, gris
de contrôle et contraste local peau/cheveux/tenue/fond. Sur PNG, Y est relative
à l’affichage, distincte de la radiance HDR. Les statistiques diagnostiquent ;
elles ne remplacent pas le jugement visuel ni ne créent une note de beauté.

Rejeter : voile blanc, ciel écrêté sans justification solaire localisée, peau
cendrée/orange/verte/bleue, saturation uniforme, héros toujours absorbé par son
fond, Regatta encore nocturne, basalte devenu craie, trois mondes confondables,
posters plus flatteurs que le vrai jeu ou accueil animé hors oiseaux.

## Livrables et limites

Scripts CPU reproductibles : `prepare_studies.py`, `check_daylight_sources.py`,
`prepare_daylight_softcap.py`. Ne pas régénérer le runtime pendant les vagues0–5.
Rapports : `surface-study-report.json`, `daylight-study-report.json` (ancien
candidat non retenu), `new-daylight-quantization.json` (écrêtage rejeté des
nouvelles sources), `daylight-softcap-quantization.json` (transformation solaire
commune, énergie retirée et erreurs de codec séparées).
Les PNG portant CPU/ACES sont des panoramas d’étude, pas des captures natives.
Leurs couleurs ne valident ni l’eau, ni la peau, ni le rendu final du jeu.

La recherche s’arrête à cette fiche et aux propositions hors dépôt. Attendre
la porte5 et l’attribution de la vague6 avant toute modification runtime.

Commande de génération à exécuter seulement après application du patch02b et
attribution de la vague6, dans la copie de candidat possédée par l’intégrateur :

```sh
python tools/build_environment_atmospheres.py --source-dir /workspace/trapeze-art-sources/bright-daylight-2k --evidence-dir /workspace/trapeze-evidence/bright-human/color-studies/native-candidate-authoring
```

Le dossier source comprend les deux nouveaux masters vérifiés et un lien vers
le master Airshow inchangé. Cette commande n’a pas été exécutée pendant l’étude.
Elle écrit les dérivés runtime et ne doit donc pas être lancée en avance.
