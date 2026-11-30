# Promotion reproductible Source02 — commandes ROOT

Source02 a été retenu sur la vue native03 par Root. Les preuves ci-dessous ne remplacent pas les films du jeu. Cette fiche et son archiveur ne modifient rien sans invocation explicite ; l’archiveur ne touche jamais les canoniques ni les JSON runtime.

## Entrées et source d’auteur

Les originaux05b doivent rester sous `art/characters/toon-light-04/inputs/sculpt/{marc,claire}/source.blend`, SHA Marc `92398991d9e6a88072efaa1df63c6c9153fd7420b12457a1f53e52a6ed7e4bf3`, Claire `899c97e4d54d31ac2625533dfd64f9a782eb3b4305f520087d99f7615b0df851`. Le manifeste/sidecars05b historiques sont conservés dans ce même arbre inputs.

Recette : `author_toon_heads.py` appliqué UNE FOIS au05b → Source01. Puis `author_friendly_face_02.py` appliqué UNE FOIS au01 → Source02. Pas de réapplication globale sur Source02. La première opération arrondit les plans, agrandit cohérentement l’optique1.15 et allonge le bob de Claire. La seconde est un correctif local sourire/paupières, ne déplaçant aucun cheveu, corps, vêtement, poids ou os.

ValeursSource02 : ouverture Basis +32%Y/+10%X ; cible Blink fermée sans cette ouverture ; mêmes déplacements d’ouverture ajoutés à Expression/Effort/Relief pour conserver leurs deltas relatifs. Les quatre cibles reçoivent le même déplacement structurel. Les vrais coins de bouche proviennent des rayons CPU sur les pixels/caméras de review-renders-02 : Marc≈x±.071,Y−.064/−.067 ; Claire≈±.059,Y−.059. Hausses finales réellement interpolées sur les triangles : Marc .01773/.01790raw, Claire .01553/.01596raw. Aucune modification du compilateur ne contourne les morphs.

Masters02 retenus :
- `source-02/marc-toon-head-02.blend` SHA `89326fbaebfcda12d6db130062d43d0446d0423018d724dbb3bdccf9ef3d8d2c`.
- `source-02/claire-toon-head-02.blend` SHA `22749b3dc54ea343b4aa90bf1352011c184579387389ec21cc6a5c016c657ace`.

## Archivage et installation

```sh
cd /workspace/trapeze
python /workspace/trapeze-evidence/toon-light-04/characters/archive_authoring_02.py --repo /workspace/trapeze --apply
```

Après vérification du backup05b et du KEEP Root, copier UNIQUEMENT les vrais masters02 (si Root l’a déjà fait, ne pas les régénérer avant l’export) :

```sh
cp /workspace/trapeze-evidence/toon-light-04/characters/source-02/marc-toon-head-02.blend art/characters/sculpt/marc/source.blend
cp /workspace/trapeze-evidence/toon-light-04/characters/source-02/claire-toon-head-02.blend art/characters/sculpt/claire/source.blend
cp /workspace/trapeze-evidence/toon-light-04/characters-source-qa-02/maps/marc/marc-top-fit-map.json art/characters/sculpt/marc/top-fit-map.json
cp /workspace/trapeze-evidence/toon-light-04/characters-source-qa-02/maps/marc/marc-bottom-fit-map.json art/characters/sculpt/marc/bottom-fit-map.json
cp /workspace/trapeze-evidence/toon-light-04/characters-source-qa-02/maps/claire/claire-top-fit-map.json art/characters/sculpt/claire/top-fit-map.json
cp /workspace/trapeze-evidence/toon-light-04/characters-source-qa-02/maps/claire/claire-bottom-fit-map.json art/characters/sculpt/claire/bottom-fit-map.json
```

Les quatre petits hunks `authored-eye-scale.patch` doivent être intégrés ensemble AVANT le rendu/les exports : exportcustomprop→compile→loader→player. Ne pas les réappliquer s’ils sont déjà intégrés. Historique sanschamp=1.0, Source02=1.15. Aucun changement de seuil de fermeture.

## Deux exports FULL frais depuis canoniques

Utiliser un dossier de sortie neuf ; le pipeline refuse de réécrire un export existant. Root a déjà lancé ses deux exports : garder leurs vrais dossiers et remplacer seulement les noms ci-dessous si nécessaire.

```sh
node tools/bright_human_full_pipeline.mjs art/characters/sculpt/marc/source.blend --output-dir=/workspace/trapeze-evidence/toon-light-04/canonical-source02-export-marc
node tools/bright_human_full_pipeline.mjs art/characters/sculpt/claire/source.blend --output-dir=/workspace/trapeze-evidence/toon-light-04/canonical-source02-export-claire
node tools/bright_human_full_merge.mjs /workspace/trapeze-evidence/toon-light-04/canonical-source02-export-marc/human-sport.json /workspace/trapeze-evidence/toon-light-04/canonical-source02-export-claire/human-sport.json --output=game3d/src/data/human-sport.json
node tools/bright_human_merge.mjs /workspace/trapeze-evidence/toon-light-04/canonical-source02-export-marc/head-sculpt.json /workspace/trapeze-evidence/toon-light-04/canonical-source02-export-claire/head-sculpt.json --output=game3d/src/data/human-sculpt.json
cp /workspace/trapeze-evidence/toon-light-04/characters-source-qa-02/posed-garment-normal-groups.json game3d/src/data/posed-garment-normal-groups.json
```

Aucun JSON d’asset candidat n’est simplement recopié ou réparé par remplacement de SHA. Les deux paires fraîches vérifient que leurs sources n’ont pas changé. Les maps ont été validées dans Blender sur les nouveaux vrais masters et le binding TOP est exact : SHA `d93d05eac11ca082e48c271277d3fec446ccb30f2a1cdf0948e1190e9331354d`.

Mettre à jour les entrées fichiers/SHA/bytes/sidecars du manifeste canonique `art/characters/sculpt/manifest.json` avec les vrais masters ci-dessus ; conserver l’ancienne acceptation05b dans inputs. Documenter la nouvelle recette et l’acceptation statique03 ; les films natifs restent un gate distinct, sans reprendre automatiquement l’ancienne acceptation de gameplay.

## Gates du consommateur canonique

```sh
node tools/bright_human_full_verify.mjs game3d/src/data/human-sport.json game3d/src/data/human-sculpt.json --require-render-rig=21 --require-casting --require-source-files --report=/workspace/trapeze-evidence/toon-light-04/canonical-source02-verify.json
node tools/bright_lid_checks.mjs --character=all --report=/workspace/trapeze-evidence/toon-light-04/canonical-source02-lids.json
node tools/record_character_model_identities.mjs
```

Fixture indépendante : `characters-source-qa-02/child-source-bind.json`, SHA `5e6a4ec4da576cca90a2bed7dc8ef336dfe2461fc1f0ca6191018868159661d6`. Receipt `source-contract-receipt.json` : corps04b/TOP/BOTTOM, 24contours, bind21 et groupes TOP inchangés. Le propriétaire QA a déjà fourni le petit hunk de fixture ; ne pas élargir de tolérance.

Preuves Source02 à archiver : `consumer-proof-02.json` (16poses), `lids-proof-02.json` (rayonréel.02875, zéro globe exposé quand fermé), `corrective-proof-02.json`, `actual-mouth-curve-proof-02.json`, `actual-aperture-comparison-02.json`. Les matériaux/toon4atlas et leurs manifestes relèvent de Cinematic ; ne pas rétablir les anciennes cartes peau/PBR en recopiant l’archive.
