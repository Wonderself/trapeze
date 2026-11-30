# Historique des empreintes A/B — 30 novembre 2026

## Deux empreintes, un protocole schéma 2 inchangé

L’empreinte historique de cinq fichiers est `88d38c55529c06cbe9d41f7d60a8993a1b8aeb0f92d2c110c3f754275926313e`.
La nouvelle empreinte proposée est `710db68022428ef9309d87eca53cd844a402defefec9e43f6879df1fea2b3d7d`.
L’empreinte est `hashAB` de la table nom → SHA256/octets des cinq fichiers
énumérés par `WORLD_AB_TOOLCHAIN_FILES` ; ce n’est pas un hash de commit ni un
numéro de version du jeu.

Un seul de ces cinq fichiers change : `tools/world_ab_protocol.test.mjs`.
Son adaptation installe explicitement l’archive de vêtements par le bridge
Node pour la branche historique 19, puis restaure cette injection dans `finally`.
Cela suit le retrait de cette archive du graphe navigateur de production.
Le fichier passe de 9844 octets / SHA `1729cf80acd644802c3e5e37b3e0e3193000f5196edf8e7298410be831a4076e`
à 9999 octets / SHA `dee91252a648e873f7ba844cbd758dd0adcd986da0e16510eb826d7dfc7eb958`.
Aucune assertion, tolérance, politique de comparaison, horloge, capture,
validation d’os/morphes, domaine permis ou commande de jeu n’est modifié.
`world_ab_capture.mjs`, `world_ab_browser.mjs`, `world_ab_protocol.mjs` et
`docs/WORLD-AB-CAPTURE.md` gardent leurs octets historiques.

Les seules adaptations des consommateurs sont leurs constantes de pin :
`FROZEN_AB_SHA256` dans `tools/world_route_capture.mjs` et
`FINAL_ASSEMBLY_PIN` dans `tools/world_ab_final_assembly.mjs`.
Le schéma reste 2. Les gardes exigent toujours l’égalité complète des tables
réelles de fichiers, contrôles, domaines et images concernées.
Cette note n’appartient pas aux cinq fichiers épinglés : elle n’ajoute pas une
modification circulaire au pin qu’elle décrit.

## Conservation des preuves historiques

Les cinq fichiers historiques sont archivés byte pour byte sous :

`/workspace/trapeze-evidence/bright-human/ab-pin-migration-final21/pin88/`

Leur `manifest.json` restitue les noms, tailles et SHA256 de l’empreinte 88.
Les deux consommateurs historiques sont conservés séparément sous
`consumers88/` ; ils ne sont pas ajoutés artificiellement aux cinq fichiers.
Les copies sources/artifacts de chaque capture restent leurs témoins propres.

Les rapports, PNG, sidecars, contrôles, SHA et verdicts déjà obtenus sous 88
restent inchangés, notamment le vrai pilot04, l’assemblage FINAL07 et les
captures de parcours/FX réalisées avec ce pin. Aucun fichier de preuve n’est
réécrit pour lui attribuer la nouvelle empreinte. Une comparaison entre les
deux pins doit être rejetée par les outils courants. La migration de constantes
ne remplace donc aucune preuve 88 et ne transforme aucun ancien replay en
validation du nouvel ensemble d’outils.

## Nouvelle validation native requise

Les contrôles CPU de la copie préparée vérifient l’archive, l’adaptation de test
et les deux consommateurs. Ils n’ouvrent ni navigateur ni contexte graphique.
Un nouveau pilote natif est requis : utiliser un seul artifact et sa source
figés, faire un vrai record, puis un replay de ces mêmes octets dans deux
répertoires neufs. Le pilote ciblé conserve un seul cas Marc/Marina,
portrait/balanced, avec ses six vrais PNG ready/air/catch × game/face.
Il doit retrouver les contrôles, domaines, événements, entrées et SHA d’images
sans écart. Ce pilote ne confère pas la couverture 24 ou 54.
La cartographie de parcours, qui a sa propre orchestration, demande également
un nouveau pilote route record/replay avant une nouvelle campagne route.

`world_ab_final_assembly.test.mjs` et `world_fx_compare.test.mjs` lisent un vrai
pilote par `TRAPEZE_AB_PILOT_ROOT`. Après migration, pointer cette variable sur
le nouveau pilote réellement exécuté. Leur valeur par défaut reste le témoin
historique pilot04 ; il ne faut ni réétiqueter ce témoin ni supprimer l’assertion
qui le lie à son pin pour faire passer les tests du nouveau pin.
Root a ensuite exécuté les deux pilotes sur une copie source/artifact immuable :
`final71-tool-pilot/` retrouve six PNG strictement identiques et
`final71-route-pilot/` trois PNG strictement identiques. Les deux replays
retrouvent tous les contrôles sans écart. Les 15 tests protocole/route et les
31 tests assemblage/FX associés au nouveau pilote passent, sans skip.
`ab-pin-migration-final21/root-native-migration-proof.json` lie leurs rapports
et leurs octets. Cette validation reste ciblée à un cas par pilote ; les
preuves historiques24/54 sous88 demeurent inchangées.
