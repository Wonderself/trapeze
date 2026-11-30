# Masters côtiers originaux

Quatre sources immuables : `stucco-albedo.webp`, `stone-albedo.webp`,
`timber-albedo.webp` et le `provenance.json` f640 original. Les quatre copies
sont exactes en octets ; aucune image n’a été décodée ou retraitée ici.
`manifest.json` donne les SHA, licences CC0 et empreintes originales Poly Haven.
Les WebP sont les dérivés originaux déjà redimensionnés ; les SHA des JPG
amont sont identifiés séparément. Le manifeste f640 conserve aussi ses autres
enregistrements historiques.

Ce répertoire est installé sous `art/environments/coast-original/`, hors `public`,
avec les sources exactes acceptées pour les mondes07. Ces masters ajoutent zéro
octet au jeu chargé. Le retraitement doit toujours relire ces mêmes fichiers,
puis écrire dans un répertoire distinct.

Depuis la racine du dépôt, une fois script et recette promus :

```sh
sha256sum art/environments/coast-original/stucco-albedo.webp art/environments/coast-original/stone-albedo.webp art/environments/coast-original/timber-albedo.webp art/environments/coast-original/provenance.json
python tools/build_bright_coastal_albedos.py --source-dir art/environments/coast-original --source-provenance art/environments/coast-original/provenance.json --config art/environments/bright-coast-materials.json --output-dir /tmp/trapeze-coast-derived-review
```

Ces commandes futures emploient uniquement les masters du dépôt. Elles n’ont
pas été exécutées ici. Le manifeste de recette impose les empreintes f640
avant toute dérivation et le générateur refuse d’écrire sur ses masters.
