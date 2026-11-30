# Whole-game06 — personnages, matières et provenance

Profil réel `whole-game-06-regional-standard01`, mode **Standard simple**, deux cartes512 par acteur, quatre au total (**135764 octets**). Peau/tissu/cheveux/sclère/iris : MeshStandardMaterial ; pupille : MeshBasicMaterial ; cornée : MeshPhongMaterial. Aucun atlas normal/roughness/textile ni rampe Toon active. Le corps, les tissus et les cheveux gardent une rugosité scalaire ; la peau et les cheveux reçoivent les vraies lumières et l’IBL existant. Une micro-pigmentation RGB8 normalisée et un canal de rugosité R8≤5Ko par tête est calculée une seule fois sur les vraies positions/landmarks finaux de la tête, après sculpt : joues/nez/lèvres légèrement plus chauds, cou/arrière exactement neutres et corps sans vertexColors. Son vrai SHA de données et le SHA source sont relevés dans le ledger, ~13.5Ko par tête, en remplacement de l’ancien RGB Float32. La rugosité régionale est réellement consommée par Standard après roughnessmap ; aucun code position/normale ne change, le corps garde sa rugosité scalaire. Les8photographies3D natives et les hooks compilés sont reliés par empreintes au code réellement testé. Il n’y a ni warp, ni atlas additionnel, ni calcul par frame. Le helper est inclus dans l’identity graph et dans les empreintes de code. Le hook des normales posées des vêtements reste après skinning et avant normalMatrix. Les iris64 sont procéduraux sans reflets blancs peints ; le reflet vivant reste sobre.

|Carte|Dimensions|Octets|SHA-256|
|---|---:|---:|---|
| `marc-face-color.webp` |512×512|2280| `41bfbe2b645945db151d2270273210b950e27eb487c604d310412c26ae16d34e` |
| `marc-hair.webp` |512×512|113748| `3ecf0298fdcc0e132e597c82f55e6cb0c71272eb5cb0217c74c6aa52e31dc0a2` |
| `claire-face-color.webp` |512×512|1440| `230ce42f625b8b5829c27eaed7edd69e38793eda87147e1fd4a614f605f2f2b7` |
| `claire-hair.webp` |512×512|18296| `df3ae4b6631e4a7c9979b237ba9a2305d65eac838498c51970b7ed0c8f70b4d3` |

Les empreintes actuelles de tous les modules, masters FULL/HEAD et types réellement instanciés en Node sont dans `public/textures/characters/atlas-provenance.json`. Masters : Marc `dfcc818248a73381b74c16432d83f26b95229eaa672049bb103ec67b97bc0dbf`, Claire `6b06015f9d61dfedaefc6f7f3b9c3a55fbf61cde4a6e86f0fb2b67b180b294a6`. Les packs FULL et HEAD pointent chacun vers ces vrais fichiers ; le recorder refuse toute divergence. Ce sont des dérivés MakeHuman CC0 éditables, pas des scans humains ni des modèles générés depuis les illustrations d’accueil.

## Portée de la preuve de compilation

La preuve native ci-dessous porte uniquement sur le code matériau identique et le même layoutR8, sous les anciens masters capturés {"marc": "5553434231ff7e4d6ceed58c93884563e4ce08708b8326ab1a782fd56ed08726", "claire": "ee85efbb2567c189d9d7586f092b45551ccf35bcbb61701195eb6d02b208a205"}. Elle ne montre pas la géométrie courante ni ses nouvelles valeursGPU : currentGeometryNativeObserved=false. Les RGB/R8 courants sont reconstruits et hashés enCPU depuis les vrais masters ci-dessus. Cette ancienne preuve ne juge pas la beauté actuelle ; voir la preuve Source03 distincte et bornée ci-dessous.

## Reproduction des images inchangées

```sh
python tools/bake_toon_character_maps.py --repo-root "$PWD" --output-dir /tmp/wholegame06-four512-replay
python tools/record_whole_game_character_provenance.py --repo-root "$PWD" --output-dir /tmp/wholegame06-provenance-final --config art/characters/whole-game-06/provenance-config.json --expected-masters art/characters/whole-game-06/expected-masters.json --repro-dir /tmp/wholegame06-four512-replay --native-proof art/characters/whole-game-06/review/studio03-review.json --native-study art/characters/whole-game-06/review/studio03-prepared.json
```

Le nom historique du bake est conservé car les quatre fichiers d’images n’ont pas changé. La recette filtre le visage RGB et les cheveux RGBa prémultipliés en Lanczos512, revient en RGBA droit puis encode WebP96/94 method6. Les versions exactes sont dans le reçu. La couverture alpha est rééchantillonnée depuis1024, pas identique à l’original. Les dix images PBR source restent sous `art/characters/toon-light-04/inputs/maps/` ; les six non utilisées sont hors public.

## Histoire, licence et limites

Les précédents ledgers Sunny05 sont archivés **octet pour octet**, hors public, sous `art/characters/whole-game-06/inputs/provenance/sunny05/`. Les anciens reçus/captures/docs ne sont ni réécrits ni transférés comme acceptation du nouveau rendu. Les quatre images conservent leur provenance CC0 de données3D ; le code Three r160 reste MIT et le code projet n’est pas déclaré CC0 par ce ledger.

Les illustrations d’accueil sont des œuvres2D originales générées par OpenAI, inchangées et régies séparément par `public/licenses/character-portraits.json` : **elles ne sont pas CC0**, ni des photographies/preuves d’identité du modèle3D.

Aucun atlas, maillage, passe écran, cible ou générateur PMREM acteur ajouté. Le stockage nominal RGBA8+mips des seuls quatre512 est ~5,33MiB ; ce n’est pas la VRAM réelle. Par rapport au Standard Sunny05, ce candidat ajoute un attribut R8 et un varying scalaire ; aucune baisse de coût/FPS n’est inférée. Ce document certifie une cohérence de provenance/reproduction ; beauté, compilation GPU, gameplay et latence exigent les rapports natifs séparés de Root.

## Preuve native actuelle Source03 — deux scènes au soleil

Le nouveau témoin distinct `art/characters/whole-game-06/review/source03-current-native-witness.json` relie les vrais masters/FULL/HEAD Source03, les quatre codes Mat06, les SHA du bundle rendu, les images et les attributs RGB/R8 réellement observés. Marc/Marina et Claire/Airshow ont chacun deux images à géométrie, pose, caméra, horloge et lumière identiques ; le contrôle Sunny05 reste explicitement un contrôleQA, sans faux ancien profil. Le vrai programmeGL consomme R8 enMat06 (location4) et non dans le contrôle ancien (−1). Le SHA R8 de la géométrie réelle correspond aux données canoniques. Les octets GPU ne sont pas relus directement.

Root a vu la disparition du double pli externe aigu Source02, les yeux/nez/lèvres/cheveux restant conservés : KEEP **stylisé et borné**, aucune paritéAAA. Cette preuve couvre deux photographies statiques téléphone sous soleil réel, pas les routes, l’animation, les autres lumières ou le FPS physique. L’ancien témoin studio material-code-only conserve tous ses champs Source02 et sa portée ; il n’est ni renommé ni falsifié. L’identité présente avant le rafraîchissement final de Root est archivée séparément. Aucun shader, matériau, texture, passe ou forme n’a changé lors de cet ajout.
