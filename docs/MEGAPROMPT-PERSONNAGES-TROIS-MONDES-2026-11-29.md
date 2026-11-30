# MÉGAPROMPT — Deux humains crédibles, trois mondes véritablement différents

**Projet : Trapeze Stars · dépôt `trapeze` · préparation du 29 novembre 2026**
**Référence auditée : `83809f2c452da4883713dc05a28f3474b3eae4d5`**
**Statut : cahier de commande pour une réalisation ultérieure. Ce document ne décrit pas une nouvelle version déjà réalisée.**

Ce prompt est conçu pour être donné à l’équipe ou à l’agent qui réalisera la refonte. Il reprend l’état vérifié du dépôt et remplace les consignes artistiques historiques contradictoires. Les budgets marqués « cibles » et les APIs marquées « proposées » sont à valider en production. Les observations du code et des rapports existants sont identifiées séparément.

---

### Plan du prompt

I. Mandat et référence ; II. personnages ; III. bible des trois mondes ; IV. architecture et budgets ; V. outils, assets et pipeline ; VI. acceptation indépendante ; VII. équipe, phases et livrables ; VIII. sources techniques.

## I. Mandat, ambition et point de départ

### I.1. Ta mission

Tu reprends Trapeze Stars comme responsable de la direction artistique, des personnages, de l’animation et du rendu mobile. Résous deux problèmes en profondeur : les humains jouables manquent encore de crédibilité et les trois spectacles donnent l’impression de se dérouler dans un même décor repeint. Livre une transformation visible dans une vraie partie, du premier mouvement à la réception finale.

Le joueur doit reconnaître une personne dans Marc et Claire : anatomie, visage, regard, cheveux, mains, vêtement et mouvement doivent appartenir au même individu. Il doit reconnaître le monde sans son titre : Marina, Airshow et Regatta doivent avoir des géographies, horizons, matières, lumières, activités et signatures sonores propres. Un bon résultat reste évident à la taille d’un écran de téléphone, même lorsque les microtextures disparaissent.

L’ambition visuelle s’inspire du soin cinématographique perceptible dans les images officielles de GTA VI : grands volumes convaincants, personnes incarnées, matières différenciées, profondeur, lumière cohérente et lieux habités. Analyse ces qualités observables, puis applique-les à une création originale adaptée à ce jeu. Les images de référence ne renseignent pas le fonctionnement interne du moteur de Rockstar. Le projet demeure un jeu web mobile léger ; choisis les techniques qui améliorent réellement ses images et sa maniabilité.

Travaille jusqu’à un résultat intégré, jouable, documenté et vérifié. Une galerie de concepts, un nouveau filtre, une tête plus détaillée dans Blender ou une démo séparée ne clôturent pas ce mandat. La réalisation future concerne une seule application et une seule version publique canonique. Les expériences restent des outils de production, jamais trois jeux concurrents à choisir.

### I.2. Ordre de priorité

Commence par les formes et la composition : proportions humaines, silhouette, visage, géologie, organisation des plans et visibilité du receveur. Travaille ensuite articulation, matières et lumière. Ajoute enfin les détails dont le bénéfice existe dans la caméra réelle. Un pore, un accessoire ou une particule n’a aucune valeur s’il ne corrige pas une faiblesse perceptible.

Pour chaque proposition, réponds concrètement : quel défaut visible est corrigé, dans quelle vue, par quel asset ou changement, à quel coût de production et de rendu, avec quelle preuve avant/après ? Si la réponse reste « plus réaliste » ou « plus beau », précise le travail avant de le lancer.

Conserve le ressenti déjà acquis : départ rapide, risque compréhensible, six figures composables, bras libres naturels, réelle suspension, envol lisible, caméra continue, eau et gag du requin, reprise rapide. Le nouveau graphisme doit renforcer cette expérience. Une scène spectaculaire qui cache la barre à prendre ou retarde la commande est à recomposer.

### I.3. Ce qui existe réellement à la référence

| Domaine | Observation au commit de référence | Conséquence pour la refonte |
|---|---|---|
| Personnages | Deux identités, Marc et Claire, modèles dérivés MakeHuman, vêtements et cartes anatomiques | Reprendre l’authoring ; ne pas traiter le projet comme un mannequin primitif sans assets |
| Géométrie humaine | Environ 40 814 triangles pour Marc et 43 381 pour Claire dans l’inventaire CPU | La priorité porte sur la forme, la déformation et les matières ; ajouter des triangles seul ne règle pas le problème |
| Mondes | Trois spectacles, mais une côte et des familles de bâtiments partagées ; `setProgramme` conserve surtout des métadonnées | Construire trois environnements effectivement sélectionnés et distincts |
| Parcours | Marina 20 traversées, Airshow 28, Regatta 36 ; trois variantes chacun | Garder les neuf routes et leur progression |
| Physique | Quatre secteurs de 24 barres, soit 96 ; secteurs utilisés par vent et compatibilité des scores | Séparer le monde artistique du secteur physique |
| Accueil | Fond image fixe responsive, deux portraits fixes, petits oiseaux CSS/SVG | Préserver zéro WebGL et zéro moteur téléchargé avant PLAY/Daily |
| Démarrage | Moteur et acteur différés ; préparation dédupliquée, dernière intention prioritaire | Charger le seul héros et le seul monde choisis après l’intention |
| Affichage équilibré | DPR stable 1,5, ombre 1024, bloom désactivé ; environ 158 appels totaux dans la vue portrait étudiée | Améliorer la qualité par l’art et la sélection des coûts avant d’empiler les effets |
| Photos de partie | Lecture WebGL2 asynchrone bornée et annulation des tâches dépassées | Préserver cette architecture ; aucune capture synchrone à chaque prise |
| Livraison | Une release publique, inventaires hashés, trois jobs QA, vérification publique et vrai scénario hors ligne | Étendre les contrats aux nouveaux assets et décodeurs |

Ces données décrivent une révision, pas des constantes de production éternelles. Recalcule l’état de départ si le dépôt a avancé. Ne rétablis pas les anciens parcours 10/14/18, les sauvegardes v2 comme progression courante, les portraits WebGL, un fond 3D animé au menu ou le chargement du moteur avant le geste. Ne présente pas comme nouveautés les corrections déjà intégrées : sortie de figure sans inversion du salto, ordre de passes corrigé, bras libres retravaillés, vêtements stabilisés et capture photo différée.

### I.4. Lecture obligatoire, limitée aux sources utiles

Lis les consignes du dépôt, puis les modules réellement concernés : `game3d/src/show-programme.js`, `course.js`, `world.js`, `world-landscape.js`, `coastal-city.js`, `coastal-facades.js`, `scene.js`, `player.js`, `player-metadata.js`, `native-wardrobe.js`, `motion.js`, `trick-choreography.js`, `character-articulation.js`, ainsi que les modules du shell et les manifestes. Certains noms sont cités avec leur chemin relatif au dossier source : retrouve-les par recherche plutôt que d’inventer un emplacement.

Consulte `docs/HUMAN-ASSETS.md`, `docs/HUMAN-WARDROBE.md`, les manifestes de peau/cheveux/vêtements, la documentation audio et les preuves de la release. L’ancien `docs/MEGAPROMPT-REALISME-MOBILE-2026-11-29.md` contient des intentions utiles et des faits devenus historiques : confronte ses affirmations au code. Le présent mandat et les dernières demandes utilisateur priment sur ses propositions dépassées.

Le dossier de preuves disponible dans cet espace de travail est `/workspace/trapeze-evidence/`. Il est extérieur au dépôt : ne le suppose pas présent dans un nouveau clone. Récupère les artefacts CI correspondants ou refais un état de référence si nécessaire. Les images historiques servent au diagnostic de leur révision précise ; une manche déchirée déjà corrigée ne devient pas un défaut du HEAD par simple réemploi de capture.

### I.5. Trois définitions visuelles irréductibles

| Dimension | MARINA | AIRSHOW | REGATTA |
|---|---|---|---|
| Première impression | Ville maritime élégante, chaude et habitée | Gorge naturelle verticale, fraîche et profonde | Archipel volcanique ouvert, dramatique et nocturne |
| Silhouette dominante | Horizontales urbaines, retraits, courbes Art déco | Parois calcaires, aiguilles, trouées et canopées | Caps basaltiques anguleux, passes d’eau, voiles triangulaires |
| Heure et lumière | Fin d’après-midi dorée | Matin brumeux, lumière filtrée latérale | Heure bleue, horizon clair, tempête lointaine |
| Échelle humaine | Quais, patios, loggias, jetée | Plateformes légères ancrées aux rochers | Pontons bas, bateaux de régate, flotte distante |
| Matières maîtresses | Enduit, pierre claire, terrazzo, bois marin | Calcaire, feuillage, roche humide, bois sombre | Basalte, toile tendue, ferrures, coques |
| Signature de profondeur | Façades puis baie puis relief côtier | Bord proche, paroi moyenne, ouverture brumeuse | Cap proche, voiles moyennes, caldeira à l’horizon |
| Ambiance sonore | Clapot, cordages, public de quai | Échos, cascade, feuilles et oiseaux de gorge | Vent ouvert, voiles, coques et grondement éloigné |

Les trois mondes conservent de l’eau pour respecter le sport, les chutes et les scènes existantes. Cette cohérence n’autorise pas trois variantes d’une même promenade littorale. Le relief, la structure de l’espace et les assets signatures doivent distinguer chaque lieu même sans sa palette.

### I.6. Règle de franchise pendant la réalisation

Sépare « observé dans le dépôt », « proposé », « installé », « fabriqué », « intégré », « testé localement », « mesuré sur téléphone » et « publié ». Un outil annoncé gratuit n’est pas un outil déjà fonctionnel. Un GLB valide ne prouve ni un joli personnage ni une main accrochée. Une capture logicielle à horloge contrôlée ne mesure pas les performances d’un téléphone. Une CI verte ne remplace pas la revue artistique.

Ne remplace pas une difficulté de production par un effet qui la cache. Si le visage reste générique, reprends son sculpt et ses volumes ; si un monde ressemble encore à l’autre, reprends sa composition et ses silhouettes ; si un asset devient trop cher, optimise ce qui contribue le moins à l’image avant de dégrader le héros.

## II. Personnages : reconstruire deux humains crédibles

### II.1. Point de départ réel et leçons à conserver


Audite le HEAD de référence `83809f2`, `CLAUDE.md`, `player.js`, `player-metadata.js`, `native-wardrobe.js`, `motion.js`, `trick-choreography.js`, les matériaux anatomiques et leurs manifestes. Le comptage CPU de cette référence donne Marc : 40 814 triangles, 55 013 sommets rendus, 33 meshes visibles, 18 matériaux ; Claire : 43 381 triangles, 55 382 sommets, 32 meshes, 17 matériaux. Ces meshes ne constituent pas une mesure de draw calls GPU : passes, ombres et transparence ajoutent leur coût. Il existe déjà quinze os natifs, des morphs, des UV anatomiques et deux repères de manche réservés au rendu. Le problème ne se résume donc pas à un manque de polygones.

Lis les portraits actuels sous `src/assets/portraits/`, les séquences `natural-actor-v2`, l’étude `natural-body-shoulder-fixed` et les captures `light-p2-render`. Identifie leur version : certaines photos historiques montrent une ancienne coiffure ou un défaut corrigé depuis. N’attribue pas automatiquement une déchirure ancienne au HEAD courant. L’étude de surface utilise un cadrage contrôlé ; elle prouve un raccord, pas le comportement d’une partie ni les FPS d’un téléphone.

L’aspect gadget persiste lorsque les grands volumes restent génériques : buste uniforme, emmanchure sans construction textile, cou peu intégré au thorax, mains traitées comme un accessoire, regard peu intentionnel et coiffure compacte. Les plis microscopiques n’améliorent pas une silhouette fausse. Une texture photographique ne répare pas un mauvais bind. La dernière pose de bras a révélé une vrille de chemise malgré des paumes et un COM exacts : les tests physiques sont nécessaires, mais ne jugent pas la beauté. Conserve cette distinction pendant toute la production.

### II.2. Direction artistique : deux personnes, pas deux variantes de mannequin

Établis une fiche de casting originale par personnage. Marc conserve une identité masculine adulte athlétique, un visage identifiable, une coiffure courte crédible et une tenue marine contemporaine. Claire conserve une identité féminine adulte athlétique, sa différence de stature, son visage propre, sa natte reconnaissable et une palette chaude maîtrisée. Préserve les caractéristiques approuvées avant de modifier les traits ; explique chaque changement significatif avec des vues comparables.

Donne à chacun une structure distincte de mâchoire, d’arcades, de pommettes, de nez et d’implantation, sans caricature. Construis une tenue d’acrobate plausible : textiles qui permettent l’élévation des bras, chaussures adaptées, finitions sobres et zones de tension cohérentes. Choisis des volumes, coutures et accessoires adaptés au trapèze, avec une fonction et une échelle plausibles. Les vêtements doivent différencier les personnes en deux secondes à taille téléphone, sans leurs noms.

Avant les pores, fournis des vues argile face/profil/trois-quarts, debout et bras levés. Contrôle longueur apparente du cou, largeur thorax/bassin, inclinaison des clavicules, position du deltoïde, volume fessier et relation cuisse/mollet. L’envergure actuelle proche de 1,031 fois la hauteur constitue une référence utile. Les anciens bras donnaient 1,269 : ne reproduis pas cette erreur pour atteindre une barre.

### II.3. Route de fabrication principale, gratuite et documentée

Privilégie Blender avec MPFB2 et les assets MakeHuman dont la licence est vérifiée individuellement. Vérifie les versions : le dépôt officiel MPFB2 annonce Blender 4.2 ou ultérieur pour MPFB 2.x. Le code du logiciel et les données artistiques ont des licences différentes. Les assets core CC0 n’autorisent pas à considérer toute contribution communautaire comme CC0. Archive pour chaque fichier auteur, URL exacte, version, licence, empreinte et transformations effectuées.

Crée un fichier `.blend` maître par identité, ainsi qu’une scène de comparaison commune. Pars des formes humaines existantes ou d’une base MPFB adaptée ; sculpte les différences utiles plutôt que de générer aléatoirement des centaines de personnes. Travaille d’abord l’anatomie et la retopologie, puis le vêtement sur ce corps. Prépare une copie d’export indépendante : supprimer les helpers de production et appliquer les opérations compatibles ne signifie pas détruire les sources de travail. Les matériaux procéduraux Blender doivent être convertis en textures/PBR supportés avant l’export.

Le repli artistique est la chaîne MakeHuman CC0 déjà documentée dans ce dépôt, retravaillée manuellement dans Blender : vraie topologie, vêtements ajustés et normales cuites, avec export explicite vers le rig existant. Ce repli réduit les risques de dépendance ; il ne promet pas un personnage cinéma automatique. Des avatars low-poly gratuits peuvent aider un banc technique, mais ne constituent pas un remplacement satisfaisant pour cette direction humaine réaliste.

### II.4. Anatomie, déformations et raccords

Produis un corps continu sous les zones exposées : nuque, clavicule, haut du thorax, deltoïde, coude, avant-bras, poignet et taille. Ne compose pas l’humain avec des capsules qui se traversent aux articulations. Place les boucles de déformation pour que l’extérieur du coude et du genou conserve son volume, tandis que l’intérieur se comprime sans trou ni pli métallique. Le muscle et le tissu n’ont pas le même comportement : modélise leur différence avant de régler leur brillant.

Utilise une peau de production assez complète pour le travail, puis retire du modèle distribué uniquement les surfaces véritablement cachées par la tenue. Si tu réutilises les masques natifs, respecte leur règle conservatrice : un triangle n’est retiré que si ses trois sommets sont couverts, avec protection de la frontière tête/cou. Pour un nouveau vêtement, fabrique et valide son propre masque de couverture ; ne réutilise pas un masque étranger. Pour un pantalon extrait d’une combinaison, limite son masque à sa vraie ceinture ; son masque original de vêtement supérieur ne doit pas effacer les épaules. Préserve la peau de taille réellement exposée au groupé.

Garde un proxy anatomique physique de référence et un adaptateur explicite vers le rig de rendu. Les quinze os natifs existants ne limitent pas le nouveau squelette visuel : doigts, torsions et correctifs ciblés sont autorisés s’ils apportent un gain mesuré. Les contrôles Blender peuvent être cuits vers des os de rendu ou des morphs compatibles. Évite une simulation musculaire lourde dans le navigateur. Les deux repères de manche existants répartissent un roulis textile ; ils ne déplacent ni épaule ni coude. Vérifie aussi leur continuité temporelle et la restauration des états lors des reprises, plutôt qu’une seule image flatteuse.

### II.5. Visage, peau et regard

Conserve une vraie structure orbitale et des paupières qui recouvrent l’œil. Sculpte le volume du nez, les ailes, le philtrum, la commissure et l’ourlet des lèvres sans sillons horizontaux empilés. Les anciennes tentatives procédurales ont produit un masque : ne réintroduis ni nez bille, ni sourire peint, ni joues autocollantes. Les asymétries doivent être légères et anatomiques, jamais un bruit géométrique aléatoire.

Sépare pigment, relief et réponse spéculaire. La peau ne reçoit ni lumière de studio peinte dans l’albedo, ni émissif pour paraître vivante. Préserve une résolution suffisante du visage lorsque tu ajoutes le cou et le thorax dans un atlas. La carte actuelle compacte normale RGB et roughness alpha : conserve les quatre canaux, ou documente un repacking explicite vers le matériau cible. Une compression « normal map » qui supprime l’alpha casserait la peau.

Dimensionne iris et pupilles selon l’ouverture réelle des paupières. Les sclères restent légèrement colorées ; le reflet humide ne devient pas un point blanc peint permanent. Prévois une solution mobile simple pour la cornée, avec une seule couche au maximum si son bénéfice est visible. Anime une fixation pertinente vers la barre, une saccade limitée, le clignement et l’effort ; ne fais pas loucher les yeux vers une cible à l’infini pendant la réception. La personne doit regarder et respirer, pas grimacer continuellement.

### II.6. Cheveux et mains : précision visible

Fabrique les cheveux comme une masse anatomique avec implantation, racines, direction et rupture de silhouette. Les cartes alpha servent les mèches ; elles ne doivent pas devenir un casque opaque ou un bouquet de lames. Préserve tempes, contour des oreilles et ligne du front. Ajuste la natte au crâne de Claire, avec inertie secondaire bornée et reprise continue après la prise. Aucun groom Blender ne doit être supposé directement exportable : convertis-le en géométrie et textures réellement supportées.

Contrôle alpha, mipmaps, conservation de couverture, tri et surdessin devant ciel clair et sombre. Beaucoup de cartes superposées peuvent coûter plus que des triangles opaques. Prépare une version de coiffure simplifiée pour le jeu éloigné, en gardant l’identité. Ne multiplie pas des brins individuels invisibles à 180 pixels de hauteur.

Les mains doivent avoir une paume, une éminence du pouce, des doigts articulés visuellement et des ongles sobres. La fermeture se construit autour des vrais pivots ; elle ne déplace pas les centres de contact. Vérifie pouce opposé, distance à la barre, profil du poignet et sortie naturelle de la prise. Utilise une géométrie fusionnée, un morph contrôlé ou un petit rig de doigts, sans transformer chaque phalange en draw call. Les chaussures montrent semelle, dessus et flexion à l’avant-pied, sans grossir les pieds pour fabriquer une silhouette de jouet.

### II.7. Vêtements : construire, ajuster, puis cuire

Refais le tombé du polo, du haut de Claire et des pantalons sur les corps finaux. Les plis principaux naissent aux emmanchures, coudes, taille, entrejambe et genoux ; leur orientation suit tension et compression. Évite le maillot uniformément collé, les panneaux triangulaires arbitraires et les bourrelets d’épaule. Les boutons ont une échelle crédible et restent fixés à leur patte. Un col possède un intérieur ; DoubleSide aide une feuille mince, mais ne répare pas une surface absente ni une normale inversée.

Transfère les poids depuis un bind contrôlé, normalise les influences positives et compare les normales des triangles déformés avec les normales réellement utilisées par le shader. Teste A-pose, bras au flanc, suspension longue, STAR, PIKE, TUCK et transitions. Cuis les grands volumes et plis statiques depuis un modèle de travail ; garde les correctifs dynamiques rares et ciblés. Un cache de simulation cloth Blender n’est pas automatiquement une animation glTF : convertis explicitement en os/morphs compatibles ou abandonne cette complexité. Ne distribue pas des gigaoctets de caches pour simuler une manche.

### II.8. Contrat physique et animation non négociable

Documente les références actuelles : `GRIP_Y=1.92`, `COM_Y=.55`, bras `.43+.38`, jambes `.46+.42`, scapula bornée à `.035` et échelles `.92/1.06`. Ces valeurs décrivent le proxy et les unités présents ; elles ne fixent pas les proportions de tout futur humain. Garde-les tant que le rig reste compatible. Si la nouvelle anatomie exige une modification, produis une conversion et un recalibrage complets de portée, masses, inerties et butées avec l’intégrateur, puis rejoue les fixtures sur les deux gabarits. Le déplacement reste sur X/Y, la barre sur Z et le corps regarde le vol. Les rotations de vrille suivent l’axe longitudinal incliné par quaternion, sans Euler cosmétique qui tourne autour du mauvais axe.

L’animation modifie les articulations internes ; le moteur reste autoritaire pour COM, orientation physique, vitesse, timing aérien et admission de prise. Les deux paumes doivent atteindre la vraie barre avant contrainte. Aucun téléport, aimant vers la cible, allongement d’os ou déplacement global masqué par la caméra. Préserve la réserve des suspensions courtes et les fixtures de charge prolongée : une réception exacte ne suffit pas si une paume dérive quelques secondes plus tard. Ne détends jamais un seuil pour faire passer un nouvel asset.

Garde la charge de 0,28 seconde et une transmission lisible épaules → bassin → genoux → chevilles. Le vol ordinaire ne déclenche pas de salto automatique. Les bras libres suivent un arc d’épaule puis préparent la prise, sans posture zombie ni coude artificiellement à angle droit. Préserve les six familles FLIP/TUCK, LAYOUT, TWIST, PIKE, STAR et CORK, leurs silhouettes et leurs enchaînements. OPEN part de l’état courant et freine sans rebobinage ni tour forcé. L’absorption passe par les articulations sous appui, avec les paumes fixes.

Des animations CC0 peuvent fournir cadence et coordination. La bibliothèque officielle KayKit propose des clips humanoïdes ; leur retargeting n’en fait pas automatiquement des acrobaties sur barre. Extrait les rythmes utiles, retire la root motion et adapte l’amplitude au support suspendu. N’importe pas une réception accroupie au sol pour simuler une prise aérienne. Après toute nouvelle posture, mesure l’inertie sur les deux gabarits et confronte-la aux tables du moteur ; recalibre avec le responsable physique si nécessaire.

### II.9. Production légère et portraits fidèles

Applique le tableau commun de budgets du chapitre IV.5. Réduis matériaux, surdessin et détails invisibles avec une revue à taille écran. Le master haute définition reste hors du paquet distribué. Les LOD préservent le rig fonctionnel, les mains, la silhouette et les limites de déformation.

Préserve deux images fixes responsives à l’accueil, zéro acteur ni WebGL avant PLAY. Exporte les portraits hors du chemin utilisateur depuis les mêmes sources approuvées, puis conserve empreintes et provenance. Un portrait rendu dans Blender doit rester fidèle à l’identité et à la tenue jouables. Prépare seulement le personnage choisi, par étapes bornées.

### II.10. Validation, preuves et critères de refus

Livre une planche identique avant/après : argile, albedo neutre, rendu de jeu ; face, profil, trois-quarts, corps entier ; bras au flanc puis levés. Ajoute les portraits à 640 pixels et les cartes réellement affichées à 390 CSS pixels. Les comparaisons gardent caméra, lumière, pose et exposition. Un autre HDR ou un cadrage qui cache les épaules ne constitue pas une amélioration du modèle.

Filme ensuite des commandes natives continues : charge, vol ordinaire, six figures, OPEN précoce/tardif, enchaînement, réception et suspension prolongée ; deux identités, portrait et paysage. Relis coudes, genoux, poignets, emmanchures, entrejambe, taille, natte et regard. Recherche aussi clipping, aliasing et coutures pendant les transitions, pas uniquement aux poses clés. Archive le hash du build, les textures attachées et les métriques COM/paumes avec les vidéos.

Valide le rig existant, les fixtures de raccord, les bounds conservateurs et les anneaux sur vrais sommets déformés. Mesure temps CPU/GPU, compilation, mémoire, draw calls, chauffe et stabilité sur un appareil identifié. Sépare validation numérique, jugement esthétique et performance matérielle. Refuse une livraison si le résultat reste mannequin, si un col est ouvert, si une main glisse, si les cheveux masquent le visage ou si le gain n’existe qu’en gros plan de studio. Ne déclare jamais le niveau GTA VI atteint.

### II.11. Exigences supplémentaires : casting, épaules et présence vivante

Le générateur humain est une base de travail. Fais un véritable sculpt de casting pour éviter deux humains MakeHuman par défaut mieux habillés. Vérifie le crâne, la cage thoracique, l’orientation du bassin, la distribution des masses musculaires, l’implantation du cou et le volume des mains avec des références adultes cohérentes de face, profil et trois-quarts. Un rapport envergure/hauteur correct ne valide pas à lui seul l’anatomie. Préserve des différences personnelles et de légères asymétries ; la symétrie parfaite et le lissage excessif rendent le résultat artificiel.

Traite particulièrement l’épaule. Le bras levé résulte d’un rythme coordonné entre humérus, scapula et clavicule ; son volume ne doit pas tourner comme un cylindre vissé dans le thorax. Utilise des os de rendu, des twist bones et des correctifs ciblés pour répartir l’élévation, le roulis et la déformation du deltoïde. Répartis la pronation de l’avant-bras sans concentrer toute la torsion dans le poignet. Le proxy physique garde ses contrats de portée et de masse ; l’adaptateur visuel restitue une articulation crédible autour de ces contraintes.

Filme bras au flanc → charge → suspension → STAR → ouverture → réception. Regarde le contour de l’épaule et le tissu à vitesse réelle puis au ralenti. Un correctif parfait dans une seule pose peut créer un claquement dans la suivante. Les clés doivent avoir une continuité de position et de vitesse perceptible, sans interpolation qui traverse le torse. L’ordre des corrections doit être défini pour que regard, respiration et tissu ne s’écrasent pas mutuellement.

Le visage a besoin d’un petit système d’intentions : attention vers le receveur, effort de la charge, concentration en vol, relâchement après la prise, surprise lors d’un échec. Coordonne regard, paupières, sourcils, joues, lèvres et mâchoire avec des amplitudes sobres. Les animations indépendantes en sinus donnent vite une poupée mécanique. Pas de clignement pendant une frame critique uniquement parce qu’un compteur périodique arrive à son terme. Prépare des transitions et des délais bornés, reproductibles dans les tests.

L’animation faciale fine peut ralentir ou disparaître lorsque sa taille projetée la rend invisible. La silhouette, le mouvement du thorax et la coordination des membres doivent alors conserver la présence humaine. La respiration reste secondaire et ne déplace pas le point de prise, la trajectoire physique ou le centre de masse de manière cachée. Les cheveux réagissent légèrement à l’accélération réelle, avec butées et amortissement ; ils ne battent pas à une fréquence indépendante du corps.

Les figurants proches appartiennent à cette même direction artistique. Évite le contraste entre héros réaliste et foule faite de tubes ou de boules. Prépare quelques silhouettes humaines crédibles, petites variantes de tenues et cycles sobres, avec LOD agressifs à distance. Les personnages les plus éloignés peuvent être des imposteurs ou silhouettes préparées si cela reste convaincant depuis la caméra. Leur coût et leur variété restent bornés ; la priorité demeure les deux acrobates jouables. Les animaux existants doivent aussi recevoir des matières et une échelle cohérentes, sans ouvrir une nouvelle simulation coûteuse.

### II.12. Distinguer anatomie physique et rig de rendu

Tu peux remplacer le rig de rendu pour atteindre le résultat. Les quinze os natifs actuels ne sont pas une limite artistique imposée au nouveau personnage. Étudie un squelette de rendu de 40 à 70 os, avec doigts et articulations de torsion lorsqu’ils apportent un gain visible ; un dépassement de 80 demande une justification mesurée. Les contrôleurs Blender peuvent être plus riches, puisqu’ils ne sont pas tous exportés. Les poids runtime restent compatibles avec les quatre influences utilisées par le chemin de skinning retenu.

En revanche, garde un proxy anatomique physique explicite et un adaptateur testé vers les sockets, les paumes et les masses. Les constantes actuelles de segments sont des valeurs de référence de ce proxy. Si la nouvelle anatomie change stature, proportions ou posture de repos, documente une conversion unique des unités et recalibre portée, butées, distribution des masses et inerties sur Marc et Claire. Ne mélange pas une nouvelle géométrie à des tables physiques devenues fausses ; ne gonfle pas non plus la portée pour sauver les prises.

Le nouveau rig peut rester compatible avec les recettes actuelles par son adaptateur. Valide la compatibilité sur les positions réellement déformées et les trajectoires intégrales. L’objectif est une meilleure articulation humaine avec les mêmes règles de jeu, et non la conservation aveugle de la topologie de production précédente.

## III. Trois mondes : bible artistique et compositions

Cette proposition est une direction à produire et à vérifier, pas une description de fonctionnalités déjà livrées. Conserve les identifiants MARINA, AIRSHOW et REGATTA, leurs 20, 28 et 36 traversées, les sauvegardes et le rail physique de 96 barres. Le code actuel construit une seule côte : ses quatre districts de 24 barres ne constituent pas les trois spectacles. AIRSHOW, de 24 à 52, et REGATTA, de 56 à 92, chevauchent ces districts. Sélectionne donc le monde par spectacle et fais évoluer sa mise en scène selon sa progression locale ; ne déduis plus son identité du seul indice global de barre. Les noms internes historiques comme `boardwalk`, les étiquettes et les sons devront être raccordés explicitement, sans migration destructive.

Les lieux ci-dessous sont des choix artistiques, adaptables si une étude démontre une meilleure cohérence. Leur différence doit rester évidente en silhouettes et en niveaux de gris. Partage les personnages, commandes et contraintes physiques ; réserve à chaque monde ses monuments, architecture, géologie et végétation dominantes. Ne fabrique ni fausse hauteur, ni collision décorative imprévue, ni décor splendide entièrement hors champ.

Sépare explicitement `environmentId` de `G.world` et `bar.w`. Ces derniers restent les secteurs physiques historiques : vent, difficulté, score par secteur et compatibilité des records ne doivent pas changer avec une sélection artistique. L’eau réelle demeure à `SEA_Y = -8.35` ; les plateformes, supports et amarres doivent s’y raccorder. Garde un chenal de chute dégagé sous le parcours, puis l’alignement du requin sur la vraie tête. Le masque d’occlusion peut effacer un support passant devant le corps, jamais la barre receveuse ou la prise active. Aucun changement de gravité, de masse ou de portée n’est demandé par cette bible.

### III.1. MARINA — la côte Art déco à l’heure dorée

**Intention et grandes formes.** MARINA accueille le joueur dans une ville littorale habitée, chaude et élégante. Imagine une petite baie urbaine conçue avec soin, plutôt qu’une succession infinie de pavés et d’immeubles identiques. La silhouette dominante est horizontale : quai incurvé, bâtiments de trois à cinq étages, terrasses étagées et quelques accents verticaux fins. Les hôtels ont de vraies épaisseurs, des angles arrondis, des retraits, des loggias et des rez-de-chaussée lisibles. Une tour exceptionnelle peut orienter le regard ; une forêt répétitive de tours vitrées ferait perdre le caractère du lieu. La mer occupe une surface importante du cadre, mais les quartiers possèdent un arrière-plan construit : jardins dessinés, passages, patios et relief littoral discret remplacent le grand champ vert résiduel.

**Palette et lumière.** La palette principale associe ivoire chaud `#E6D4AE`, terre cuite sourde `#B97864`, sauge `#7D9F91`, bronze `#8A7355` et ombres ardoise `#314650`. L’eau va du turquoise `#277D86` au bleu profond `#174F65`. Le ciel combine pêche `#E8B593` et bleu grisé `#8C98B0`, avec un soleil bas cohérent entre ciel, éclairage, eau et environnement réfléchi. Réserve les couleurs corail aux petits accents. La lumière doit modeler les visages et les façades, laisser les dessous de balcon plus frais et produire des reflets localisés. N’éclaire pas uniformément chaque surface par plusieurs projecteurs identiques. Préserve la lisibilité des carnations en contre-jour ; un remplissage doux est acceptable, un personnage orange ou complètement noir ne l’est pas.

**Matières et détails utiles.** Développe un petit kit d’enduit minéral, pierre claire usée, terrazzo, bois marin, métal patiné et vitrage. L’enduit reste mat ; le bois varie selon son exposition ; les angles et les seuils reçoivent une usure logique. Un balcon possède une sous-face, une embrasure et une ombre de contact, plutôt qu’une texture de fenêtre plaquée. Les surfaces photographiées doivent correspondre à l’échelle du modèle. Évite les fissures géantes, les lignes noires trop régulières et les normales de tissu visibles sur un mur lisse. Privilégie quelques détails lisibles dans le jeu : marches descendant dans l’eau, bollards, rideaux en retrait, pieds de parasols, garde-corps fins mais stables et petites traces de marée. Aucun texte commercial n’est nécessaire.

**Végétation et sols.** Plante les palmes par petits groupes irréguliers et garde des trouées sur les façades remarquables. Une couronne doit paraître souple et nourrie, sans franges noires ni découpe triangulaire scintillante. Quelques arbres de bord de mer possèdent une silhouette spécifique ; évite les trois boules superposées sur un cylindre. Le sol raconte son usage : joints de promenade, bande moins exposée sous une terrasse, sable retenu près d’une marche et végétation aux limites d’un patio. Ces transitions remplacent les grandes plaques uniformes. Elles doivent être composées à la taille écran finale, sans multiplier les couches transparentes ni couvrir chaque mètre d’un accessoire.

**Trois compositions signatures, exclusives à MARINA.** Le « pavillon des marées » ouvre le spectacle : un petit édifice Art déco à auvent courbe et socle de pierre accompagne une crique de pontons. Son volume clair doit être reconnaissable dès les premières prises, sans masquer le receveur. Le « grand hôtel à patio » occupe le milieu : deux ailes légèrement décalées encadrent une cour ombragée, des loggias et une terrasse animée. La variation vient de cette composition et de la profondeur, pas de vingt couleurs de façade. La « jetée du phare » termine le parcours : un phare bas, une jetée réellement reliée au rivage et un bassin ouvert forment une silhouette simple. Le phare appartient à ce monde ; ne le recycle pas dans les deux autres.

**Évolution des vingt traversées.** Sur les six premières, montre un départ abrité, peu d’objets mobiles et une côte facile à lire. Les supports du trapèze paraissent fixés à une infrastructure crédible de spectacle maritime ; leur habillage ne modifie jamais les vraies barres. Entre les prises sept et quatorze, le quai gagne de l’animation et les patios apportent des respirations entre deux masses bâties. Une ouverture vers la baie annonce progressivement la fin. Sur les six dernières, allège les bâtiments proches et révèle la jetée, le phare et les bateaux rassemblés. La célébration commence après la réception finale réelle. Elle ne transforme pas prématurément un vol encore ratable en victoire.

**Vie, eau et son.** Les mouvements appartiennent au lieu : quelques palmes souples, linge ou toile bien tendue, un bateau qui arrive au bassin et des promeneurs réagissant à une belle figure. Utilise des actions espacées et déterministes ; évite que chaque réception déclenche simultanément oiseaux, confettis, poissons et véhicules. Une mouette qui quitte son perchoir peut répondre à un passage bas, sans traverser le visage. L’eau présente de petites rides orientées, des sillages liés aux vraies coques, des variations de profondeur et une réflexion douce. Pas de gigantesques cellules lumineuses. Le son repose sur le clapot, les cordages, quelques conversations lointaines et une ovation localisée, avec un creux sonore net à l’envol. Respecte immédiatement mute, pause et retour à l’accueil.

**Caméra, assets et exclusions.** Conçois ces compositions depuis la caméra de jeu, actuellement proche de 52° en portrait et 32° en paysage, sans imposer ces angles comme une règle intangible. Place le repère dans une ouverture visible à gauche ou à droite du corps, pendant plusieurs prises consécutives ; ne recule pas pour sauver un monument mal placé. Prépare un kit limité de modules Art déco, un bateau correctement détaillé, les trois familles de matières nécessaires et un atlas végétal calme. Les textures et façades CC0 déjà documentées sont des candidats réutilisables, pas une obligation de garder chaque asset actuel. Interdis dans MARINA les falaises tropicales dominantes, les orgues basaltiques, l’orage bleu nocturne, les immeubles jouets répétés et les yachts réduits à des volumes blancs sans lecture de coque.

### III.2. AIRSHOW — le canyon tropical, entre roche et brume du matin

**Intention et géographie.** AIRSHOW doit immédiatement faire oublier la ville. Fais entrer le joueur dans une gorge littorale karstique, ouverte sur des eaux profondes et saumâtres : cette décision conserve la cohérence des chutes, de la nage et du gag du requin. Le lieu est naturel, vertical et frais, mais pas une jungle opaque. De hautes parois de calcaire encadrent des trouées lumineuses ; des aiguilles, banquettes rocheuses et corniches occupent plusieurs plans. Le couloir des vols reste dégagé. La sensation de hauteur vient du relief autour du parcours, de la perspective et du passage d’un premier plan proche, sans annoncer cent mètres de chute lorsque la physique conserve la hauteur actuelle au-dessus de l’eau.

**Grammaire visuelle propre.** Les grandes formes sont des parois cassées et des vides, non des immeubles habillés d’une texture de roche. Dessine d’abord trois silhouettes de gorge, des ruptures de pente et des ouvertures vers le ciel. Le calcaire possède des strates, des fissures structurantes et des pieds irréguliers ; il n’a pas la même découpe que le basalte de REGATTA. La végétation s’accroche aux zones plausibles : racines dans les anfractuosités, fougères sur les replats humides, lianes rares aux surplombs et couronnes d’arbres au sommet. Les plantes ne doivent pas pousser à espacement constant sur toutes les faces. Une partie de la roche nue est essentielle pour comprendre la géologie et éviter un simple mur vert.

**Palette, lumière et matière.** Utilise vert profond `#294D3C`, feuillage secondaire `#6D876A`, calcaire sec `#A29B7E`, roche humide `#626A62`, eau encaissée `#235D5C` et brume `#BACBCB`. Le ciel est un gris bleu lumineux `#CAD8D7`, ponctué d’une lumière matinale légèrement chaude `#F2DEC0`. Cette fraîcheur contraste avec MARINA, sans teinter toute l’image en vert. Les visages gardent une peau naturelle et un relief doux sous les yeux. Une lumière latérale traverse certaines ouvertures ; les zones abritées bénéficient d’un rebond diffus crédible. Réserve les reflets plus nets aux veines humides, aux éclaboussures et au métal des ancrages. Ni roche entièrement vernie, ni mousse fluo, ni brume blanchissant uniformément toutes les distances.

**Architecture de spectacle minimale.** Ce monde accueille un cirque aérien temporaire dans un site naturel, pas une fête foraine construite au hasard. Les plateformes sont des ouvrages légers de bois sombre et de métal mat, fixés à des appuis lisibles. Les cordages possèdent des attaches, un sens de tension et un chemin crédible vers leurs ancrages. Habille les supports autour du rig validé ; n’invente pas une branche qui déplace la barre ou une liane servant de collision invisible. Quelques toiles écrues servent d’abri, sans grandes bannières devant les figures. Le dessous des plateformes et les raccords au rocher comptent davantage qu’une accumulation de petits objets décoratifs. Aucun panneau explicatif permanent n’est ajouté.

**Trois compositions signatures.** Le « porche de pierre » est une large ouverture latérale dans le calcaire, dont un bord proche et une paroi éloignée créent une profondeur évidente dès le départ. Le héros traverse visuellement son espace ouvert, jamais une paroi occultante. La « cascade suspendue » marque le milieu : une chute d’eau mince suit une fracture sur le côté du canyon, avec un bassin et une zone humide réellement raccordés. Elle ne devient pas un rideau transparent couvrant tout l’écran. Le « belvédère des aigles » prépare la finale : une aiguille rocheuse dissymétrique, un arbre courbé au sommet et une plateforme sur une corniche voisine composent un repère vertical unique. Son sommet ne doit pas se confondre avec la tête de l’acrobate.

**Évolution des vingt-huit traversées.** Les huit premières présentent une entrée assez large, avec la brume surtout au fond et des parois offrant un contraste propre derrière le corps. Le porche de pierre se révèle par parallaxe au fil des prises. Entre neuf et dix-neuf, la gorge se resserre visuellement, les surfaces humides deviennent plus présentes et le son de la cascade annonce son apparition avant le passage. Les changements de plan donnent de la variété sans zoom brutal. Sur les neuf dernières, le canyon s’ouvre vers un bras de mer plus lumineux. La brume se déchire localement, le belvédère reste visible pendant plusieurs traversées et le ciel prend davantage de place. Le sentiment final est une sortie dans l’air libre, distincte du rassemblement urbain de MARINA.

**Vie et sensations.** Fais entendre les ailes, l’eau, les feuilles et des craquements de bois discrets. Le souffle à l’envol doit émerger d’un environnement qui se tait légèrement, puis laisser revenir les échos à la prise. Un singe peut vivre dans cet environnement, mais son aide reste le mécanisme de contact réel ; aucun animal décoratif ne procure un bonus accidentel. Quelques gouttes quittent une corniche après un passage proche, une feuille se soulève, un oiseau traverse une trouée lointaine. Ces réactions doivent être lisibles et rares. Leur calendrier n’ajoute ni obstacle imprévisible ni turbulence physique cachée. Lors d’une chute, l’humain rejoint la vraie surface, reste visible puis rencontre le requin dans une eau suffisamment claire pour comprendre la scène.

**Assets, visibilité et interdits.** Prévois un kit de roches karstiques avec variantes de silhouettes, une matière calcaire photographiée légalement, un masque humide contrôlé, quelques plantes à feuilles larges et des pièces de plateforme réutilisables. Un atlas de cascade animé sobrement peut suffire ; n’exige pas une simulation de fluide ou un volume de brouillard coûteux. Privilégie occlusion et éclairage statiques bien préparés. Vérifie en portrait que les trois repères dépassent réellement les masses qui les cachent et restent lisibles derrière les mouvements normaux. Interdis ici les routes, hôtels Art déco, grands yachts blancs, palmiers alignés et soleil rose sur skyline. Ne remplace pas ces éléments par leurs silhouettes identiques repeintes en vert. Les fenêtres de roche et les cascades restent des signatures d’AIRSHOW, non des accessoires à distribuer partout.

### III.3. REGATTA — l’archipel volcanique à l’heure bleue

**Intention et masses.** REGATTA quitte aussi bien la ville dorée que la gorge humide. Le spectacle se déroule dans un lagon volcanique ouvert, entouré d’îles basses et de reliefs basaltiques sombres. L’horizon est large, les bateaux et les voiles structurent l’espace, et le ciel du soir annonce une tempête restant au loin. Les masses principales sont des caps compacts, des terrasses de lave, une caldeira ouverte et des nappes d’eau séparant les îles. Évite de remettre une montagne conique à chaque intervalle de vingt mètres. L’archipel doit posséder une carte de silhouettes cohérente, des passages navigables et des côtes dont les plans se chevauchent réellement.

**Palette et lecture nocturne.** Construis la scène autour de bleu nuit `#172B46`, eau profonde `#173E57`, bleu de réflexion `#427B94`, basalte `#303B42` et gris volcanique `#59656B`. Les voiles écrues `#D7D6C5`, quelques coques corail `#B87563` et des lumières ambrées `#D6A35F` fournissent des accents. Le ciel conserve des valeurs distinctes : bleu ardoise, nuages plus sombres et un horizon encore lumineux. « Heure bleue » ne signifie pas écran noir. Le personnage doit rester lisible sans halo artificiel permanent ; ses volumes, ses mains et le receveur disposent d’un contraste suffisant. Une source d’ambiance froide et un léger remplissage plus neutre sont préférables à une énorme exposition qui blanchit les voiles et détruit le ciel.

**Matières et eau.** Le basalte a des cassures anguleuses, des colonnes de tailles variables et des zones polies par l’eau. Il reste différent du calcaire clair d’AIRSHOW, y compris sous un éclairage neutre. Les amarres sont usées, les ferrures ponctuellement brillantes et les coques possèdent un vrai pont, un bordé et une ligne de flottaison cohérente. Les voiles montrent des coutures et une tension orientée, avec un gonflement discret. L’eau oppose le calme protégé du lagon à un clapot plus marqué vers le large. Les reflets s’allongent puis se fragmentent selon les rides ; ils ne deviennent ni marbrures fermées ni chemins fluorescents uniformes. Les objets proches doivent sembler appartenir au même environnement lumineux, sans multiplier les rendus de réflexion temps réel.

**Trois compositions signatures exclusives.** Les « orgues englouties » ouvrent la course : un groupe de colonnes basaltiques, irrégulières et partiellement immergées, crée un rythme sombre sur une eau lisible. La « grande voile éventail » marque le milieu : un vrai multicoque de course ou un bateau de régate identifiable présente une voile majeure et deux plans secondaires. Ce bateau doit être suffisamment bien construit pour résister à sa place dans le cadre ; aucun triangle blanc générique ne peut le remplacer. La « couronne de la caldeira » termine le spectacle : un croissant volcanique accueille quelques pontons bas et une petite flotte éclairée. Cette silhouette ouverte offre un aboutissement géographique. Ne lui ajoute pas un autre phare, une arche calcaire ou un hôtel côtier.

**Évolution des trente-six traversées.** Les dix premières restent dans une zone protégée, avec peu de lumières et une composition claire autour des orgues. Le joueur comprend immédiatement le changement de monde grâce aux roches, à l’eau et aux voiles, même sans lire le nom du spectacle. Entre onze et vingt-quatre, la course découvre les passes entre les îles : le ciel s’élargit, le multicoque apparaît progressivement et les reflets de quelques feux de navigation deviennent visibles. Les douze dernières se dirigent vers l’ouverture de la caldeira. Une bande d’horizon claire sépare les roches des nuages, tandis que la flotte forme un groupe lisible. Le dernier saut conserve sa difficulté réelle ; la fête lumineuse et sonore n’est déclenchée qu’après sa réception.

**Météo et événements vivants.** La tempête donne une profondeur dramatique sans prendre le contrôle du jeu. Place son activité loin du couloir : nuages structurés, rideau de pluie localisé sur l’horizon, éclaircissement très modéré d’une portion de ciel. N’utilise ni flash blanc couvrant l’écran, ni caméra secouée en permanence, ni centaines de gouttes opaques devant les doigts. Les effets lumineux rapides disparaissent en mode réduit. Un bateau peut virer et laisser un sillage correctement orienté ; des spectateurs réagissent depuis un ponton ; quelques oiseaux rejoignent une île avant la nuit. Le vent audible suit les conditions et les actions, sans modifier secrètement la trajectoire autoritaire. La mer reste accueillante pour lire la nage, l’arrivée du requin et la récupération comique, sans sang ni ambiance horrifique.

**Caméra et espace de jeu.** Le lagon doit donner une sensation d’ouverture sans rapetisser le héros. Installe un cap proche sur un côté du cadre, des voiles au plan moyen et la caldeira au fond. Les mâts et haubans décoratifs restent hors du visage, de la trajectoire du corps et de la barre à prendre. Leur finesse doit tenir à la résolution mobile, sans scintillement permanent. La caméra ne tourne jamais avec une vrille pour contempler le bateau ; sa priorité demeure l’action et le receveur. Un moment calme après une prise peut laisser mieux lire un repère, mais aucune cinématique ne bloque la commande suivante. La réception finale doit fonctionner au même cadrage que sa préparation.

**Assets et exclusions.** Prépare un kit basaltique, quelques modules de ponton, un bateau de régate réellement fini, une matière de voile et des détails métalliques partagés. Les textures restent locales, leur provenance vérifiée et leur résolution justifiée par la taille écran. Utilise des formes éloignées simplifiées et des petits groupes de lumières émissives, pas des dizaines de sources avec ombres. Interdis les mêmes palmes alignées de MARINA, la même cascade d’AIRSHOW, les gratte-ciel roses, les parasols de plage et les roches toutes issues d’un unique cône recoloré. Les trois variantes peuvent modifier cadrage secondaire, météo et activité des bateaux, mais ne doivent pas reconstruire trois cartes lourdes ou transformer cette identité en une nouvelle côte urbaine.

### III.4. Contrat de production et validation commun

Commence chaque monde par une maquette de grandes masses depuis le vrai jeu. Pour trois prises consécutives au début, au milieu et à la fin, montre une image entière en 390 × 844 et en paysage : héros, receveur, commandes et repère doivent coexister. Un repère de 10 à 25 % de la largeur visible peut être utile ; la valeur n’est pas une obligation géométrique. Contrôle surtout l’occlusion réelle et la durée de lecture. Une projection mathématique dans le frustum ne suffit pas : les anciens phare et arche restaient cachés derrière la ville malgré ce test.

Charge seulement le monde choisi dans la scène active, avec construction coopérative, regroupements par zone, LOD et ressources partagées maîtrisés. Conserve le profil mobile équilibré, les captures asynchrones bornées et l’accueil fixe avec ses seuls oiseaux animés. Les décors ne doivent pas réintroduire une attente lourde avant PLAY ou trois mondes qui continuent à dessiner hors champ. Les assets mentionnés sont une liste de production à rechercher ou créer, pas des acquisitions déjà réalisées. Toute source extérieure exige licence, URL et empreinte. Valide enfin une vidéo continue comprenant envol, figure, ouverture, vraie prise et chute choisie dans chaque monde ; beauté et différenciation ne se déclarent pas à partir des seuls compteurs verts.

## IV. Architecture, rig, rendu et budgets mobiles

Ce volet complète la direction artistique. Il décrit des travaux futurs, sans prétendre qu’un changement de modèle ou de décor est déjà réalisé. Repars du dépôt vérifié au commit `83809f2`, puis relève la révision réellement utilisée. Le périmètre est le personnage et les trois mondes : conserve les commandes, les six figures, FLOW/Manual, la charge de 0,28 s, le risque de départ, les progrès et les recettes existantes. Une ambition cinématographique comparable dans son intention à une grande production exige ici une sélection rigoureuse de formes, éclairages et animations compatibles avec un téléphone.

### IV.1. Séparer trois notions aujourd’hui partiellement mélangées

Le jeu contient **trois shows**, **neuf routes** et **quatre secteurs physiques**, tous légitimes :

| Programme | Barres incluses | Traversées | Variantes |
|---|---|---:|---:|
| Marina | 0 à 20 | 20 | 3 |
| Airshow | 24 à 52 | 28 | 3 |
| Regatta | 56 à 92 | 36 | 3 |

`course.js` définit `BARS_PER_WORLD=24`, `WORLD_COUNT=4`, donc 96 barres. Le rail s’étend sur environ 566,88 unités. Airshow traverse les secteurs 1 et 2 ; Regatta les secteurs 2 et 3. **Ne remplace pas simplement WORLD_COUNT par 3** : cela supprimerait les barres 72 à 95 et rendrait la fin de Regatta inexistante. Ne recrée pas trois copies du parcours pour obtenir trois ambiances.

`bar.w` et `G.world` ne sont pas de simples couleurs. Dans `main.js`, ils interviennent dans le vent du secteur `BEACH_W`, les gains `wScore`, les médailles historiques, certaines reprises, les libellés, l’audio, les changements de secteur et les anciens tours sans fin. `worldSegs` découpe aussi les géométries à partir de ces quatre secteurs. Une renumérotation artistique peut donc modifier une trajectoire ou un fichier de sauvegarde sans intention explicite.

Introduis une identité de présentation séparée, par exemple `environmentId`, issue du show sélectionné. `show-programme.js` expose déjà `snapshot.environment` : exploite ce contrat plutôt que d’inférer le biome depuis l’indice d’une barre. Conserve `sectorId=bar.w` pour la physique et la compatibilité ; garde `showId` et `variant` pour les objectifs. Les trois variantes d’un même show partagent son environnement, avec des variations locales lisibles. Les outils de parcours complet sans show utilisent une table de présentation explicite et documentée.

### IV.2. Contrat des environnements, sans effet secondaire physique

Crée un contrôleur de présentation borné, par exemple doté de `prepare(id)`, `activate(id)`, `update(context)`, `inspect()` et `dispose()` : cette API est proposée, elle n’est pas déjà fournie par le dépôt. Le contexte reçoit le show, le secteur, la caméra et les événements réels. Aucun module de biome ne modifie les positions, vitesses, amplitudes des barres, seuils de prise, anneaux, score ou gravité. Distingue dans l’audio la couleur d’ambiance du biome et les événements mécaniques. Choisis explicitement l’ambiance prioritaire ; évite deux systèmes concurrents qui se remplacent à chaque changement de secteur.

Donne au contrôleur la propriété explicite du ciel, du brouillard, de l’environnement réfléchi, de la lumière, de l’eau visuelle et des groupes de décor. L’ancien `applyMood` fondé sur X global et les appels de district ne doivent pas rétablir la côte générique au milieu du nouveau show. L’évolution d’ambiance utilise une progression locale au spectacle ; un passage entre secteurs physiques garde le même monde artistique. Vérifie particulièrement Airshow lors du passage 47→48 et Regatta lors du passage 71→72. Les secteurs conservent leurs règles de vent et de score.

Le panorama urbain actuel `sky/coastal-dusk.webp` ne doit plus apparaître derrière Airshow ou Regatta, ni dans leurs reflets. Fournis pour chaque biome un ensemble cohérent ciel/horizon/soleil/IBL/brume/eau, relié à ses grandes formes. Un fond de ville conservé derrière quelques rochers ramènerait les trois spectacles au même lieu. Les aperçus fixes du menu doivent représenter ces mêmes mondes sans charger leurs ressources 3D.

Expose dans le contexte la force et la direction du vent réellement appliqué à la trajectoire, selon les unités du moteur. Les indices utiles — toile, feuillage, manche à air, son — suivent ce signal, y compris dans la gorge matinale. Sépare-le de la tempête décorative de Regatta : elle ne doit annoncer ni rafale fictive ni turbulence invisible. Le secteur physique 2 étant partagé par Airshow et Regatta, cette distinction exige un test dans les deux environnements.

La bible artistique peut organiser Marina, gorge littorale karstique pour Airshow et lagon basaltique crépusculaire pour Regatta. Leur différence doit exister dans la silhouette du terrain, les matériaux, l’échelle des constructions, la profondeur atmosphérique et la lumière. Un simple filtre coloré sur la même promenade ne satisfait pas la demande. Les passerelles, mâts et points d’appui conservent cependant leur géométrie fonctionnelle réelle.

Les raccords concernent `world.js`, `world-landscape.js`, `coastal-city.js`, les helpers décoratifs et `scene.js`. Préserve la construction coopérative, l’ordre déterministe et les pools bornés. Garde le seul biome actif résident par défaut ; un préchargement CPU borné du suivant peut être évalué après mesure, sans construction GPU de trois mondes. Partage les matériaux véritablement communs. Instancier trois mondes complets puis masquer deux groupes consomme toujours mémoire et chargement. Documente la propriété de chaque géométrie, texture et environnement PMREM pour libérer une scène sans détruire une ressource partagée.

La mer de chute, actuellement à Y−8,35, le ponton et le chenal libre restent cohérents. Roches et arches ne traversent pas le couloir humain ni la ligne de réception. Le singe garde sa barre et son contact causal ; le requin rejoint la vraie position de tête. Les accessoires ne deviennent pas des obstacles invisibles. Les effets d’occlusion ne rendent jamais transparente la barre tenue ou la receveuse pour masquer une erreur de composition.

### IV.3. Contrat du nouveau personnage et des masses

Le personnage actuel utilise des groupes articulés, surfaces continues déformées, vêtements ajustés et morphs. Un GLB réaliste n’est donc pas un remplacement interchangeable par son seul nom de fichier. Avant intégration, fournis un inventaire : unités, taille, axes, pose de référence, hiérarchie, articulations, sockets de paume, matériaux, variantes, textures, licence et provenance. Un seul acteur jouable doit être actif ; le pool des identités reste borné.

Construis un adaptateur entre ce rig et `player.js`, `motion.js`, `trick-choreography.js`, `character-articulation.js` et `player-metadata.js`. Il expose les épaules, coudes, poignets, hanches, genoux, chevilles, tête et deux points de prise. Un bras orienté localement en +Y dans le rig actuel ne reçoit pas aveuglément les quaternions d’un os exporté selon un autre axe. Définis les transformations de référence et teste leur composition, notamment le pitch et la vrille non repliés, ainsi que la rotation globale du héros.

Préserve l’autorité de la trajectoire COM et de l’orientation moteur. Les animations déplacent les membres autour du centre de masse ; elles ne corrigent pas un vol raté par une translation cachée. `getCOM`, `getInertia` et `getInertiaAboutAxis` s’appuient sur des segments anatomiques pondérés, pas sur le nombre de triangles de peau ou de tissu. Garde un proxy anatomique explicite. Si les proportions changent réellement, recalibre portée, masses, inerties et butées ; si seuls les vêtements changent, ne leur attribue pas arbitrairement la masse d’un second corps.

L’IK doit conserver des longueurs fixes, des coudes plausibles et une adaptation scapulaire bornée. N’augmente pas discrètement la portée pour réussir une recette. Vérifie toutes les frames attachées, la charge profonde et l’attente du singe, pas uniquement la pose de réception. Les seuils existants de paumes ≤1 mm et COM visuel ≤5 mm restent des critères utiles. L’admission garde ses contrôles géométriques ; une texture réaliste ne valide aucun contact. Les identifiants de figures, scores et sauvegardes gardent leur signification.

### IV.4. Pièges concrets de Three r160 et glTF

Épingle Three et les addons à la même révision. La compatibilité d’une documentation récente ne suffit pas : consulte les sources r160. `GLTFLoader` r160 accepte KTX2 via `setKTX2Loader` et Meshopt via `setMeshoptDecoder`, avec `EXT_meshopt_compression` ; ne suppose pas la prise en charge d’une extension plus récente au nom voisin. Configure `KTX2Loader.detectSupport(renderer)` après la création volontaire du renderer ; livre le transcodeur JS/WASM local correspondant. Le téléchargement d’un GLB seul ne prouve pas que ses extensions, textures et décodeurs sont disponibles hors ligne.

Valide l’asset avec le validateur Khronos. Préserve bind matrices, inverse bind matrices, noms et poids. Le calcul standard de skinning r160 exploite quatre influences par sommet : exporte des poids normalisés compatibles. Pour dupliquer un personnage skinné, utilise `SkeletonUtils.clone` sur un sous-arbre contenant les meshes et leurs os ; un clone générique peut partager le mauvais squelette. Supprime les pistes de translation racine qui concurrenceraient la physique. Le retargeting exige des tests de pose et de mouvement, pas une correspondance superficielle de noms.

Les textures de couleur et d’émission utilisent l’espace colorimétrique approprié ; normales, rugosité et masques restent des données. Les textures remplacées manuellement sur un matériau glTF doivent respecter son orientation, dont `flipY=false` dans le loader r160. Vérifie tangentes, normal maps et coutures sur les vrais six gestes. Recalcule des bornes de peau pertinentes : les bornes de repos ne suffisent pas aux membres animés. Au passage d’un anneau, conserve la mesure précise des sommets déformés ; pour la caméra et le culling, utilise une enveloppe conservatrice moins coûteuse. Ne remplace pas ces deux besoins par un scan intégral permanent.

### IV.5. Référence mesurée et budgets communs à tous les métiers

Archive les données de `83809f2` et les rapports de rendu précédents. La vue portrait 390 × 844 étudiée utilise une cible 585 × 1266 à DPR 1,5, FXAA, ombre 1024 et bloom désactivé : environ 155 appels scène, 158 au total. Le paysage observé est à 181/184. Le DPR 2 produirait 1 316 640 pixels contre 740 610 au profil équilibré ; cette réduction d’environ 43,75 % concerne les pixels, pas un gain FPS mesuré sur téléphone.

Les targets couleur de la vue équilibrée ont été estimées à 11,85 Mo et celles de High à 30,72 Mo dans ce rapport. Ce n’est pas la mémoire GPU totale. Les mesures CPU Node, les images Chromium/SwiftShader et les recettes à horloge contrôlée restent utiles pour comparer des calculs ou vérifier des comportements ; elles ne deviennent pas des mesures thermiques d’un appareil mobile.

Les valeurs ci-dessous sont une enveloppe initiale proposée. Calibre-les sur la tranche verticale et les appareils disponibles. Un arbitrage doit donner le coût, l’amélioration visible et les résultats avant/après. Garde un seul tableau contractuel : les métiers ne choisissent pas chacun un plafond contradictoire.

| Poste | Cible de départ proposée | Vérification |
|---|---|---|
| Shell avant PLAY | ≤ 55 Kio JS bruts et ≤ 25 Kio gzip local ; accueil visible sélectionné ≤ 250 Kio transférés | Addition de tous les chunks et images effectivement reçus, protocole réseau indiqué |
| Menu | Zéro Three, player, atlas, HDR, fichier sonore, lecture audio ou WebGL avant l’intention | Trace réseau et contextes, cache neuf puis service worker actif ; petit gestionnaire du geste audio autorisé |
| Premier PLAY | Viser ≤ 6 Mio compressés pour noyau + héros choisi + monde actif ; alerte à 8 Mio | Répartition des octets, temps de décodage/upload/compilation séparés |
| Installation complète | Enveloppe d’étude 12–20 Mio pour deux héros et trois mondes | Inventaire exact puis ajustement documenté ; les sources HD sont exclues |
| Héros en jeu | LOD principal 20–30k triangles ; proche 35–50k ; lointain 7–12k | Silhouette et déformation avant/après à tailles projetées identiques |
| Rig de rendu | Étudier 40–70 os, plafond de travail 80 ; quatre influences par sommet | Temps de pose/skinning et continuité des contacts |
| Matériaux du héros | Viser 6–10 soumissions de matériau dans une passe principale | Compter aussi ombres et passes dans le total de frame |
| Ensemble de la frame | Viser 160–180 appels en portrait et 180–200 en paysage ; alerte au-delà de 220 | Toutes les passes, ombres, transparence et post-traitement incluses |
| Ressources résidentes | Étudier textures ≤ 80 Mio et géométrie ≤ 16 Mio ; targets ≤ 32 Mio dans la vue mobile de référence, puis plafond spécifique à chaque résolution/preset | Estimation détaillée avec mips, profondeur, ombres et buffers ; autres postes déclarés |
| Fluidité | Cible 60 images/s, palier modeste 30 images/s stable | Distribution réelle et évolution sur au moins 10 minutes, modèle d’appareil déclaré |
| Temps par frame | Viser p95 ≤ 16,7 ms au profil 60 ; ≤ 33,3 ms au profil 30 | p50/p95/p99 et dépassements ; aucun seuil déplacé après mesure |
| Tranches de préparation | Viser des unités coopératives < 8 ms, documenter chaque exception longue | Chronologie native, longues tâches et phase exacte |

Ces cibles ne donnent pas un droit à régresser lorsque la référence est plus légère. Les tailles de transfert, les tailles des fichiers, le heap JavaScript et la résidence GPU sont des grandeurs différentes. Une texture RGBA8 de 1024² avec sa chaîne de mips approche 5,33 Mio ; une 2048² approche 21,33 Mio. Un petit WebP ne change pas cette arithmétique une fois décodé en RGBA. KTX2 peut modifier le format résident effectif : relève le format réellement choisi, sans supposer un ratio universel.

Le plafond mobile de 32 Mio pour les targets ne s’applique pas à toute fenêtre. À 1280 × 800 CSS et DPR 1,5, les deux seules couleurs HalfFloat de 1920 × 1200 occupent déjà environ 35,16 Mio avant profondeur et ombres. Pour les grandes vues, fixe une enveloppe distincte depuis l’inventaire réel, ou ajuste explicitement le budget de pixels/DPR avec une comparaison visuelle. Ne prescris pas simultanément une résolution et une limite mémoire arithmétiquement incompatibles.

La priorité d’optimisation suit la taille projetée : supprimer détails lointains invisibles, ombres secondaires, surdessin transparent et matériaux redondants avant de sacrifier les mains, le visage ou la continuité des articulations. Utilise instanciation et regroupements par zones ; une fusion géante qui empêche le culling peut coûter plus qu’un petit nombre d’objets bien découpés. Le LOD possède une hystérésis et ne saute pas devant le visage pendant un envol.

Préserve le profil équilibré avant de développer des options High. N’ajoute pas systématiquement SSAO, SSR, profondeur de champ, motion blur ou bloom. Une bonne lumière précalculée, un environnement cohérent et des normales correctes sont souvent plus utiles. Garde une seule conversion de sortie cohérente avec l’ordre des passes déjà livré ; examine aussi l’image sous éclairage neutre pour que le tone mapping ne cache pas les erreurs de matières.

Teste séparément les couches coûteuses : cheveux, feuillage, cascade, brume et pluie. Compare chaque effet activé/désactivé à caméra identique, avec temps GPU lorsqu’il est accessible et cadence réelle. Un faible nombre de draw calls peut encore couvrir plusieurs fois tous les pixels. Sur Balanced, évite l’empilement de transparences couvrant largement le héros ; privilégie des effets localisés, de la profondeur précalculée et des masques limités. L’atmosphère doit enrichir la distance, pas blanchir les articulations ou l’indicateur de départ.

CPU et GPU se recouvrent : ne les additionne pas mécaniquement. Si les queries GPU asynchrones ne sont pas disponibles, indique « GPU non mesuré ». `performance.now()` autour de `render()` mesure une soumission CPU, pas l’achèvement GPU. Un inventaire de ressources est une estimation explicable, jamais une lecture magique de la VRAM totale du téléphone.

### IV.6. Charger et animer selon la visibilité

Conserve l’accueil fixe : zéro contexte WebGL, aucune importation du moteur, aucun héros construit avant Play. Seuls les petits oiseaux autorisés animent l’image ; respecte Reduced Motion. Préserve le choix le plus récent pendant l’attente, le retry d’import, les settings, Daily et le retour sans boucle de rendu résiduelle. `bootstrap.js`, `menu-shell.js`, `menu-state.js` et `main.ready` constituent le contrat de chargement, pas un détail à contourner pour précharger les trois nouveaux mondes.

Un petit contrôleur audio peut être présent dans le shell pour créer ou reprendre l’AudioContext directement dans le geste PLAY/Daily. Il ne télécharge ni ne joue les fichiers sonores au menu froid et n’y ouvre pas de contexte avant l’intention. Préserve cette activation dans le geste : la déplacer après un import ou un `await` peut perdre l’autorisation de lecture sur iOS. Au retour HOME, le contexte peut rester disponible mais toute sortie sonore doit être arrêtée immédiatement.

Prépare le personnage choisi puis le show actif, avec vrais points de suspension entre tâches. N’emballe pas un constructeur bloquant dans une Promise pour le déclarer asynchrone. Précompile progressivement les matériaux nécessaires après Play ; ne déclenche pas une énorme compilation monolithique pendant le menu. Conserve les optimisations de matrices et de caméra déjà prouvées.

Ajoute des LOD fondés sur la taille projetée, avec hystérésis. Le héros proche conserve silhouette, mains et visage ; le fond perd d’abord microgéométrie, ombres et transparences. Réduis les mises à jour de figurants éloignés, jamais les règles du joueur. Les cibles actives gardent leur simulation déterministe120 Hz. Un manteau ou des cheveux ne justifient pas une simulation textile complète mobile ; préfère une déformation contrôlée, testée contre les pénétrations.

### IV.7. Mesure honnête, publication et critères de réception

Compare à appareils, scènes, réseau et durée identiques : Android intermédiaire, iPhone supporté, portrait/paysage, froid/chaud, trois biomes et six figures. Rapporte p50/p95/p99, entrées vers réponse visible, mémoire estimée, appels, triangles, tâches longues et pertes de contexte. Pour le GPU, utilise `EXT_disjoint_timer_query_webgl2` si disponible : récupère le résultat plus tard, rejette les échantillons disjoints et nettoie les queries. Sans extension, indique « non mesuré » ; ne transforme pas `performance.now()` autour de render en temps GPU.

Conserve les photos événementielles : aucun readback ou encodage à chaque réception. Une lecture synchrone vers un TypedArray ou une attente bloquante peut créer un arrêt perceptible. Garde le chemin WebGL2 déjà livré : `readPixels` vers PBO, fence puis polling différé et transfert CPU borné, avec annulation des jobs dépassés. Mesure séparément la soumission, l’attente GPU, le transfert final et l’encodage ; le PBO ne garantit pas un transfert final gratuit. Préserve le repli WebGL1 borné. Les recettes déterministes prouvent des transitions et contacts, pas la fluidité thermique d’un téléphone.

Préserve enfin la publication unique, les archives et le hors-ligne. La référence actuelle possède 69 URL runtime, un manifeste public version 3 et un manifeste offline version 2 : ces deux numéros ne sont pas interchangeables. Versionne aussi les nouveaux assets et décodeurs, vérifie la première mise à jour sous ancien service worker puis hors ligne, et garde l’ancien cache complet jusqu’à préparation du nouveau. Aucun `.nojekyll`, dossier caché ou métadonnée commençant par un point ne devient ressource runtime. Les trois jobs QA doivent publier des manifestes exactement identiques avant déploiement.

Livre une comparaison du personnage aux mêmes poses/caméras, une preuve que les trois mondes sont reconnaissables sans leur titre, le rail de 96 barres inchangé, les neuf routes complètes et les invariants de contact. Aucun progrès, score ou géométrie fonctionnelle ne change pour réussir un test esthétique. Commence par un acteur et un biome représentatifs validés sur téléphone ; généralise ensuite les mêmes contrats aux deux identités et aux trois environnements.

## V. Outils gratuits, pipeline reproductible et livraison des assets

Ce volet est une consigne de réalisation future. Il ne prétend pas que les nouveaux personnages, les trois mondes ou leurs optimisations existent déjà. Commence par un état mesuré du dépôt, puis conserve un master éditable, une dérivation mobile reproductible et une preuve des fichiers réellement utilisés dans le jeu.

### V.1. Vérifier les outils avant de promettre leur usage

Audit effectué le 29 novembre 2026 : Blender **4.3.2**, Node **24.22.3**, Python **3.12.14**, ImageMagick **7.1.1-43** et FFmpeg **7.1.5** sont disponibles. Le paquet installé est **Three.js 0.160.0, REVISION 160**. Les exécutables `gltf-transform`, `gltf-validator`, `toktx`, `basisu` et `ktx` ne sont pas dans le PATH ; les paquets glTF Transform, glTF Validator et meshoptimizer ne sont pas installés dans les deux projets Node. Le test `find_spec('mpfb')` dans Blender démarré avec sa configuration usine est négatif : cela ne prouve pas l’absence d’une extension installable ailleurs, mais interdit d’annoncer MPFB prêt.

Refais ces détections au démarrage du chantier. Installe les outils gratuits manquants dans un environnement de production séparé, après vérification de leurs versions ; épingle versions, archives et empreintes. Ne télécharge pas automatiquement une version « latest » pendant un build de publication. L’absence d’un outil doit produire un diagnostic explicite et une étape d’installation documentée, jamais une réussite simulée.

### V.2. Fabriquer un master humain, puis son dérivé jouable

Crée dans Blender/MPFB un fichier master par personnage avec morphologie, squelette, poids, vêtements, coiffure, matériaux, références et échelle. Conserve les identités choisies. Un rendu plus réaliste doit venir de la géométrie, des matières, de l’éclairage et de l’animation ; ne remplace pas le visage jouable par une photographie étrangère ou une identité générée uniquement pour le menu. Présente honnêtement ces portraits comme des rendus du personnage, jamais comme un scan humain vérifié.

Garde le master haute définition hors du paquet web. Construis une retopologie de production et plusieurs LOD : boucles articulaires cohérentes autour des épaules, hanches, coudes et genoux ; volume suffisant pour les silhouettes proches ; détails fins transférés dans les textures. Décime seulement après inspection des déformations. Les os, paumes, appuis, poids physiques et contraintes de prise ne changent pas silencieusement avec un LOD. Teste flexion forte, bras levés, carpé, écart, vrille et réception ; compare les vêtements sur des séquences, pas seulement une pose debout.

Bake depuis le master vers le maillage runtime : couleur sans ombres peintes, normales tangentes, rugosité et occlusion modérée. Utilise des UV sans collisions involontaires, une densité adaptée au cadrage, une marge de bake et des tangentes cohérentes. Respecte le workflow métallique/rugosité de glTF : couleur en sRGB, normales et données en espace linéaire ; ORM peut regrouper occlusion/roughness/metallic dans R/G/B lorsque les UV et résolutions le permettent. Ne fusionne pas des cartes incompatibles uniquement pour réduire leur nombre. Les cheveux et cils demandent une vraie revue des masques alpha et du coût de transparence.

### V.3. Sélectionner des ressources gratuites avec leurs vraies licences

Les assets de **Poly Haven**, **ambientCG** et les pages d’assets **Kenney** sont proposés sous CC0 ; conserve néanmoins la licence du téléchargement précis. MPFB distingue son code GPL des assets graphiques du cœur CC0 ; les vêtements ou accessoires communautaires peuvent avoir d’autres conditions. Vérifie chaque fichier tiers. Les ressources Kenney ou Quaternius peuvent être excellentes pour la structure et les références tout en demandant une adaptation artistique ; leur gratuité ne garantit pas un rendu photoréaliste.

Pour **Quaternius**, distingue le téléchargement Standard gratuit des éditions étendues éventuellement payantes : ne compte pas les animations d’une édition non acquise. Pour **Mixamo**, la FAQ Adobe indique un accès gratuit avec Adobe ID et une utilisation royalty-free dans des projets ; ce n’est pas une licence CC0. Vérifie les conditions applicables avant toute redistribution de fichiers sources ou inclusion dans un dépôt public. Privilégie les sources CC0 quand le livrable contient les assets bruts. Aucun abonnement, API payante ou service externe au runtime n’est nécessaire. Un téléchargement bloqué ne justifie ni contournement ni attribution inventée : change de source ou documente une fabrication originale.

### V.4. Exporter et compresser sans casser Three r160

Crée un script d’export Blender et un script de dérivation Node pilotés par un manifeste. Une fois ces scripts créés et les outils épinglés, le parcours doit être relançable, par exemple :

```sh
blender --background assets/master/characters.blend --python tools/export_runtime.py
tools/node_modules/.bin/gltf-transform inspect build/raw/character.glb
node tools/build-runtime-assets.mjs --manifest assets/sources.lock.json
node tools/validate-runtime-assets.mjs build/runtime
```

Ces deux derniers scripts sont à écrire : ils doivent valider réellement les fichiers et terminer en erreur sur licence absente, hash divergent, extension non supportée ou rapport glTF invalide. Utilise glTF Validator pour le format, puis des tests de chargement et de rendu pour les matériaux, le rig et les paumes : un GLB valide ne garantit pas une bonne animation.

Évalue `dedup`, `prune` et Meshopt séparément. Ne lance pas aveuglément une commande globale qui recomprime les textures déjà optimisées. Ne cumule pas Draco et Meshopt sur la même géométrie par principe. Compare taille transférée, temps CPU de décodage, mémoire et qualité avant/après.

Les sources locales de r160 contiennent `GLTFLoader.setMeshoptDecoder`, `setKTX2Loader`, `EXT_meshopt_compression` et `KHR_texture_basisu`. Elles ne prouvent pas la prise en charge d’une nouvelle extension `KHR_meshopt_compression`. Inspecte donc les extensions émises et épingle un export compatible **EXT** ; sinon conserve temporairement un GLB non compressé. Branche explicitement le décodeur Meshopt et un `KTX2Loader.detectSupport(renderer)` après création du renderer. Livre localement le wrapper et le WASM Basis compatibles, dans les inventaires hors ligne. Le loader actuel ne les active pas automatiquement.

Pour KTX2/Basis, compare ETC1S, souvent intéressant pour petites couleurs de décor, et UASTC pour normales, visages ou masques sensibles aux artefacts. Le choix dépend du contenu ; ne proclame pas un gain universel. Vérifie alpha, mipmaps, espace couleur et transcodage sur les navigateurs ciblés. Garde un chemin de repli documenté si nécessaire, sans télécharger simultanément les deux variantes. Une petite image WebP peut encore occuper beaucoup de mémoire GPU après décodage : mesure les deux budgets.

### V.5. Tracer master, runtime, portrait et mondes

Chaque entrée doit porter identifiant stable, auteur, URL source, licence, date, SHA-256 du téléchargement, hash du master, version des outils, paramètres de transformation, dépendances, tailles et hash du résultat. Le script vérifie ces correspondances. Les portraits sont exportés hors ligne depuis la même identité et les mêmes vêtements que l’acteur livré ; relie explicitement leurs empreintes. Conserve les crédits même lorsque CC0 ne les impose pas.

Prépare trois packs autonomes correspondant aux trois directions artistiques retenues, chacun avec géométrie, matières, éclairage, sons et aperçu. Ne transforme pas un seul décor en trois mondes par changement de teinte. Sépare un noyau partagé mesuré des ressources propres à chaque monde ; ne duplique pas les mêmes textures sous trois noms. Les manifestes déclarent les dépendances exactes et leur build.

N’utilise ni l’ancien nombre d’assets, notamment **69**, ni une ancienne métadonnée de décor comme preuve de préparation. Pour la scène active, `ready` signifie fichiers décodés, ressources GPU préparées et cartes effectivement attachées aux bons matériaux. Le contrat historique « cinq cartes par acteur » peut évoluer si ce pipeline apporte mieux : annonce le nouveau contrat, adapte les vérifications aux ressources nécessaires et teste leurs pixels réels. Ne réduis pas l’assertion à « au moins une texture » pour faire passer les tests.

Distingue quatre états : octets téléchargés, pack complet en cache, ressources décodées, scène jouable. Le marqueur global hors ligne concerne la complétude du cache de la release ; il n’exige pas de décoder ni de construire tous les mondes dans la scène. Inversement, une scène jouable en ligne ne garantit pas que tous ses fichiers sont prêts pour un rechargement hors connexion. Conserve ces significations dans les tests et les réglages.

### V.6. Accueil léger, demandes concurrentes et PWA

Conserve l’accueil HTML sans moteur. Chaque monde a un aperçu responsive `picture` AVIF/WebP avec repli, dimensions réservées et texte accessible. Télécharge seulement l’image choisie et sa taille utile ; change l’aperçu lors du choix utilisateur, sans WebGL. Priorise l’image visible, pas les trois univers et toutes leurs résolutions. Les seuls mouvements du menu restent les oiseaux CSS, suspendus lorsque la page est cachée et respectant `prefers-reduced-motion`.

Au vrai PLAY, charge le noyau, l’acteur choisi et le monde choisi. Utilise une clé d’intention comprenant personnage, monde, variante et build, une promesse partagée pour les requêtes identiques et un numéro de génération. Un choix plus récent annule les fetch annulables via AbortController ; les imports non annulables et décodages terminés tardivement sont ignorés s’ils sont dépassés. Une ancienne intention ne peut ni afficher un mauvais acteur ni lancer une partie. Dispose uniquement les ressources non partagées inutilisées. Affiche progression compréhensible, statut annoncé et RETRY opérant après une vraie erreur réseau ou de décodage.

Conserve la priorité réseau : accueil minimal à l’installation ; ressources de la partie avant le warmup ; téléchargement hors ligne en tâche de fond après activation et première peinture. Étends le protocole PWA avec des états internes par pack, tout en conservant une action de préparation complète des deux héros et des trois mondes. Le marqueur global READY exige cette complétude. Un statut par pack peut être utile dans les réglages ; garde l’accueil et le jeu sobres. Le téléchargement complet reste de priorité basse après la première peinture jouable et ne précharge pas trois scènes GPU. Un pack incomplet n’est jamais déclaré jouable hors ligne. Garde les anciens caches jusqu’à validation complète du remplacement ; conserve les URL exactes hashées/versionnées et les sauvegardes. Teste interruption, reprise, changement de monde pendant chargement, espace insuffisant, mise à jour et premier acteur encore jamais utilisé hors ligne.

### V.7. Budgets et réception du pipeline

Applique les cibles communes du chapitre IV.5 : accueil sélectionné ≤250 Kio transférés, budget du premier PLAY puis inventaire complet distincts, aucun préchargement des trois mondes avant l’intention. Mesure séparément réseau compressé, textures GPU avec mipmaps, géométrie, décodage et compilation. Ajuste après prototype avec preuves, sans diminuer silencieusement la qualité. Publie des résultats sur téléphone réel quand disponibles ; les captures à horloge contrôlée ne mesurent pas son FPS.

Livre master, scripts, licences, hashes, rapports Validator, inventaire par pack et comparatifs reproductibles. Accepte le pipeline seulement après lecture des vrais portraits, gros plans, six figures et vidéos dans chaque monde, avec absence de régression des prises, de l’accessibilité, des records et du hors ligne.

## VI. Acceptation indépendante : images, mouvement, mobile et publication

Ce chapitre prescrit les preuves à produire lors des futurs travaux ; il ne certifie aucune amélioration déjà réalisée. Lors de la réalisation, partir du commit de référence et identifier les artefacts exacts. La préparation de ce document n’est pas une exécution de cette refonte. Distinguer quatre conclusions : validité fonctionnelle, qualité artistique, performances sur appareils identifiés et conformité de la publication. Aucune ne remplace les trois autres.

### VI.1. Fixer la référence et supprimer les contradictions historiques

L’ancien méga-prompt décrit plusieurs états successivement remplacés. Il demandait de conserver un monde WebGL animé au menu : le contrat livré exige désormais un accueil en image fixe, seuls les oiseaux légers animés, sans Three, main, player ni contexte WebGL avant PLAY/Daily. Après HOME, la boucle du moteur et le rendu s’arrêtent. Ne réintroduire ni studio de portraits ni préchargement 3D déguisé.

Les anciennes longueurs 10/14/18, les progrès v2 courants, le bootstrap chargeant déjà la scène et la cible initiale de 400 Ko gzip ne constituent plus les attentes. La référence actuelle possède 20/28/36 traversées, des progrès/Daily v3 et des archives v1/v2 séparées. Le contrôle du départ est un vrai risque de relâchement : FLOW ouvre les figures, mais ne garantit pas un départ EARLY/LATE. Ne rétablir ni succès automatique à toute phase, ni QTE GRAB.

L’ordre OutputPass→FXAA, le sens du salto conservé entre formes, les portraits HTML et la lecture photo asynchrone ont déjà reçu des corrections. Les protéger au lieu de les annoncer comme nouveautés. Les vieux nombres de prises, fichiers ou pixels sont des descriptions de preuves datées, pas des constantes éternelles.

### VI.2. Faire reconnaître trois identités dans les vraies images

La bible doit matérialiser trois directions : **Marina**, ville Art déco chaude ; **Airshow**, canyon de jungle vertical avec brume ; **Regatta**, archipel basaltique nocturne, voiles et tempête au large. Ce sont trois organisations de l’espace, pas trois villes recolorées. Pour chacune, définir masses dominantes, horizon, relief, rapport eau/terre/ciel, végétation, profondeur, lumière, matières, mouvement ambiant et détails proches. Montrer où la trajectoire du héros et le receveur restent lisibles.

Constituer neuf courts extraits représentatifs : trois moments de parcours par biome, comprenant départ, milieu et zone dense. Utiliser les caméras réellement jouées, à la taille d’un téléphone. Mélanger leur ordre, masquer seulement noms/HUD dans une copie et demander à trois relecteurs extérieurs à la fabrication, si disponibles, de les classer, d’expliquer leurs indices et de signaler leurs hésitations. Garder les fichiers intégraux et les réponses brutes ; une petite revue ne devient pas une statistique universelle.

Recommencer avec des copies en noir et blanc. La silhouette du canyon, les ruptures basaltiques, le dessin du rivage et les masses urbaines doivent encore différencier les lieux. Examiner aussi des images réduites : horizon, proportions et plans de profondeur doivent survivre à la disparition des microtextures. Une paire régulièrement confondue déclenche une reprise de composition, même si les noms, couleurs ou particules diffèrent. Ne pas choisir uniquement les trois meilleures vues publicitaires.

### VI.3. Accepter les héros à plusieurs distances

Préparer, pour Marc et Claire, un turntable neutre de face, trois quarts, profil et dos, puis des gros plans du visage, des mains et des articulations. Le studio sert à diagnostiquer la géométrie ; il ne remplace pas la preuve en jeu. Conserver les identités adultes, les volumes du crâne, le raccord cou/épaules, les paupières et le regard. Vérifier cheveux, oreilles, col et vêtements sous plusieurs directions lumineuses, sans masquer les défauts par le cadrage.

Pour les six familles — groupé, tendu, vrille, carpé, écart et salto-vrille — montrer une pose représentative issue d’une vraie séquence, sous plusieurs angles. Ajouter silhouettes noires et images en taille native : les formes doivent se distinguer par les membres et les axes, pas par une étiquette ou un compteur. Filmer aussi charge, extension, vol ouvert, sortie et absorption. Chercher les coudes qui se retournent, poignets cassés, jambes figées, épaules qui sautent et vêtements qui traversent la peau.

La référence GTA apporte des qualités observables : anatomie, matières, mise en scène, profondeur et cohérence lumineuse. Elle ne promet ni parité console ni reproduction d’assets propriétaires. Une tête détaillée sur un corps raide échoue ; un personnage beau seulement dans un rendu hors ligne échoue également.

### VI.4. Vérifier la peau et les shaders sans surenchère

Contrôler la peau dans une lumière neutre, puis dans les trois biomes : carnation stable, distinction diffuse/reflet, roughness crédible, lèvres humides sans aspect plastique, yeux lisibles sans émission artificielle. Les pores ne doivent pas dominer à distance ; le lissage ne doit pas effacer les volumes. Séparer albedo sRGB des normales et données linéaires. Vérifier tangentes, orientation des normales, canaux empaquetés, coutures UV et mipmaps des cheveux.

Examiner aussi albedo seule, normales et roughness séparément : un reflet mal placé ne se corrige pas en peignant une ombre dans la peau.

Une approximation de diffusion sous-cutanée doit être évaluée avec et sans effet, à exposition identique, puis mesurée sur appareil. Ne pas ajouter transmission, couches transparentes ou shaders coûteux simplement parce qu’ils portent un nom réaliste. Tester les teintes sous lumière chaude, contre-jour et nuit : éviter le visage orange uniforme, le bleu mort ou les orbites noires. Les détails fins doivent justifier leur coût dans le plan réellement joué.

### VI.5. Croiser mouvement visible et invariants physiques

La revue artistique et les mesures utilisent le même rig final. Croiser biomes, deux gabarits, six familles, changements interrompus, charges, phases limites et contacts prolongés. Inclure les petits rayons de suspension et les anciens témoins de saturation, notamment le préfixe réel menant à la barre 38. Ne pas supprimer une fixture parce que le nouveau film semble meilleur.

Conserver les seuils établis : paumes attachées à moins de 1 mm, COM rendu à moins de 5 mm, admission par les vraies mains, trajectoire balistique et impulsions bornées. Vérifier la continuité à la prise puis pendant tout le balancement, pas seulement à l’instant d’accrochage. Examiner orientations, vitesses et énergie : un déplacement continu peut encore cacher une inversion brutale ou une accélération invraisemblable. Les aides de jeu restent explicites ; ne revendiquer pas une conservation physique que leur couple assisté ne respecte pas.

Aucun changement de biome ne justifie seul de déplacer le héros, agrandir sa portée ou transformer silencieusement les coordonnées. Si un relief nécessite une transformation physique, ouvrir d’abord une décision avec l’intégrateur et le propriétaire gameplay : espaces, unités, contacts, gravité et tests doivent être spécifiés ensemble. Les bornes exactes des anneaux utilisent les vrais maillages rendus, accessoires compris.

### VI.6. Prouver une prise en main accessible et un risque compréhensible

Faire jouer des personnes découvrant le jeu : choix du personnage, premier départ, figure, chaîne, échec, RETRY et spectacle terminé. Observer les gestes sans les guider à chaque pression. Demander ensuite pourquoi elles pensent avoir réussi ou manqué. Recueillir les incompréhensions, pas seulement une note de satisfaction.

Garder des scénarios prédéfinis à timings fixes, séparés des parcours experts utilisant la jauge publique. Un départ favorable doit réellement atteindre le receveur ; un départ trop tôt ou trop tard peut réellement tomber. FLOW doit permettre de composer et sortir sans piège invisible ; Manual conserve le risque volontaire. Maintien, répétitions clavier, raccourcis Control/Meta, choix tardifs désactivés, pause et préférences appliquées au saut suivant restent couverts. Points, anneaux et objectifs ne sont acquis qu’après une vraie réception. Une route OR réellement jouée doit rester atteignable avec les deux personnages.

### VI.7. Mesurer le téléphone et l’accueil séparément

Établir une matrice réaliste : Android modeste, Android intermédiaire, iPhone/Safari, portrait et paysage, navigateur et installation. Publier modèle, OS, navigateur, preset, DPR, résolution interne, réseau, état thermique et protocole. Si certains appareils manquent, le dire. Chromium émulé, SwiftShader et films à horloge contrôlée vérifient des comportements ; ils ne prouvent aucun FPS de téléphone.

Mesurer à cache froid puis chaud : première peinture/FCP/LCP réellement observés, décodage des images, disponibilité des choix, retour PREPARING après le geste, téléchargement du moteur, construction, upload, compilation et premier rendu jouable. Le JavaScript initial additionne tous les chunks téléchargés avant PLAY, pas seulement un bootstrap minuscule. Bloquer modules et textures doit laisser le shell utilisable. Tester intentions concurrentes, erreurs et retry. HOME doit arrêter réellement rAF/rendu et éteindre vent, public et musique sans attendre une frame de menu.

En jeu, enregistrer des distributions de temps de frame, longues tâches, CPU/GPU si disponible, spikes de décodage/upload et évolution après plusieurs minutes. Les draw calls incluent passes, ombres et transparences ; séparer scène et post-traitement. Estimer textures, mips, render targets, profondeur, MSAA, ombres et buffers : poids WebP et nombre de textures ne sont pas de la VRAM. Observer les ressources retenues après plusieurs changements de biome, retours et replays.

Fixer les budgets par preset sur cette matrice avant généralisation : résolution interne, passes, soumissions, textures et mémoire totale. Une cible de 30 images/s laisse 33,3 ms par image ; 60 laisse 16,7 ms. Choisir avant la recette la durée d’observation et les dépassements tolérés, puis montrer la cadence réellement obtenue. Ne pas remplacer discrètement l’appareil faible ou retirer les détails du héros pour sauver le résultat. Rapporter p50/p95/p99, dépassements et conditions, sans transformer un seuil choisi après un échec en preuve de qualité. Les photos de réception doivent rester de vrais PNG orientés et décodables, avec lecture/attente/encodage mesurés séparément ; aucune pause synchrone par barre ne doit revenir.

### VI.8. Protéger l’installation et les octets publics

Séparer l’accueil disponible hors ligne après sa première installation du jeu complet disponible après préchargement volontaire. Prouver le cache welcome sans moteur, puis PLAY en ligne, état READY avec marqueur du bon build, vidage du cache HTTP, coupure réseau, rechargement natif et premier PLAY de Claire jamais décodée en ligne. Toutes les cartes nécessaires selon le nouveau manifeste doivent être versionnées, attachées et décodées, sans fallback. La référence utilisait cinq cartes par acteur ; une nouvelle convention peut évoluer, mais doit être complète et vérifiée pixel par pixel dans les matériaux attendus. Couvrir mises à jour depuis anciens workers/atlas, records et installations historiques.

Conserver les trois jobs indépendants de QA, le blocage de déploiement et l’égalité exacte de leurs manifestes. Recalculer après chaque build les fichiers, les URLs offline versionnées et les routes publiques. La dernière preuve comptait 93 URLs dans l’union du manifeste et 104 contrôles HTTP dans l’inventaire indépendant élargi : documenter ces périmètres, ne pas fossiliser ces nombres ni l’ancienne limite de 64 assets.

Chaque nouvelle ressource, chunk, décodeur, licence et variante pertinente doit entrer dans l’inventaire approprié avec son SHA. Exclure les fichiers de déploiement non servis, notamment `.nojekyll`, du précache. Tester la racine canonique, le préfixe GitHub Pages, les anciennes routes, manifestes/scopes et la vraie 404. Un serveur local qui sert un fichier ne prouve pas que GitHub le sert. Refaire la vérification publique indépendante et le véritable parcours offline sur le build effectivement déployé.

### VI.9. Avancer par portes de décision et livrer un dossier vérifiable

Commencer par une tranche verticale : un héros final, quelques sauts, une réception et un segment exemplaire. Utiliser des proxies pour tester masses, horizon et cadence avant de texturer tout un monde. Faire passer cette tranche en revue artistique et sur appareil ; ne multiplier les trois biomes qu’après une amélioration visible et un budget crédible. Généraliser ensuite avec LOD/culling mesurés, puis rejouer les interactions entre mondes et rigs.

Le dossier contient avant/après bruts, films continus à vitesse réelle, captures téléphone intégrales, études de silhouettes et extraits anonymisés. Pour chaque fichier : commit, SHA du bundle, biome, personnage, caméra, appareil, preset, entrées et méthode temporelle. Isoler les comparaisons shader/LOD à caméra et exposition identiques ; pour une nouvelle composition, déclarer les changements et conserver le film intégral. Séparer clairement les verdicts humains des tests numériques, les données mesurées des estimations et les défauts encore ouverts. Conserver les échecs utiles et la preuve du correctif, plutôt que remplacer tout l’historique par une image finale.

Terminé signifie : trois identités reconnaissables, héros et mouvements approuvés en situation, jeu compréhensible, contrats physiques intacts, performances documentées, trois jobs verts sur les mêmes octets et publication publique/offline vérifiée. Refuser brouillard, profondeur de champ, surexposition ou cadrages opportunistes qui cachent les défauts ; refuser compteurs fictifs, corps masqués dans les bornes et seuils abaissés. Si la tranche ne franchit pas une porte, documenter pourquoi et corriger ce point avant d’étendre le chantier.

## VII. Organisation professionnelle de la réalisation

### VII.1. Une direction commune, six responsabilités parallèles

Utilise plusieurs agents ou spécialistes pour accélérer les tâches indépendantes. L’intégrateur garde l’autorité sur les contrats partagés, la cohérence artistique et les merges. Ne lance pas des équipes qui redéfinissent chacune la lumière, les coordonnées ou le rig. Au démarrage, partage la même référence, la matrice des mondes, les fixtures de pose et le tableau de budgets.

| Responsable | Périmètre principal | Livrable vérifiable | Dépendance majeure |
|---|---|---|---|
| Intégration / direction | Casting, choix artistiques, contrats, arbitrages et assemblage | Tranche verticale puis application cohérente | Reçoit les travaux de chaque métier |
| Personnages | Sculpt, retopologie, UV, mains, visage, cheveux et vêtements | Masters, GLB/LOD, bakes, portraits liés à la même identité | Valide les déformations avec animation |
| Animation / rig | Adaptateur, épaules, doigts, regard, transitions, correctifs | Séquences natives et rapports paumes/COM | Travaille sur le master stable et le proxy physique |
| Environnements | Trois blockouts puis trois kits et neuf compositions signatures | Scènes et preuves depuis les caméras jouées | Respecte rail, chenal et enveloppes de vol |
| Rendu / pipeline | Export, compression, shaders, lumière, LOD et cycle de vie | Pipeline reproductible et mesures de ressources | Intègre les assets sans changer les règles du sport |
| Performance / PWA | Chargement différé, packs, annulation, mémoire et hors ligne | Traces froid/chaud, erreurs/retry, vrais caches | Doit connaître toutes les dépendances des assets |
| Revue indépendante | Beauté, différenciation, contacts, appareils et livraison | Défauts illustrés et verdict par catégorie | Produit ses propres preuves traçables sur les builds immuables, sans falsifier état ou résultat |

Cette table décrit sept responsabilités au total, intégrateur inclus. Adapte le nombre d’agents à la concurrence réellement disponible ; regroupe deux métiers si nécessaire. Un spécialiste rend un travail concret avec version, fichiers, décisions et limites. « J’ai amélioré le réalisme » sans image ni asset ne constitue pas un rapport.

### VII.2. Phase 0 — Baseline, casting et recherche dirigée

Fixe le commit et les commandes de reproduction. Capture les deux humains, les six formes et plusieurs moments des trois shows actuels avec les mêmes paramètres de caméra. Dresse les défauts illustrés : volumes, raccords, matières, yeux, coiffures, silhouettes de mondes, répétitions et objets hors champ. Sépare défaut actuel, défaut historique corrigé et hypothèse à confirmer.

Constitue une planche de références courte et précise par sujet : anatomie et vêtements d’acrobates, visages adultes, Art déco maritime, karst côtier, basalte et régate. Associe chaque référence à un usage : par exemple pli d’emmanchure, rythme de corniche ou structure d’une voile. La recherche s’arrête lorsqu’elle conduit à une décision de production ; évite d’accumuler des images sans relation avec une vue jouée.

Produis les deux fiches de casting, les trois cartes de masses et le premier contrat de rig. Identifie les outils réellement opérationnels, les téléchargements disponibles et les ressources à fabriquer. Le résultat de cette phase doit permettre de commencer le sculpt et les blockouts sans ambiguïté de coordonnées ou d’identité.

### VII.3. Phase 1 — Tranche verticale à double preuve

Choisis un héros représentatif et un segment court comprenant charge, vol ordinaire, figure, ouverture, vraie prise et chute. Amène ce héros à une qualité suffisamment proche du résultat final pour vérifier peau, mains, épaule, tissu et coût. En parallèle, crée les trois mondes en grandes masses, sans dépendre des textures ou d’une couleur distinctive.

Impose une différence spatiale dès le premier blockout : Marina possède un front bâti continu mais rythmé ; Airshow encadre réellement une partie de l’image par des parois verticales proches et dissymétriques ; Regatta remplace toute bande continue route–promenade–immeubles par des îles séparées et des passes d’eau. La différenciation doit toucher premier plan et plan moyen, pas seulement quelques objets lointains posés sur le même horizon.

Teste ce même segment dans trois compositions : baie urbaine horizontale, gorge verticale et archipel ouvert. Le test sert à vérifier que les trois mondes existent visuellement depuis la caméra réelle et que l’acteur y reste lisible. Il n’autorise pas à donner aux trois spectacles la même géographie finale. Garde ensuite leur progression et leurs supports propres autour des routes réelles.

À la fin de cette phase, exige une vidéo native continue, des captures portrait/paysage, une revue des trois silhouettes et une première mesure matérielle. Si le héros ressemble encore à une figurine ou si deux mondes se confondent sans leur couleur, reprends ce point avant d’étendre la quantité d’assets. Cela évite de finaliser trente bâtiments sur une composition mal conçue.

### VII.4. Phase 2 — Deux humains finalisés et dérivation mobile

Termine Marc et Claire dans les mêmes conditions de référence. Contrôle le casting à distance portrait, les mains et les déformations au grossissement utile. Construis les LOD, corrige leurs limites et vérifie que le passage de niveau ne modifie ni les contacts ni les bounds nécessaires aux anneaux. Termine le système facial sobre et les déformations secondaires.

Fige une version de master et exporte les portraits depuis cette identité. Vérifie un aller-retour export/import et le chargement dans le moteur réel avant de produire toutes les variantes de textures. Produis un manifeste reliant sources, paramètres d’export, rig, cartes, portraits et résultats. La compression arrive avec un contrôle visuel, jamais comme une étape aveugle en fin de chantier.

### VII.5. Phase 3 — Trois mondes complets avec une progression locale

Construis les kits propres et leurs trois repères exclusifs. Compose départ, milieu et finale sur les 20, 28 et 36 traversées. Réserve des respirations, des révélations par parallaxe et quelques moments vivants. Chaque variante doit conserver l’identité du show tout en renouvelant des situations et événements secondaires ; elle n’exige pas une carte lourde indépendante.

Vérifie les supports, l’eau et les ancrages. Parcours les neuf routes : un beau repère doit être visible dans l’intervalle prévu, le receveur doit rester identifiable et l’humain doit se détacher du fond. Contrôle les maillages au ras de l’eau et les coulisses visibles pendant une chute, pas seulement les vues aériennes réussies. Le gag du requin doit rester cohérent dans les trois lieux.

### VII.6. Phase 4 — Rendu, fluidité et chargement réellement intégrés

Mesure le coût de chaque catégorie : peau et cheveux, feuillage, eau, figurants, ombres, décors et post-traitement. Optimise depuis des traces et des comparaisons identiques. Vérifie compilation au premier passage, arrivée dans une nouvelle zone et replay après retour HOME. Teste les changements de choix rapides et les erreurs réseau pendant le chargement.

Étends le protocole hors ligne aux packs et aux nouveaux décodeurs. Le statut « tout le jeu prêt hors ligne » doit réellement couvrir deux héros, trois mondes, leurs dépendances et les chemins d’entrée. Si un statut par pack existe, son libellé ne doit pas faire croire que les autres sont prêts. Un choix de Claire jamais joué auparavant doit fonctionner hors connexion après préparation complète. Réserve les informations de stockage aux réglages ou à une action utile ; l’écran de jeu reste sobre.

### VII.7. Phase 5 — Acceptation séparée et livraison unique

Passe les quatre portes indépendantes : qualité humaine, identité des mondes, contrats de jeu, performance/livraison. L’équipe artistique ne certifie pas seule les contacts ; un test de contact ne certifie pas la beauté ; un test local ne certifie pas l’hébergement public. Conserve les défauts ouverts avec leurs images et leur gravité jusqu’à correction ou limite explicitement déclarée.

La rédaction de ce prompt ne lance aucune publication. Lors de la réalisation ultérieure, prépare d’abord tous les fichiers et preuves ; suis le mandat de livraison alors en vigueur. Si une publication fait partie de ce mandat, vérifie ensuite la version effectivement servie, son inventaire public et son vrai scénario hors ligne. Le lien canonique doit conduire au seul jeu retenu.

### VII.8. Arborescence de production proposée

Les chemins suivants sont des propositions à adapter à l’organisation du dépôt, pas des dossiers supposés existants :

```text
art/
  sources.lock.json
  characters/marc/master.blend
  characters/claire/master.blend
  environments/marina/master.blend
  environments/airshow/master.blend
  environments/regatta/master.blend
  references/decisions.md
tools/
  export-runtime.py
  build-runtime-assets.mjs
  validate-runtime-assets.mjs
game3d/public/
  models/characters/<identity>/<content-hash>/
  environments/<environment-id>/<content-hash>/
  decoders/<version>/
  assets/welcome/
docs/
  CHARACTER-ART-DIRECTION.md
  ENVIRONMENT-ART-DIRECTION.md
  ART-ASSET-PIPELINE.md
  ART-ACCEPTANCE.md
```

Les sources lourdes peuvent résider dans un stockage de production versionné approprié plutôt que dans le bundle ou l’historique Git ordinaire. Conserve leur accès et leurs empreintes. Les fichiers web doivent pouvoir être reconstruits ou reliés sans ambiguïté aux sources livrées. Évite les doublons de mêmes cartes renommées dans chaque pack.

### VII.9. Dossier final et format du compte rendu

Livre les deux masters, les exports runtime, LOD, textures, portraits et leurs liens de provenance ; les trois environnements, leurs kits, sons et réglages ; l’adaptateur de rig, le contrôleur d’environnements et les scripts reproductibles ; les rapports de licences, glTF, tailles, mémoire estimée et tests ; les comparaisons et films continus avec leur build exact.

Le compte rendu final décrit ce que le joueur voit et ressent, avec les preuves correspondantes. N’énumère pas seulement les fichiers modifiés. Indique la version, les personnages et mondes réellement intégrés, les appareils mesurés et les limites restantes. Distingue build local, preuve CI et résultat public. Si la publication est incluse, termine avec le lien canonique et la preuve de son fonctionnement ; n’annonce pas que le niveau graphique de GTA VI est atteint.

### VII.10. Dernière lecture avant de conclure

Regarde une partie entière à taille téléphone, sans zoomer et sans explication. Vois-tu deux humains précis, dont les vêtements et les membres se déforment naturellement ? Reconnais-tu le monde avec son relief et sa composition avant de lire son nom ? Le jeu répond-il immédiatement, montre-t-il la prochaine prise et conserve-t-il ses figures, son risque et son plaisir ?

Si la réponse reste faible sur l’un des deux objectifs visuels, identifie son défaut principal et reprends le travail correspondant. La quantité de code, le nombre d’agents, les captures promotionnelles et les tests verts ne compensent pas un personnage encore gadget ou trois mondes qui se ressemblent.

## VIII. Sources primaires et méthode de recherche

Ces références servent des décisions précises. Les liens ont été recherchés ou vérifiés pour préparer le prompt ; aucune ressource artistique n’a été acquise ni intégrée pendant sa rédaction. Recontrôle licences, versions et compatibilité lors de la réalisation. Une documentation sur la branche `main` ou un site actuel peut décrire des fonctions absentes de la version installée : épingle la version réellement utilisée et consulte ses sources.

### VIII.1. Direction artistique observable

- [Galerie officielle GTA VI — Rockstar](https://www.rockstargames.com/VI/media/screenshots) : références de volumes humains, vêtements, lumière, profondeur et variété de lieux. Analyse des qualités visibles ; aucune affirmation sur les secrets de production ou une parité graphique du jeu mobile.

### VIII.2. Humains, sources et export

- [MPFB2 officiel](https://github.com/makehumancommunity/mpfb2) : générateur humain Blender, versions et installation ; ce n’est pas un auteur automatique du casting final.
- [Licences MakeHuman/MPFB](https://static.makehumancommunity.org/about/license.html) et [FAQ des modèles](https://static.makehumancommunity.org/mpfb/faq/can_i_sell_models.html) : distinguer le logiciel, les assets du cœur et les contributions.
- [Export MPFB](https://static.makehumancommunity.org/mpfb/docs/exporting/index.html) et [copie d’export](https://static.makehumancommunity.org/mpfb/docs/exporting/export_copy.html) : séparer master et dérivé runtime.
- [Documentation officielle de l’exporteur glTF Blender/Khronos](https://github.com/KhronosGroup/glTF-Blender-IO/blob/main/docs/blender_docs/scene_gltf2.rst) : matériaux supportés, meshes, skinning, morphs et animations ; consulter la révision correspondant à l’exporteur installé. Les nœuds Blender et caches de simulation ne deviennent pas tous des fonctions runtime.

### VIII.3. Bibliothèques gratuites à sélectionner avec soin

- [Poly Haven — licence](https://polyhaven.com/license) : HDRI, textures et modèles d’assets CC0 ; les aperçus du site et son interface ne sont pas le téléchargement d’asset.
- [ambientCG — licence](https://docs.ambientcg.com/license/) : matières et ressources, à sélectionner selon leur résolution et leur usage.
- [Kenney — support/licence](https://kenney.nl/support) : kits utiles au prototypage et à certains éléments, à retravailler si leur style ne correspond pas au rendu humain recherché.
- [KayKit — animations](https://kaylousberg.com/game-assets/character-animations) : clips de référence et de retargeting ; vérifier le téléchargement et sa licence. Une marche ne remplace pas une acrobatie suspendue.
- [Quaternius — Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html) : vérifier le contenu de l’édition gratuite réellement acquise.
- [FAQ officielle Mixamo](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html) : conditions spécifiques, distinctes du CC0 ; pas de dépendance obligatoire à un compte pour terminer le pipeline principal.

### VIII.4. glTF, compression et validation

- [glTF Transform CLI](https://gltf-transform.dev/cli) : inspection et transformations mesurées, version à épingler.
- [glTF Validator — Khronos](https://github.com/KhronosGroup/glTF-Validator) : structure du format ; complète les tests de rendu et de mouvement.
- [KTX — Khronos](https://www.khronos.org/ktx/) et [KHR_texture_basisu](https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_texture_basisu/README.md) : conteneur, textures et contraintes de compatibilité.
- [EXT_meshopt_compression](https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Vendor/EXT_meshopt_compression/README.md) : extension compatible avec le loader r160 étudié ; inspecter ce que l’outil émet réellement.

### VIII.5. Compatibilité précise de Three r160

- [GLTFLoader r160](https://raw.githubusercontent.com/mrdoob/three.js/r160/examples/jsm/loaders/GLTFLoader.js) : APIs, extensions et conventions du loader effectivement installé.
- [KTX2Loader r160](https://raw.githubusercontent.com/mrdoob/three.js/r160/examples/jsm/loaders/KTX2Loader.js) : détection et transcodeur.
- [SkinnedMesh r160](https://raw.githubusercontent.com/mrdoob/three.js/r160/src/objects/SkinnedMesh.js) et [SkeletonUtils r160](https://raw.githubusercontent.com/mrdoob/three.js/r160/examples/jsm/utils/SkeletonUtils.js) : skinning, points déformés et clonage de squelettes.
- [Shader de skinning r160](https://raw.githubusercontent.com/mrdoob/three.js/r160/src/renderers/shaders/ShaderChunk/skinning_vertex.glsl.js) : quatre influences du chemin standard à prendre en compte lors de l’export.
- [OutputPass r160](https://raw.githubusercontent.com/mrdoob/three.js/r160/examples/jsm/postprocessing/OutputPass.js) : cohérence de la sortie et de l’exposition avec le pipeline retenu.
- [Mémoire des textures — manuel Three](https://threejs.org/manual/pages/textures.html) : ordres de grandeur ; toujours recalculer depuis les formats et dimensions du build réel.

### VIII.6. Web, chargement et mesure

- [Images HTML — MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img) : dimensions réservées, décodage et chargement ; combiner avec `picture`/`srcset` selon le besoin.
- [AbortController — MDN](https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort) : annulation des requêtes prises en charge ; un import déjà parti nécessite aussi une logique de génération.
- [Bonnes pratiques WebGL — MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices#use_non-blocking_async_data_readback) : lecture asynchrone sans attente active, à adapter aux capacités présentes.
- [EXT_disjoint_timer_query_webgl2 — Khronos](https://registry.khronos.org/webgl/extensions/EXT_disjoint_timer_query_webgl2/) : mesure GPU asynchrone et échantillons invalides.

### VIII.7. Preuves locales de la référence

À utiliser lorsqu’elles existent dans l’espace de travail : `light-release-summary.json`, `public-light-natural-release.json`, `public-offline-final.json`, `light-ci-83809f2/ci-summary.json`, `light-ci-83809f2/three-public-manifests.json`, `light-p2-render/render-quality.json`, ainsi que les films/captures de corps et vêtements. Leur racine est `/workspace/trapeze-evidence/`.

Ces rapports prouvent leur version et leur périmètre. Ils ne certifient pas les nouveaux personnages ni les mondes proposés. La réalisation doit produire ses propres preuves sur les fichiers effectivement intégrés et, si le mandat comprend le déploiement, effectivement servis au public.
