# Addendum Source03 — seul micro-correctif Expression Claire

Le KEEP natif portait sur Source02. Source03 possède **exactement le même Basis, les mêmes landmarks, Blink/Effort/Relief et tous les autres maillages**. Le test strict détectait deux anciens deltas Expression de4,57µmraw entrés dans le domaine protégé du crâne après ouverture des paupières ; la limite est4,418µmraw et n’a pas changé. Seuls les deux vertices Expression sont figés sur Basis. La différence visuelle àExpression.12 est sous le micromètre ; elle ne modifie ni le sourire approuvé ni l’ouverture de l’œil.

- Marc : garder EXACTEMENT Source02 `89326fbaebfcda12d6db130062d43d0446d0423018d724dbb3bdccf9ef3d8d2c`.
- Claire : `source-03/claire-toon-head-03.blend` SHA `0b2d5108d8754e0f696673948d2576295103ba2aafd3ff28d8faa8cc2f5388c9`.
- Opérateur portable : `freeze_expression_brow_03.py` appliqué UNE fois àClaire02 ; runtimeIDs1352/3597, masterIDs1282/3419. Aucun compilateur ni seuil changé.

Root a déjà commencé l’installation/re-export canonique. Ne pas recopier les anciens JSON02 par-dessus les nouvelles sorties. Les commandes reproductibles sont :

```sh
cd /workspace/trapeze
python /workspace/trapeze-evidence/toon-light-04/characters/archive_authoring_02.py --repo /workspace/trapeze --apply
python /workspace/trapeze-evidence/toon-light-04/characters/archive_source03_addendum.py --repo /workspace/trapeze --apply
cp /workspace/trapeze-evidence/toon-light-04/characters/source-03/claire-toon-head-03.blend art/characters/sculpt/claire/source.blend
```

Puis employer des dossiers de sortie neufs si les sorties ci-dessous sont déjà présentes. Elles existent déjà dans le travail Root et peuvent être consommées directement après vérification de `fresh-pair.json` :

```sh
node tools/bright_human_full_pipeline.mjs art/characters/sculpt/claire/source.blend --output-dir=/workspace/trapeze-evidence/toon-light-04/canonical-export-claire-03
node tools/bright_human_full_merge.mjs /workspace/trapeze-evidence/toon-light-04/canonical-export-marc-02/human-sport.json /workspace/trapeze-evidence/toon-light-04/canonical-export-claire-03/human-sport.json --output=game3d/src/data/human-sport.json
node tools/bright_human_merge.mjs /workspace/trapeze-evidence/toon-light-04/canonical-export-marc-02/head-sculpt.json /workspace/trapeze-evidence/toon-light-04/canonical-export-claire-03/head-sculpt.json --output=game3d/src/data/human-sculpt.json
```

Les fitmaps/bindings/fixture Source03 sont sous `/workspace/trapeze-evidence/toon-light-04/characters-source-qa-03/` ; le propriétaire Lifecycle fournit les maps sourcées et le receipt indépendant. Remplacer les sidecars canoniques par ces fichiers validés, pas par remplacement manuel de SHA. BindingTOP final `posed-garment-normal-groups.json` SHA `a42d8e029cc0a285b7d5f87edd3f4a5f9610ec697cf87934557f62cdef23d490` → `game3d/src/data/posed-garment-normal-groups.json`.

Mettre seulement l’entréeClaire du manifeste source àSHA03/bytes03/sidecars03 ; conserverMarc02. La recette d’auteur devient05b→Toon01→Friendly02→Claire03. Les entrées inputs05b et intermédiaires01/02 sont conservées, non servies. Le document de matériau/4atlas reste celui deCinematic, sans restaurer les anciennes cartes.

Gates canoniques : `bright_human_full_verify --require-source-files --require-render-rig=21 --require-casting`, `bright_lid_checks --character=all` (vraisglobes.02875raw), `node --test game3d/test/face-detail.mjs`, puis `node tools/record_character_model_identities.mjs`. Les tests gardent0,4–1,5% de largeur pour l’amplitude, >99% d’énergie autour bouche/joues et le cap crâne/cou1e−5 ; aucune relaxation.
