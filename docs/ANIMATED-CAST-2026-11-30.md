> **Contexte historique, non description du runtime actuel.** Le rendu courant est
> [toon-light04](TOON-LIGHT-04-2026-11-30.md) : quatre cartes 512 au total, deux par acteur,
> vêtements en aplats sans cartes textiles. Les sources et reçus ci-dessous
> conservent leur portée historique ; ils ne certifient pas la nouvelle combinaison.

# Casting animation adulte 02

Les deux masters canoniques `art/characters/sculpt/{marc,claire}/source.blend`
portent les formes proposées : joues et commissures plus accueillantes,
ouverture des paupières autour des mêmes globes et masses capillaires
asymétriques. Les corps, habits, mains, liens physiques et palette21 restent
inchangés. Ce sont des adaptations artistiques CC0 de MakeHuman, pas des scans.

Les originaux précédant cette stylisation sont conservés, **non servis**, sous
`art/characters/animated-cast-02/inputs/`. Ce dossier contient les deux masters
précédents, les six WebP dérivés précédents, le contrôle UV anatomique figé et
les provenances source. Ne jamais relancer la recette sur les cartes ou les
masters déjà stylisés : cela appliquerait la transformation une seconde fois.
`inputs/manifest.json` refuse toute divergence des entrées sauvegardées.

Les contrôles d’artiste sont `sculpt-design.json` et `palette.json` ; les
sources reproductibles sont `tools/author_animated_cast.py` (Blender CPU) et
`tools/bake_animated_cast_palette.py` (Python/NumPy/Pillow). Le bake ne peint
pas de lumière ou d’AO ; il comprime l’ancien pigment photographique et garde
les fibres/alpha natifs. Les six sorties 1024² gardent le packing normalRGB /
rugositéA et le nombre de cartes demeure dix, cinq par acteur.

Rejouer une copie de source, sans écraser le master :

```sh
blender --background art/characters/animated-cast-02/inputs/sculpt/marc/source.blend \
 --python-exit-code 1 --python tools/author_animated_cast.py -- \
 --output /CHEMIN/NEUF/marc.blend --report /CHEMIN/NEUF/marc.json
python tools/bake_animated_cast_palette.py --output-dir=/CHEMIN/NEUF/maps
```

Un nouvel ajustement artistique exige un nouveau candidat puis des images
comparables, pas l’écrasement des entrées immuables ou un auto-PASS esthétique.
Les attributs de forme sont déterministes ; le hash du conteneur `.blend`
peut varier lors d’une sauvegarde à un autre chemin.

Les dérivés runtime doivent être fraîchement exportés depuis les **masters
canoniques courants**, puis assemblés par paire avec les outils FULL. Le gate
final exige les fichiers source réellement consommés et `--require-render-rig=21`.
`record_animated_cast_provenance.mjs` met à jour les SHA des vraies cartes et
conserve l’ascendance native ; il ne convertit pas les tests CPU en acceptation.
Après tout changement, réexporter les photos de sélection depuis le même
acteur et refaire leur preuve d’identité. La revue sous Marina chaud et dans
les poses du jeu reste nécessaire ; aucune qualité AAA n’est revendiquée.


## Revue artistique native bornée

Root a retenu ces deux castings dans les vues natives de Marina décrites et
hashées par [le reçu](ANIMATED-CAST-NATIVE-ACCEPTANCE.json). Cette décision
porte sur les sources exactes et ce périmètre ; elle ne certifie ni tous les
enchaînements, ni une performance matérielle, ni une qualité AAA.
