# Whole-game06 — source anatomique02 et correction orbitale03 provisoire

La version canonique courante inclut la correction locale03 C2, provisoire jusqu’à la vraie revue soleil. `source03-recipe.json` documente ce dernier étage ; Source02 intégrale est conservée dans `intermediate-source02/`. Les deux vrais maîtres éditables sont dans `../sculpt/{marc,claire}/source.blend`. Leurs SHA et les vrais inputs sont déclarés dans `source02-recipe.json`. Aucun warp nouveau n’est exécuté dans le jeu.

La source Sunny05 est conservée byte-exacte dans `inputs-sunny05/`, avec maps et lignage. Ses recettes antérieures restent dans `../sunny-real-05/`. Les études rejetées restent externes dans `/workspace/trapeze-evidence/whole-game-06/characters/`; ne pas publier leurs consommateurs.

## Reproduction géométrique

Pour chaque acteur, ouvrir dans Blender4.3.2 le maître `inputs-sunny05/ACTOR/source.blend`, puis exécuter `authoring/author_anatomical_child_02.py --output NEW/source.blend --report NEW/report.json --hair-source hair-input-01/ACTOR/source.blend`. Utiliser de nouveaux chemins. Le script retargete les grandes transitions anatomiques de la topologie native CC0 en XYZ ; nez/lèvres extérieures, vrai cœur des paupières, cou, corps, UV et rig sont conservés. Les quatre cibles absolues reçoivent le même déplacement structurel.

L’entrée `hair-input-01` est volontairement historique : seule sa coiffure a été retenue. Son visage aplati a été rejeté. Le nouvel opérateur charge exclusivement les tableaux de géométrie/keys de `bright.hair` ; il ne copie aucun visage/corps/rig de cette étude. L’opérateur01 complet est conservé avec cette réserve explicite.

Dériver chaque résultat sauvegardé avec `node tools/bright_human_full_pipeline.mjs NEW/source.blend --output-dir=NEW/export`, puis fusionner les deux vraies paires FULL/HEAD avec les outils du dépôt. Refaire les maps via `relink_child_fit_maps.py`, les groupes TOP et la fixture de contours depuis ces exports frais. Ne pas modifier directement les JSON ni réétiqueter des SHA.

La sauvegarde Blender peut changer ses octets de conteneur à reproduction ; les empreintes géométrie/keys/UV/poids et les exports doivent être comparés. Le JSON de recette conserve les octets réels des maîtres livrés.

## Limites de la revue

Les vues frontales et trois quarts disponibles ont reçu un KEEP borné de Root ; le profil du visage Claire était masqué par sa coiffure. Aucun détail de profil caché n’est déclaré validé. Les vrais films et lumières de jeu restent le gate final, distinct des preuves CPU. Aucun gain de FPS matériel ni beauté AAA n’est revendiqué.

Sources natives/licences inchangées : `docs/HUMAN-ASSETS.md`, `docs/HUMAN-HAIR-SOURCES.json` et les licences MakeHuman CC0 déjà conservées. Aucune nouvelle image, texture ou géométrie tierce n’est ajoutée.
