# Trapeze Stars — Marc et Claire

Référence du casting actuel du **jeu 3D unique**, à l’adresse canonique
<https://wonderself.github.io/trapeze/>. Elle décrit les sources de production
et les modèles jouables courants ; l’état de validation et de publication est
suivi dans le [dossier du casting enfant](docs/CHILD-CAST-2026-11-30.md).
Les anciennes fiches restent dans l’historique Git.

## Deux enfants blonds

Marc et Claire sont un garçon et une fille, dessinés comme de jeunes acrobates
blonds d’environ 10–12 ans. Le style cartoon garde des volumes arrondis,
un regard lisible et des détails sobres. Les têtes, les joues, les silhouettes
et les vêtements sont sculptés dans les sources 3D ; leur apparence ne repose
pas seulement sur une nouvelle couleur. Claire conserve une stature plus grande.

| Apparence | Marc | Claire |
|---|---|---|
| Silhouette | Jeune sportif, torse droit et deltoïdes adoucis | Cage thoracique enfantine, taille peu cintrée, haut sans formes adultes |
| Visage | Joues plus pleines, mâchoire douce, nez court | Ovale arrondi, joues douces, petit nez et bouche modelée |
| Regard | Iris bleu, paupières et sourcils articulés | Iris vert-bleu, paupières et sourcils articulés |
| Cheveux | Blond blé court, mèches orientées | Blond miel clair, mèche qui dégage les yeux et natte à l’arrière |
| Haut | Haut sportif turquoise **`#22A8C7`**, coupe plus droite | Haut sportif pervenche **`#8484D8`**, devant continu avec aisance |
| Bas | Pantalon sportif bleu marine **`#315875`** | Pantalon sportif bleu denim **`#426E9C`** |
| Pieds | Nus, anatomie visible | Nus, anatomie visible |

Les couleurs ci-dessus sont les pigments sRGB des matériaux, appliqués une
seule fois sur les atlas textiles neutres. Les pixels rendus varient avec la
lumière. La peau conserve ses cartes anatomiques et son modelé ; elle ne reçoit
pas la couleur signature du vêtement. Les textiles possèdent leurs vrais bords
et coutures, avec une aisance construite sur chaque corps.

## Proportions, articulation et contacts

Les valeurs de [player-metadata.js](game3d/src/player-metadata.js) sont des
repères du modèle, pas des mensurations humaines :

| Repère | Valeur |
|---|---|
| Échelle du corps Marc / Claire | **0,92 / 1,06** |
| Bras / avant-bras physiques, avant échelle | **0,43 / 0,38** |
| Référence de prise `GRIP_Y` | **1,92** |
| Référence de centre de masse `COM_Y` | **0,55** |

L’échelle est appliquée autour du repère de prise. Les contacts utilisent les
vraies paumes articulées ; une différence de stature ne doit pas devenir un
glissement des mains sur la barre.

Le proxy possède **15 liens physiques** avec ses masses, inerties et sockets.
La **palette de rendu à 21 entrées** anime la peau et les vêtements, notamment
les quatre stations de roulis de chaque avant-bras. Ces repères de rendu
n’ajoutent pas de liens physiques. Cou, poignets, paumes et vêtements doivent
rester continus dans les poses et leurs transitions. Les normales du visage
et du tissu suivent la surface réellement animée.

La préparation, le vol ordinaire, l’ouverture, la prise et la suspension gardent
une continuité corporelle. Six figures sont composables : **FLIP** (groupé),
**LAYOUT** (tendu), **TWIST** (vrille axiale), **PIKE** (carpé), **STAR** (écart en
rotation axiale) et **CORK** (salto avec vrille). Le vol ordinaire n’impose pas de
salto. Regard, clignement, effort, respiration et relâchement accompagnent
l’action ; les quatre cibles faciales sont `Blink`, `Expression`, `Effort` et
`Relief`. Les cheveux suivent leur propre déformation, y compris la natte de
Claire derrière le corps.

## Sources et images de référence

Les maîtres artistiques autoritaires sont les fichiers Blender sauvegardés
[Marc](art/characters/sculpt/marc/source.blend) et
[Claire](art/characters/sculpt/claire/source.blend), attribués dans le
[manifeste sculpt](art/characters/sculpt/manifest.json). Le corps, les vêtements
et les deltas de tête/cheveux sont exportés ensemble depuis le même maître.
La [chaîne de fabrication](docs/HUMAN-SCULPT-PIPELINE.md) décrit l’export et ses
contrôles ; les dérivés consommés sont
[human-sport.json](game3d/src/data/human-sport.json) et
[human-sculpt.json](game3d/src/data/human-sculpt.json). Les assets MakeHuman
adaptés et les cartes CC0 gardent leur provenance ; ces modèles ne sont pas
présentés comme des scans de personnes.

Les photos de sélection sont des images statiques. Elles doivent être exportées
de ces mêmes modèles et matériaux, avec une identité vérifiable. Une modification de leur source
impose un réexport cohérent avant livraison. L’accueil affiche ces photos sans
construire les personnages, évaluer le moteur ou créer un contexte WebGL avant
PLAY/Daily. Les octets du moteur et des cinq atlas choisis peuvent être
préchargés en idle après les images, avec concurrence bornée et respect de
SaveData, du réseau et de la visibilité. Les vues
du jeu et les séquences natives restent indispensables pour juger le casting ;
une photo de studio seule ne valide pas son animation.
