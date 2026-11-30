# Sunny05 Source02 — seule correction après la première vue native

Candidat extérieur, **revue artistique Root encore requise**. Source01 reste un témoin non retenu de la première vue : sillons/bourrelets péribuccaux trop marqués. Source02 ne réapplique pas le premier warp ; elle ouvre Source01 et corrige seulement sa surface faciale et les courbes des cheveux.

Recette source portable :

1. Entrées198a034 immuables sous`inputs/sculpt/{char}/source.blend`, sidecars/manifest/fixture conservés dans`inputs`.
2. `author_natural_child_heads.py` → mastersSource01 dans`source`. Optique authored1.08, quatrekeys cohérents, sourire moins forcé et premiers volumescheveux.
3. `author_surface_fairing_02.py` → mastersSource02 dans`source-02`. Fairing péribuccal/joue/menton **18passes, pas.24**, avec frontière fixe et protection de la vraie ligne étroite des lèvres. Le même déplacement structurel est ajouté àBasis et aux4cibles absolues ; aucun changement d’aperture, de globe ou deBlink danscetteétape.

Le cou réparé, les points d’orbite/paupières et le contour externe horszone restent exacts. Aucun nouveau gonflement nasal. Les cheveux de Marc gagnent une ligne frontale moins rectiligne et deux masses douces balayées ; Claire garde sa longueur **Y exactement**, avec courbesX/Z légères, mêmeBasis/Wind/UV. Le blond et la brillance relèvent de la matière Cinematic, pas de cette géométrie.

Paires FULL fraîches : `export-{marc,claire}-02/fresh-pair.json`, fusion réelle sous`consumer-02/game3d/src/data/{human-sport,human-sculpt}.json`. Aucun JSON n’est réparé par remplacement de hash. `candidate-manifest-02.json` liste les vraisSHA et liens source. Les corps, habits, mains, bind21, proxy15, masse et paumes sont inchangés.

`source-qa-02` contient les maps nouveauSHA produites après ouverture des vrais anciens/nouveaux masters (zéro vertexcorps/top/bottom modifié), le binding de normales TOP dérivé du mergedpack, et la fixture `child-forearm-bind.json` fraîche. Le receipt vérifie les24contours et les six attributs géométriques de chaque corps/vêtement identiques à198a034 ; aucune nouvelle matrice de pose n’est transformée en vérité attendue.

Preuves : `consumer-proof-02.json`, `lids-proof-02.json`, test actuel `face-detail.mjs`, `surface-shape-diagnostic-02.json` (aucun triangle retourné ou dégénéré). Ces preuves ne signifient pas que le visage est beau : seul le nouveau rendu natif montrera si le bourrelet est corrigé.

Même topologie, mêmes quantités de sommets/triangles/morphs/drawcalls et aucune texture ajoutée par ce travail. Les calculs de fairing et de flow sont uniquement des opérations d’auteur Blender horsligne. Aucune édition canonique/produit ni navigateur/GPU n’a été utilisé par cet agent.
