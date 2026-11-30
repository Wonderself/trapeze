# Sun07 — personnages et provenance

Les maîtres Blender, les packs FULL/HEAD et les attributs courants sont vérifiés ensemble. Les silhouettes restent stylisées ; les retouches portent sur la bouche, le bas du visage, la gorge et les masses de cheveux. Les anciennes preuves Source03 restent historiques.

|Personnage|SHA du maître courant|RGB8 octets|R8 octets|
|---|---|---:|---:|
|marc|`8933415183301449219b79fef95a5d7fc78baa059b2be24f39518c4ebd1da1d6`|13494|4498|
|claire|`8e6b7f4dbe10d825b522c5936baa48191e93059a9e1a6c565ee2a54560262194`|13644|4548|

Profil `sun-07-coherent-standard-b01` : peau, cheveux, tissu, iris et sclère Standard ; pupille Basic et cornée Phong. Les vraies classes et paramètres instanciés sont dans `art/characters/sun-07/current-render-manifest.json`. Deux cartes512 par acteur, quatre au total : **135764 octets**, conservées exactement. Aucune carte de relief, pores ou textile ajoutée ; aucun PMREM acteur, renderer ou passe écran supplémentaire. La réponse régionale R8 reste calculée une seule fois depuis les vraies positions après sculpt, avec cou/arrière neutres.

## Portée native

Statut : **CURRENT_NATIVE_BUFFERS_AND_COMPILED_HOOK_OBSERVED**. Both loaded native actors expose the exact current CPU geometry RGB/R8 bytes and their real compiled Standard hook. This observes native buffers/hook state, not GPU byte readback, beauty, hardware FPS or full-route acceptance.

La qualité des visages, des coiffures, des mouvements et des fonds demande les captures et la décision artistique distinctes de Root. Les contrôles ci-dessus ne mesurent ni le plaisir humain, ni le FPS d’un téléphone physique, ni sa mémoire GPU.

## Portraits et histoire

Native game model stills and their exact v3 capture/render/model identities are recorded separately; former OpenAI-generated illustrations remain separate original art, never CC0 relabelled. L’accueil conserve quatre images statiques320/640 et n’exécute pas le moteur ou un renderer pour les afficher. Le build de capture peut différer du build intégrant ces fichiers ; l’identité du modèle doit correspondre exactement. Les anciens ledgers et la licence des illustrations sont archivés depuis le commit `35fa2fb6303d80dbb9f879f930a4b215e84cc0b6` sous `art/characters/sun-07/history/whole-game-06/`, sans modification de leurs octets. Les sources3D MakeHuman restent CC0 ; Three r160 reste MIT ; ce document ne réattribue aucune licence au code ni aux anciennes illustrations.

## Reproduction

```sh
python tools/record_sun07_character_provenance.py --repo-root "$PWD" --expected-masters art/characters/sun-07/expected-masters.json --out /tmp/sun07-provenance-fresh
```

Ajouter `--native-report /chemin/rapport-natif-PASS.json` pour vérifier les observations natives des deux acteurs. Sans cette option, le témoin courant est explicitement absent ; aucune capture antérieure n’est réutilisée comme validation. Le recorder refuse tout écart de maîtres/FULL/HEAD, de cartes, de classes, de budgets ou de données RGB/R8 observées.
