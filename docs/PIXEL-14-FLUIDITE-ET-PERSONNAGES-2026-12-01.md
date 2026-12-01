# Pixel14 — personnages originaux et fluidité

L’utilisateur rejette les visages détaillés de Swift13 et demande de nouveaux
personnages pixelisés, plus sympathiques et légers, en conservant les mouvements,
les figures et les vraies prises. Le profil actif est `pixel14-voxel-v1`.

Marc et Claire proviennent de recettes originales éditables dans
`game3d/src/data/pixel-characters.json`. Leurs blocs, palettes, cheveux blonds,
signatures bleu/blanc et petits visages sont fusionnés dans un seul
`SkinnedMesh` par personnage, avec un matériau Lambert et des couleurs RGB8 par
sommet. Aucun atlas, globe oculaire, cornée, cheveu réaliste ou vêtement détaillé
historique n’est construit ou téléchargé par le nouveau factory.

Le vrai factory CPU produit 2016 sommets/1008 triangles pour Marc et
2256 sommets/1128 triangles pour Claire. Les attributs, indices et couleurs
pèsent respectivement 58464 et 65424 octets, contre 2753068 et 2819699 octets
dans le factory historique : −97,88 % et −97,68 %. Ce sont des octets de tableaux
CPU, pas une mesure de mémoire GPU, de transfert compressé ou de FPS téléphone.

Le rig logique conserve ses longueurs, pivots, paumes, COM, inerties et le même
cœur de mouvement. Les six figures, l’IK et la continuité des prises restent
vérifiés numériquement avec le nouveau factory, face à la référence historique.
Les contrôles de pointeur et de temps de frame visent les appuis annulés,
les reprises après interruption et les sauts irréguliers. Le chargement réel
du personnage et du monde sélectionnés commence toujours derrière l’accueil,
après son affichage ; seul PLAY démarre la partie.

Le build ne publie que les petites recettes sélectionnées et interdit l’entrée
des anciens packs de corps/têtes dans le graphe Pixel14. Les quatre anciens
atlas et les métadonnées de textile/visage devenues inactives sont exclus du
répertoire généré et du cache ; les originaux restent dans Git. Les anciens
tests de surfaces et de sources Blender sont explicitement des références,
sans prétendre qualifier l’apparence des voxels.

`art/characters/pixel-14/source-manifest.json` épingle la recette, les sources du
factory, les six attributs/indices réellement produits, les os, les palettes et
les identités distinctes. Les modèles sont identifiés par
SHA256 de `JSON.stringify({character,sources})`. L’ancien algorithme reste
inchangé pour les anciens profils. Le manifeste public est
`game3d/public/licenses/pixel-characters.json` ; les nouveaux dessins ne
revendiquent aucune source visuelle MakeHuman/CC0.

La source et les deux rendus sont désormais **CURRENT_NATIVE_SOURCE_AND_DRAW_OBSERVED**. Les nouveaux portraits proviennent des mêmes personnages et du renderer du jeu : leurs six attributs source et le vrai shader Lambert/skinning ont été vérifiés, puis les deux images ont été examinées par Root. Les essais continus de jeu, le lien public et le hors connexion restent des acceptations séparées. Les captures et réussites Swift13 restent historiques.

Une interruption tactile annule la charge et ne vaut jamais un lâcher de saut. Le solveur reste à 120 Hz ; une image lente peut consommer jusqu’à 100 ms et 12 pas, sans dette illimitée. La durée de charge combine le temps physique écoulé et le temps monotone du maintien, pour ne pas transformer un vrai appui de 0,28 seconde entre deux images en appui trop court. Le budget mobile équilibré utilise un DPR plafonné à 1,2 et des ombres de 512 pixels, avec la qualité haute toujours disponible.
