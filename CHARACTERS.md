# Trapeze Stars — Marc et Claire

Référence du casting actuel du **jeu 3D unique**, à l’adresse canonique
<https://wonderself.github.io/trapeze/>. Elle décrit les sources de production
et les modèles jouables courants ; l’état de validation et de publication est
suivi dans le [rapport de production](docs/BRIGHT-HUMAN-2026-11-30.md).
Les anciennes fiches restent dans l’historique Git.

## Deux acrobates adultes

Marc et Claire sont deux adultes sportifs contemporains, de statures et de
visages distincts. Claire est plus grande ; Marc a une silhouette plus compacte.
Leur présence vient des volumes anatomiques, des regards, des gestes et des
matières du modèle. Aucun âge précis, lien familial ou origine personnelle
n’est défini par ces fiches.

| Apparence | Marc | Claire |
|---|---|---|
| Silhouette | Sportive compacte, épaules en pente, cage et bassin construits, avant-bras et mollets différenciés | Sportive plus élancée, cage et bassin personnels, taille naturelle plus haute, membres et sections propres |
| Visage | Mâchoire plus large, menton court, plans de joue et d’orbite, nez et bouche modelés | Mandibule plus effilée, menton arrondi, pommettes et profil distincts |
| Regard | Iris bleu-gris, paupières et sourcils articulés | Iris gris-vert, paupières et sourcils articulés |
| Cheveux | Courts et très sombres, mèches orientées, implantation et tempes ajustées au crâne | Bruns très sombres, racines et mèche frontale organisées pour dégager les yeux ; natte à l’arrière |
| Haut | Singlet sportif sans manches, turquoise/teal **`#41A6AD`** | Haut sportif drapé, emmanchures dégagées, corail **`#E69B83`** |
| Bas | Pantalon sportif fuselé, pétrole **`#557987`** | Pantalon sportif à taille haute et chevilles dégagées, teal minéral **`#5B7C7D`** |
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
charger les personnages, leurs atlas ou le moteur 3D avant PLAY/Daily. Les vues
du jeu et les séquences natives restent indispensables pour juger le casting ;
une photo de studio seule ne valide pas son animation.
