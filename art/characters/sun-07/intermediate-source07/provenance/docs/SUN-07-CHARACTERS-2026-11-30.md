# Sun07 — personnages et provenance

Les maîtres Blender, les packs FULL/HEAD et les attributs courants sont vérifiés ensemble. Les silhouettes restent stylisées ; les retouches portent sur la bouche, le bas du visage, la gorge et les masses de cheveux. Les anciennes preuves Source03 restent historiques.

|Personnage|SHA du maître courant|RGB8 octets|R8 octets|
|---|---|---:|---:|
|marc|`0c2afc19da59786287873387a4afd7da02f3b64f479ff205ff06c8bf88ad4615`|13494|4498|
|claire|`8acd5165b9a8a437c07347554cf15a9c708ace2b003cba272eafe9ff8cbb2d03`|13644|4548|

Profil `sun-07-coherent-standard-b01` : peau, cheveux, tissu, iris et sclère Standard ; pupille Basic et cornée Phong. Les vraies classes et paramètres instanciés sont dans `art/characters/sun-07/current-render-manifest.json`. Deux cartes512 par acteur, quatre au total : **135764 octets**, conservées exactement. Aucune carte de relief, pores ou textile ajoutée ; aucun PMREM acteur, renderer ou passe écran supplémentaire. La réponse régionale R8 reste calculée une seule fois depuis les vraies positions après sculpt, avec cou/arrière neutres.

## Portée native

Statut : **CURRENT_NATIVE_NOT_OBSERVED**. Current CPU sources/attributes are verified below. Whole06 native shader/Source03 witnesses remain historical only; no current native compilation, beauty, route or performance acceptance transferred.

La qualité des visages, des coiffures, des mouvements et des fonds demande les captures et la décision artistique distinctes de Root. Les contrôles ci-dessus ne mesurent ni le plaisir humain, ni le FPS d’un téléphone physique, ni sa mémoire GPU.

## Portraits et histoire

Old illustrated menu still installed in this intermediate build. Portrait promotion and native model correspondence remain pending. L’accueil conserve quatre images statiques320/640 et n’exécute pas le moteur ou un renderer pour les afficher. Le build de capture peut différer du build intégrant ces fichiers ; l’identité du modèle doit correspondre exactement. Les anciens ledgers et la licence des illustrations sont archivés depuis le commit `35fa2fb6303d80dbb9f879f930a4b215e84cc0b6` sous `art/characters/sun-07/history/whole-game-06/`, sans modification de leurs octets. Les sources3D MakeHuman restent CC0 ; Three r160 reste MIT ; ce document ne réattribue aucune licence au code ni aux anciennes illustrations.

## Reproduction

```sh
python tools/record_sun07_character_provenance.py --repo-root "$PWD" --expected-masters art/characters/sun-07/expected-masters.json --out /tmp/sun07-provenance-fresh
```

Ajouter `--native-report /chemin/rapport-natif-PASS.json` pour vérifier les observations natives des deux acteurs. Sans cette option, le témoin courant est explicitement absent ; aucune capture antérieure n’est réutilisée comme validation. Le recorder refuse tout écart de maîtres/FULL/HEAD, de cartes, de classes, de budgets ou de données RGB/R8 observées.
