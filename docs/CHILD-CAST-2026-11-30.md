> **Contexte historique, non description du runtime actuel.** Le rendu courant est
> [toon-light04](TOON-LIGHT-04-2026-11-30.md) : quatre cartes 512 au total, deux par acteur,
> vêtements en aplats sans cartes textiles. Les sources et reçus ci-dessous
> conservent leur portée historique ; ils ne certifient pas la nouvelle combinaison.

# Marc et Claire — casting enfant blond

La demande de deux enfants blonds remplace le précédent casting adulte. Le jeu
conserve deux personnages jouables et une seule version canonique. La direction
est une animation cartoon douce : joues arrondies, traits simplifiés, coiffures
blondes et tenues sportives turquoise/marine et pervenche/denim.

## Modèles et matériaux

Les vrais volumes de tête, les orbites et leurs landmarks, les quatre cibles
faciales et les cheveux sont remodelés ensemble. Le crâne garde une proportion
équilibrée ; le menton est raccourci, les joues sont plus pleines. Les points du
raccord cervical restent conservés. Les corps ont un torse plus droit et des
volumes musculaires adoucis. Le devant du corps et du haut de Claire a été
refait en une cage thoracique continue, sans les creux et le pont adultes.

Les maîtres restent `art/characters/sculpt/{marc,claire}/source.blend`. Chaque
acteur est exporté depuis un seul fichier sauvegardé avec la chaîne FULL/HEAD,
puis fusionné dans les deux packs canoniques. Aucun modèle concurrent n’est
ajouté au jeu. Les sources adultes exactes de la release `4bd30bc` sont des
entrées de fabrication non servies, conservées sous
`art/characters/child-cast-03/inputs/` avec leurs licences et métadonnées.

Le blond est une adaptation pigmentaire originale des cartes CC0 épinglées.
Son contraste et son relief sont réduits pour éviter l’effet paille. Les six
cartes visage/cheveux totalisent 844 190 octets, contre 894 168 auparavant.
Les normales RGB des visages et l’alpha des cheveux sont préservés pixel à
pixel. Les quatre images textiles sont conservées ; leur nouvelle couleur est
appliquée une seule fois par le matériau. Il reste dix cartes pour les deux
acteurs, cinq pour le personnage choisi, sans renderer supplémentaire au menu.

## Reproduction

Les opérateurs, paramètres et entrées sont archivés et hashés par
`art/characters/child-cast-03/authoring-manifest.json`. Travailler sur une copie
fraîche de chaque source adulte archivée, jamais sur le master enfant déjà
transformé. Appliquer `body/author_child_body04b.py` avec `--repo-root`, puis
l’opérateur de tête documenté dans le manifeste, puis la retouche locale
`head/repair_child_neck_05b.py` sur ce maître enfant. Cette dernière garde
le visage, les cheveux et le raccord cervical et adoucit seulement la gorge
de Marc ; Claire est préservée. Chaque opérateur écrit un
nouveau fichier et son rapport. Exporter ce fichier sauvegardé avec
`tools/bright_human_full_pipeline.mjs`, puis fusionner les paires avec les
outils FULL/HEAD existants. Les interfaces de cou et de poignets, UV, triangles,
poids et matrices doivent passer les contrôles avant toute promotion.

Exemple depuis la racine du dépôt, avec un répertoire de sortie neuf :

```sh
sha256sum --check art/characters/child-cast-03/body/repository-dependencies.sha256
cast_out=/tmp/trapeze-child-rebuild-new
mkdir -p "$cast_out"
for cast_actor in marc claire; do
  blender --background "art/characters/child-cast-03/inputs/sculpt/$cast_actor/source.blend" --python-exit-code 1 --python art/characters/child-cast-03/body/author_child_body04b.py -- --repo-root "$PWD" --output "$cast_out/$cast_actor-body.blend" --report "$cast_out/$cast_actor-body.json"
  blender --background "$cast_out/$cast_actor-body.blend" --python-exit-code 1 --python art/characters/child-cast-03/head/author_child_head_04.py -- --output "$cast_out/$cast_actor-head.blend" --report "$cast_out/$cast_actor-head.json"
  blender --background "$cast_out/$cast_actor-head.blend" --python-exit-code 1 --python art/characters/child-cast-03/head/repair_child_neck_05b.py -- --output "$cast_out/$cast_actor-child.blend" --report "$cast_out/$cast_actor-neck.json"
  node tools/bright_human_full_pipeline.mjs "$cast_out/$cast_actor-child.blend" --output-dir="$cast_out/$cast_actor-export"
done
```

Ces commandes reconstruisent des sources candidates et des paires d’export ;
elles ne remplacent pas les maîtres canoniques ni une revue native.

Les cartes se rejouent sans téléchargement :

```sh
python3 art/characters/child-cast-03/palette/bake_child_cast_palette.py --output-dir=/tmp/trapeze-child-palette-new
```

Le replay des six cartes archivées a produit les mêmes SHA-256 que les cartes
retenues. Les sources CC0 et leurs URL restent dans les manifestes épinglés.
Ces modèles sont des adaptations MakeHuman ; ils ne sont pas des scans.

## Mouvement et contrôles

Le proxy à quinze liens, les masses, les axes, le centre de masse, les prises et
la balistique restent inchangés. La palette de rendu comporte vingt et une
entrées. Les nouvelles formes conservent leurs interfaces et suivent les six
figures existantes. Le nouveau témoin bind est dérivé des exports Blender frais,
sans inventer de nouvelles références de poses filmées.

Les anciens témoins de poses physiques restent intacts. Les tests conservent
leurs matrices, rayons, trois triangles d’épaule, réserve de 3 mm et seuil de
normale de 0,90. La nouvelle silhouette plus fine peut révéler le même triangle
de tissu auparavant caché par un bras ; elle ne peut pas faire passer du torse
sous le vêtement pour un bras exposé. Les avant-bras doivent garder 95–105 % de
leur rayon bind enfant indépendant dans les anciennes poses physiques.

Les photos de sélection sont réexportées hors ligne depuis les vrais modèles
et matériaux jouables, aux deux tailles existantes. Leur identité est vérifiée
contre le graphe runtime ; elles ne reconstruisent pas le personnage au menu.

La revue native a retenu les deux castings dans Marina : six figures et six
réceptions réelles par acteur, trois vies conservées, aucune erreur runtime
ou shader dans ces captures. Les 258 images de Marc et les 251 images de
Claire sont conservées avec leurs films et planches chronologiques.
Le [reçu artistique borné](CHILD-CAST-NATIVE-ACCEPTANCE.json) pince les sources
et ces vues exactes. La publication est vérifiée séparément. Les mesures de source ne certifient pas à elles
seules la beauté ou une performance sur un téléphone physique.
