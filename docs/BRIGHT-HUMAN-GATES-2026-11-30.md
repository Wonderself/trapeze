# Bright Human — référence, casting et portes indépendantes

Vague 0 du 30 novembre 2026. Cette note établit les cibles de fabrication et de revue ; elle ne valide aucun nouveau modèle. Propriétaire : revue indépendante. Aucun code runtime, asset de jeu, build, navigateur ou contexte GPU n’a été modifié ou lancé pour cette note.

## Référence et périmètre réellement regardé

La référence est `f640ba38be3a0233a2a1e3e0592c4acc408aa376`, build `7f4e05f59256`, entrée `index-CwUeMiN2.js`, SHA-256 `0c6d25ed68ff0316b3db4964dec92b0f7bcacbe9fc362a5e6130862e8eafcf33`. Les preuves de livraison existantes sont sous `/workspace/trapeze-evidence/release-f640ba3/`. Elles restent attribuées à cette release ; aucune suite fonctionnelle n’a été rejouée ici.

Seize fichiers initiaux ont été personnellement ouverts avec `view_image` : les deux portraits 640, huit PNG natifs P6, deux planches de dix-huit poses actives et quatre PNG cinéma P6 croisant les personnes et les trois lumières. Les deux planches couvrent trois images de chacune des six figures. Les films sources sont bien présents, mais cette revue a regardé leurs images sauvegardées, **pas un playback continu intégral**. Elle ne certifie ni toutes les transitions ni toutes les vues. Douze vues neutres corrigées ont ensuite été ouvertes : corps face/profil/¾/dos et visage face/profil pour chaque personne ; voir [neutral-forms-review.json](/workspace/trapeze-evidence/bright-human/wave-00/neutral-forms-review.json).

L’inventaire exact, dimensions et SHA des images ouvertes est dans [images-opened.json](/workspace/trapeze-evidence/bright-human/wave-00/images-opened.json). Les deux films sont des captures déterministes 390 × 844 à 15 images/s : Marc/Marina, 258 images ; Claire/Airshow, 251 images. La cadence est celle de la capture, pas le FPS d’un téléphone. Aucun candidat des vagues 1–9 n’a été examiné.

| Image de référence | Ce qu’elle permet de juger | Limite |
|---|---|---|
| [Portrait Marc archivé](/workspace/trapeze-evidence/bright-human/wave-00/portraits-original/marc-640.webp) | Traits, yeux, ligne capillaire, cou, col, volumes du haut | Studio, visage unique ; aucune preuve de mouvement |
| [Portrait Claire archivé](/workspace/trapeze-evidence/bright-human/wave-00/portraits-original/claire-640.webp) | Orbites, coiffure, mâchoire, raccord cervical, tenue | La vue frontale ne montre pas la natte arrière |
| [Marc, six figures P6](/workspace/trapeze-evidence/clothing-fixed-showcase-marc/clothing-fixed-motion-review-crops-marc.png) | Trois poses par famille, corps en situation | Les plans intermédiaires ne constituent pas un film relu intégralement |
| [Claire, six figures P6](/workspace/trapeze-evidence/clothing-fixed-showcase-claire/clothing-fixed-motion-review-crops-claire.png) | Silhouettes, vêtement, natte et flexions | Échantillon Airshow ; pas toutes les lumières |
| [Marc, vol ordinaire Airshow](/workspace/trapeze-evidence/clothing-fixed-cinema/touch-marc-airshow-390x844-air.png) | Torse, bras libres, mains ouvertes et fond clair | Une image à DPR2, non un benchmark |
| [Claire, vol ordinaire Marina](/workspace/trapeze-evidence/clothing-fixed-cinema/touch-claire-marina-390x844-air.png) | Silhouette et carnations en lumière chaude | Une pose et une caméra |
| [Marc, suspension Regatta](/workspace/trapeze-evidence/clothing-fixed-cinema/touch-marc-regatta-390x844-ready.png) / [Claire](/workspace/trapeze-evidence/clothing-fixed-cinema/touch-claire-regatta-390x844-ready.png) | Bras levés, corps et visage sous lumière froide | Une prise statique ne valide pas la suspension prolongée |

## Diagnostic illustré : forme à refaire, raccords à conserver

Les anciennes grandes pointes de denim et intrusions irrégulières de peau ne sont pas présentes dans les poses P6 ouvertes. Le film Marc TUCK17/PIKE139 et Claire STAR186 restent les témoins à conserver. Une fine bande de taille naturellement hors du tee-shirt n’est pas une déchirure. La note de correction P6 et ses tests protègent ce progrès.

Le nouveau brief reste insatisfait sur les formes et l’incarnation :

| ID | Observation visible | Modification attendue | Rejet |
|---|---|---|---|
| H01 | Marc : cou large/cylindrique, transition mâchoire–nuque–col peu différenciée dans le portrait | Construire mandibule, muscles latéraux sobres, insertion des trapèzes et pente vers les clavicules | Même cylindre simplement aminci ou caché par un col plus haut |
| H02 | Les deux portraits : globes très lisibles, iris très contrastés, expression fixe | Reconstruire rapport globe/paupières/orbite et volumes des bords ; convergence et intentions sobres | Iris agrandi, sclère éclaircie ou texture d’œil nouvelle sur la même ouverture mal assise |
| H03 | Marc : ligne de cheveux extrêmement nette et masse compacte | Implantation irrégulière plausible, tempes, direction de mèches et silhouette courte crédible | Casque seulement moins brillant ou bruit aléatoire sur le contour |
| H04 | Claire : grande nappe brillante qui descend sur front et zone orbitale | Garder l’identité brune et la natte ; redistribuer la masse pour rendre yeux, tempe et oreille lisibles | Front masqué pour éviter d’améliorer le visage ; retour des boucles flottantes rejetées |
| H05 | Deux corps : panneaux de buste très uniformes, épaules et bras visuellement tubulaires | Lire cage, pente claviculaire, deltoïde, aisselle, variations bras/avant-bras et rapport bassin/cage | Ajouter des plis, pores ou triangles sur les mêmes grands volumes |
| H06 | Mains ouvertes en vol : silhouette fine/plate à la distance jouée | Paume épaisse, arc métacarpien, pouce opposé et doigts de longueurs distinctes, sans déplacer la paume physique | Main en peigne ou grande plaque ; contact numérique exact servant d’approbation esthétique |
| H07 | Polo Marc et tee-shirt Claire absorbent les plans du torse ; la peau de Claire paraît parfois grise | Évaluer d’abord argile/forme, puis textile et peau neutres, ensuite les trois éclairages | Nouveau tissu clair qui fait oublier un buste inchangé ; peau repeinte pour compenser une IBL |

Ces observations d’images n’impliquent pas absence de regard, de morphs ou d’anatomie dans le code. Les vues neutres corrigées montrent déjà de vraies variations coude/avant-bras, genou/mollet et une structure faciale adulte. La cible porte sur leur construction et leur lecture dans la caméra jouée, pas sur une prétendue absence de topologie. Les corps neutres sont **habillés** : l’argile supprime les matières, pas le vêtement ; elle ne certifie pas toute l’anatomie cachée. Les cheveux sont volontairement masqués dans ce protocole corrigé. L’ancien artefact de cheveux rendus en argile opaque n’est pas un défaut produit et ne sert à aucun rejet. Le registre machine [issues.json](/workspace/trapeze-evidence/bright-human/wave-00/issues.json) distingue constat, cible, cause à confirmer et acquis historiques.

## Fiches de casting de travail

Les cibles ci-dessous préservent Marc et Claire adultes contemporains, la différence de stature et l’identité existante. Elles ne prétendent pas reproduire une personne photographiée. Pas de canon enfant blond, cape, tutu, sexualisation ou hypertrophie systématique.

| Domaine | Marc | Claire |
|---|---|---|
| Présence | Adulte sportif compact, plus petit que Claire ; calme, engagé, réactif | Adulte sportive plus grande ; silhouette élancée, présence attentive et assurée |
| Crâne/visage | Conserver mâchoire plus large, menton relativement court, cheveux courts sombres et yeux actuels ; faire lire plans frontal/temporal/zygomatique, masséter et jonction sous-mandibulaire | Conserver mandibule plus effilée, pommettes plus hautes, menton arrondi et chevelure brune ; construire véritable largeur de crâne derrière la nappe, plans de joue et profil du nez |
| Yeux | Ouverture adulte modérée, paupière supérieure avec épaisseur/appui, canthus et bord inférieur crédibles ; regard dirigé vers l’action | Orbites dégagées de la coiffure, ouverture distincte de Marc, paupières en continuité avec joue/sourcil ; convergence calme, sans yeux agrandis |
| Cou/épaules | Cou intégré au thorax, trapèzes en pente et deltoïdes sans boîte ; garder force athlétique sans gros bloc uniforme | Nuque fine mais construite, clavicules et pente d’épaules lisibles ; ne pas créer une taille étranglée ou gonfler la poitrine |
| Cage/bassin | Cage plus construite que le panneau du polo, transition abdominale souple, bassin porteur ; jambes de sportif, genou et mollet lisibles | Cage et bassin personnels, abdomen souple en flexion, hanche et fessier en continuité ; longueur apparente conservée sans amincir tous les segments |
| Membres/mains | Volumes de deltoïde, coude, ulna, poignet ; mains au pouce distinct et paume épaisse | Même niveau anatomique, sections et doigts personnels ; aucune simple copie réduite de Marc |
| Cheveux | Court, sombre, implantation/tempe sans bord de casque, mèches orientées à une échelle perceptible | Brune avec natte crédible derrière le corps ; racine et chute continues, yeux dégagés. La natte n’a pas à être forcée devant pour exister dans le portrait |
| Tenue | Polo sportif ou haut marin contemporain réellement taillé, col propre, bras levés libres ; explorer azur/turquoise/ivoire après validation des formes | Haut sportif contemporain et pantalon souple, aisance d’emmanchure et taille adaptées aux flexions ; explorer corail/pêche avec un contraste plus profond |
| Expression | Préparation concentrée, effort modéré, relâchement après prise ; pas de sourire permanent | Attention au receveur, effort coordonné orbite/bouche, soulagement bref ; pas d’expression copiée de Marc |

Ne pas figer les détails de tenue ou hex avant les essais. Ces pistes servent le casting ; la couleur de peau n’est pas une couleur d’accent. Un changement important de trait doit montrer ce qui est conservé et ce qui est mieux construit dans des vues comparables.

## Portes de revue indépendantes

Avant chaque revue, l’intégrateur transmet un candidat gelé : SHA/patch source attribué, manifest, bundle et hashes, caméra/FOV, viewport, DPR/preset, temps/seed, entrées, identité des cartes et provenance. La revue ouvre les vraies images. Elle ne corrige pas le candidat qu’elle qualifie.

| Porte | Preuves indispensables | Arrêt/reprise |
|---|---|---|
| Chaîne, vague 1 | Source autoritaire, modification géométrique diagnostique visible, dérivé réel, portrait correspondant ; pour une voie skinnée nouvelle, flexion/morph/couture UV exportés ; export neutre sans édition comparé | Refuser un master seulement reconstruit depuis runtime ou un sculpt qui disparaît au rebuild |
| Corps, vague 2 | Argile mate face/profil/¾/dos, silhouettes entières et vrai dérivé dans caméra jouée, avant/après comparables ; inspecter cou/épaules, cage/bassin, membres | Si le même mannequin subsiste, reprendre les volumes ou la base ; une autre roughness ne ferme pas H01/H05 |
| Visage, vague 3 | Argile puis matière neutre, face/profil/¾, yeux ouverts/fermés, regard et effort en séquence, trois éclairages et portrait du dérivé | Refuser œil de verre, bouche plaquée, nappe masquante ou gain réservé au studio |
| Mouvement, vague 4 | Film continu natif : charge, vol ordinaire, six figures, ouverture, vraie prise prolongée, raté/eau/Retry ; planches des pires poses et voisines ; tests proxy/contacts | Refuser volume perdu, charnière dure, vêtement qui traverse visiblement, saut de roulis/pose ou glissement des mains ; corriger avant duplication |
| Casting, vague 5 | Même protocole pour les deux corps, qualité comparable, portraits liés ; coût précoce complet documenté | Refuser second personnage réduit à recoloration/échelle ou un personnage meilleur qui masque l’autre |
| Design, vagues 6–7 | Trois scènes avec acteurs, pleine image et crop, couleur/NB ; comparer palette, lumière et géométrie séparément | Refuser voile blanc, peau contaminée ou silhouette humaine encore perdue ; ne pas faire du studio une affiche trompeuse |

Les captures proches servent au diagnostic ; l’amélioration doit aussi exister sans zoom à la taille téléphone. Les preuves techniques et artistiques reçoivent des verdicts distincts. Deux itérations locales du même type sans progrès visible déclenchent une reprise de l’approche ou de la base, avant de produire davantage d’assets.

Statuts à ce stade : **porte de préparation vague 0 PASS**, limitée à la présence de références attribuées, observations illustrées, fiches de casting, critères de rejet, invariants et coûts de départ. Les formes de la baseline restent à retravailler selon le nouveau brief. **Candidats chaîne/corps/visage/mouvement : NON PRÉSENTS, aucun PASS attribué.** Performance sur appareil physique : NON MESURÉE. Ancienne release fonctionnelle/publique : preuves historiques conservées, non rejouées dans cette vague. Le checkpoint de branche/source est géré par l’intégrateur.

## Contrat physique et non-régressions

Le chantier graphique conserve exactement les quinze liens physiques, leurs matrices aux mêmes poses, longueurs, sockets, masses, COM, inerties et paumes. `matrixNodes.length === 16` inclut le root body : il ne signifie pas seize liens. La palette native de dix-neuf entrées et les six repères de transport restent un contrat de rendu évolutif, distinct du proxy. Le rendu ne doit pas écrire le proxy.

Références actuelles : `UPPER_ARM=.43`, `FOREARM=.38`, `GRIP_Y=1.92`, `COM_Y=.55`, `SCAPULA_MAX=.035`, échelles Marc `.92`, Claire `1.06`. Aucune modification de ces valeurs n’est autorisée par ce chantier graphique. Refit du rendu si nécessaire ; toute demande physique incompatible est un chantier distinct.

Témoins physiques non migrables : deux prises après vrille, charge singe et petit rayon, réserve scapulaire, suspension au-delà du premier contact, séquence réelle menant à la barre 38, COM balistique sans téléportation à la réception. Préserver le pas fixe 1/120, rail 96/quatre secteurs, parcours 20/28/36 et neuf variantes, `bar.w`/`G.world` indépendants d’`environmentId` et frontières Airshow47→48/Regatta71→72.

Conserver six figures et qualification réelle, charge 0,28 s, ratés EARLY/LATE, FLOW par défaut/Manual/OPEN, points provisoires acquis à la vraie prise, anneaux sur géométrie déformée, singe causal, eau/requin/Retry, pause/maintien/tactile, progression `ts3d_show_progress_v3` et `ts3d_show_daily_v3`, archives v2/v1 intactes. L’interface reste anglaise et minimale, avec identité/polices locales.

Conserver accueil statique sans moteur/WebGL/atlas/audio avant PLAY/Daily, affichage indépendant des portraits, dernier choix prioritaire, cinq cartes du héros choisi, un seul monde actif, annulation/HOME sans boucle, sept packs d’octets, queries de build et cache exacts, premier Claire/Airshow/Regatta hors ligne après warmup complet. Photos : au plus trois par partie, annulation HOME/nouveau run, readback différé, `preserveDrawingBuffer:false`. Une seule release canonique ; aucun push main intermédiaire pour ces portes.

## Tests : invariants intacts, anciennes apparences migrables

| Famille | À préserver | À migrer uniquement sur preuve |
|---|---|---|
| `rig3d`, `rig-spatial`, `air-inertia` | Paumes, COM/inertie, IK, axes, petit rayon, charge singe, prise après vrille, portée attachée | Hypothèses d’inventaire du seul rig visuel, enveloppes liées à l’ancienne forme |
| `character-details`, `character-production` | Articulation secondaire sans écriture du proxy ; covariance après déplacement ; absence de pincement ; col réel | Palette19/helpers4, comptages, anciens rayons pixel si une nouvelle topologie/coupe les rend inappropriés |
| `native-waist-fit` | Tissu réellement devant peau couverte, peau hors ourlet conservée, poses/voisinage et proxy exact | SHA du chest, UV historiques, plafonds 2100 sommets/3500 triangles liés à P6 |
| `native-trouser-fit` | Entrejambe sans pans étirés, vrais TUCK/PIKE/STAR, matrices/paumes inchangées | Indices/cages de l’ancienne topologie ; ne pas effacer la cause des arêtes aberrantes |
| Identité/publication/PWA | Même acteur/portraits, cartes réellement attachées, offline exact, shell différé | Liste d’inputs ou décompte de cartes si format évolue explicitement, avec graphe/précache/tests adaptés |

Une migration conserve ancien cas et défaut, explique pourquoi l’assertion n’exprime plus le contrat, fournit un remplaçant sur vrais sommets/poses et régions voisines, reçoit une revue indépendante puis rejoue les invariants. Aucun seuil relevé ni cas difficile supprimé pour reverdir. Le compteur de triangles ou le SHA d’un ancien corps ne doit pas imposer de garder sa forme.

## Coût de référence : grandeurs distinctes

Les chiffres ci-dessous proviennent d’un inventaire CPU sans renderer, des octets de la release téléchargée et de rapports natifs antérieurs. [baseline-metrics.json](/workspace/trapeze-evidence/bright-human/wave-00/baseline-metrics.json) conserve détail et attribution. Le script CPU vérifie avant/après que `game3d/src` correspond toujours à f640ba3. La liste de sources de collecte signale séparément les outils d’authoring déjà avancés pendant la session ; ils ne sont pas présentés comme les sources historiques f640ba3.

| Grandeur | Marc | Claire | Sens |
|---|---:|---:|---|
| Triangles visibles, inventaire CPU | 43 342 | 46 233 | Somme des meshes visibles, pas triangles GPU par frame |
| Sommets soumis par meshes, CPU | 52 611 | 53 137 | Inclut duplications UV/topologiques |
| Meshes / matériaux uniques | 33 / 18 | 32 / 17 | Ne vaut pas le nombre d’appels de rendu |
| Buffers géométriques uniques | 3 388 004 octets | 3 498 430 octets | Attributs/index/morphs ; hors structures JS/driver |
| Cinq atlas, fichiers livrés | 839 058 octets | 655 972 octets | Fichiers WebP, pas RAM ni transfert HTTP compressé mesuré |
| Texture RGBA8+mips, hypothèse | ≈26,67 Mio | ≈26,67 Mio | Cinq cartes 1024² ; format/résidence GPU non mesurés |

Accueil JS : 51 665 octets bruts, 19 361 octets au gzip local du probe de release. Les quatre portraits totalisent 71 066 octets. Pack welcome complet : 396 646 octets, comprenant toutes les tailles/orientations prévues ; **ce total n’est pas le transfert de l’accueil sélectionné**. Les 78 URL offline de la release représentent 10 408 309 octets de fichiers uniques, sans en déduire le premier PLAY ni un volume mémoire.

L’échantillon QA natif release Marc/Marina à 390×844 Balanced DPR1,5 relève 122 appels scène/125 totaux, et paysage 844×390 relève 171/174. Ce sont des scènes/poses précises, pas le pire cas des trois mondes. Balanced possède 11 849 760 octets estimés de couleurs de targets actives ; 17 294 376 octets estimés sont alloués en comptant aussi les targets bloom désactivés. Ces estimations omettent profondeur, ombres et coûts driver. High n’est pas la référence Balanced.

À collecter sur chaque petit candidat : octets du dérivé, triangles/soumissions, formats/canaux, cartes décodées, buffers, phases de préparation, coût de pose/skinning et temps GPU quand disponibles. Les premiers prototypes bloquent l’extension si leur coût est manifestement incompatible avec le contrat partagé. Vague8 optimise le résultat retenu ; elle ne découvre pas son coût pour la première fois.

Performance physique, mémoire GPU réelle, latence tactile et transfert HTTP compressé du premier PLAY restent NON MESURÉS dans cette collecte. Ne pas additionner les tailles CPU, WebP et targets pour inventer une VRAM totale ou un FPS.

## Reprise et livrables de cette revue

Les chemins wave-00 ne doivent pas être écrasés par le prochain candidat. L’intégrateur possède la branche et le checkpoint source ; cette revue possède seulement cette note et ses rapports. Tout candidat futur arrive dans un nouveau répertoire avec hashes et protocole. Une correction de géométrie relance sa porte et les dépendances, pas une équivalence de formatage.

Livrables : cette note, [issues.json](/workspace/trapeze-evidence/bright-human/wave-00/issues.json), [images-opened.json](/workspace/trapeze-evidence/bright-human/wave-00/images-opened.json), [baseline-metrics.json](/workspace/trapeze-evidence/bright-human/wave-00/baseline-metrics.json), [inventaire CPU](/workspace/trapeze-evidence/bright-human/wave-00/hero-cpu.json) et scripts reproductibles de collecte. La revue reste disponible pour les portes corps, visage et mouvement, sans corriger le candidat examiné.
