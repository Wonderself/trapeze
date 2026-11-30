# Bright Human — fabrication du 30 novembre 2026

**Rapport de production en cours, livraison finale non publiée.** État arrêté après l’acceptation native de l’étape8 : sources et exports contrôlés, trois programmes ordinaires de Marc techniquement complets, wrappers d’acceptation limités au casting/étape8 et bridge de métadonnées établi. La QA locale de l’étape9 porte désormais le PASS du reçu Root épinglé ci-dessous. Le candidat est destiné aux trois jobs CI, à Pages puis aux contrôles publics/offline, dont la réussite reste à établir. La release publique de référence reste `f640ba38be3a0233a2a1e3e0592c4acc408aa376`. Ce rapport ne déclare aucune nouvelle mise en ligne. Le méga-prompt original demeure intact.

## Ce qui change réellement depuis f640

La production est passée d’un corps partiellement conservé sous les anciens vêtements à une **peau anatomique complète**, avec torse, bassin, jambes et pieds sous la tenue. Le transfert source a été corrigé aux jambes, aux pieds et aux poignets. La séparation tête/corps se situe maintenant dans le cou natif (`head cut −.235`), sans ancien rétrécissement cylindrique des trapèzes. Des coupes et des topologies neuves ont remplacé les deux essais de polo refusés. Les acrobates sont pieds nus ; ce choix montre les vrais pieds corrigés au lieu de les enfermer dans les anciennes chaussures.

Marc possède un visage remodelé — mâchoire, menton, joues, orbites, nez et bouche — et une coiffure courte ajustée au crâne, y compris aux tempes. Claire possède sa propre sculpture faciale et une implantation/front dégagés ; sa natte est conservée. Les quatre cibles faciales absolues, les globes et les raccords cervicaux sont contrôlés. Les mains et leurs prises physiques ont été préservées : le gain acquis porte notamment sur leurs raccords et leur transport ; il ne faut pas annoncer une nouvelle sculpture complète de tous les doigts.

Le haut de Marc est un singlet sportif. Le haut de Claire est réellement drapé sur ses sections ; ce n’est plus une recoloration du même tee-shirt plaqué. Les deux pantalons sont construits depuis le corps, avec aisance, taille et bas de jambes propres. Peau et vêtements partagent une partition contrôlée et des poids de rendu compatibles. Les rebords gardent leurs normales par coin séparées : leur épaisseur ne pollue plus les grandes faces externes. Les textiles sont des motifs originaux neutres, filtrés, avec couture issue des vraies frontières ; le pigment pétrole/turquoise ou minéral/corail est appliqué une fois dans le matériau. L’ancien denim n’est pas réutilisé.

Le rendu utilise une **palette explicite de 21 entrées**, avec quatre stations de roulis dans chaque avant-bras. Le préfixe des 19 inverses de bind et les **15 liens physiques**, masses, COM, inerties, sockets et véritables mains/paumes restent protégés. Les deux entrées ajoutées sont des repères de rendu ; elles n’ajoutent pas deux articulations physiques. Les archives 19 restent exécutables sans conversion implicite.

Les normales faciales utilisent l’intention source `basis-transport` : une région géométriquement immobile ne change plus artificiellement d’éclairage pendant Blink. Les normales posées du haut sont calculées à partir des vraies surfaces déformées et de groupes de raccord reproductibles. La compilation, l’upload et le readback natifs ont été vérifiés sur huit états. Cela ne constitue ni une mesure de FPS sur téléphone ni une approbation de beauté par test automatique.

Les trois mondes ont une direction plus claire et distincte : Marina conserve eau turquoise, stuc ivoire, bois miel, façades corail/sauge et une galerie en profondeur devant le pavillon ; Airshow conserve calcaire chaud, eau jade, portail dégagé et végétation mieux implantée, dont un petit arbre gauche sorti de l’occlusion ; Regatta possède un vrai ciel bleu maritime dans le cadrage de jeu, des nuages distincts et des basaltes contrastés. Les dernières revues sont favorables **sur les changements ciblés**. L’eau cyan de Regatta n’a pas été refaite dans sa dernière correction de lumière ; la réparation locale de l’arbre ne valide pas toute une forêt ni tout le parcours.

## Sources et chaîne consommée

Les deux maîtres éditables sauvegardés sont désormais les fichiers canoniques du dépôt :

| Acteur | Source | SHA-256 |
|---|---|---|
| Marc | `art/characters/sculpt/marc/source.blend` | `4a18d3cba11b7c74714fc481c4560d518edbdbe185e21133fd6c47377240261d` |
| Claire | `art/characters/sculpt/claire/source.blend` | `a5db727645a5685efed643a474a48ae854765d722d099fff7ead8e27a750b0db` |

Chaîne opérationnelle : `.blend` sauvegardé → export CPU Blender → compilation des attributs FULL et des deltas tête/cheveux/mains **du même source** → fusion du casting → vrais constructeurs/skinning → jeu et portraits. Les scripts `bright_human_*` contrôlent noms, UV, indices, poids, morphs, palettes et empreintes. Blender 4.3.2, Python/NumPy/Pillow et Node sont effectivement utilisés. Un autre sculpt commercial ou un pipeline GLB comparatif n’est pas revendiqué.

Les exports frais locaux sont `human-sport.json` SHA `ffda68b36636c034ef88d2aff9b98dba0835520eabe7898ff6ef7d7cd2bd702c` et `human-sculpt.json` SHA `4dcbcc9c3c0d22ea6388426d12139094487b2a8a8d90313f90e501f6d32337f6`. Le corps garde le format FULL schema1 avec palette21 ; le transport sculpt utilise schema2. Les chemins sources courants sont relatifs au dépôt, pas des dépendances à un dossier de preuve privé. Les anciens `master.blend` reconstruits depuis f640 restent des previews historiques, pas les maîtres artistiques nouveaux.

La compaction conserve les bits Float32 effectivement consommés : décimales courtes pour le FULL ; facteur commun et résidus pour les morphs, avec une seule conversion Float32 après addition. Les équivalences portent aussi sur les normales posées préparées avant snapshot. Dans la mesure Node gzip9 archivée, les deux JSON passent de 11 360 255 à 6 052 647 octets bruts, et de 4 001 252 à 1 806 645 octets gzip. Ce n’est pas une mesure du transfert HTTP total ni de la mémoire GPU. Après application locale, les logs Root attestent 47 tests ciblés, 25 contrôles de chorégraphie et 13 d’événements PASS, zéro skip ; la logique a également été rejouée. Preuves : `step8-root-targeted-tests.log`, `step8-root-choreography.log`, `step8-root-events.log` et `step8-root-logic.log`.

## Provenance des dix cartes

Cinq fichiers par acteur : couleur de peau, surface de peau, cheveux, haut et bas. Les **10/10 WebP actuels**, leurs dimensions 1024² et leurs SHA correspondent au ledger. Leur total est **1 655 198 octets de fichiers**, sans en déduire une VRAM. Les cinq cartes sont réellement attachées aux matériaux de chacun des deux acteurs dans les témoins FINAL07 examinés. Le rebake local de l’étape8 produit dix fichiers byte-identiques aux cartes acceptées.

La chaîne CC0 est attribuée : base/targets et cheveux MakeHuman ; diffuse jeune homme/femme et `short04`/`braid01` dans la collection épinglée `ffunch/vrm-avatar-maker` ; détail normal/specular Mindfront Aksel explicitement CC0 ; textiles procéduraux originaux CC0. Quinze fichiers source en cache ont été revérifiés par SHA. Ces personnages sont des dérivés adaptés et sculptés d’assets MakeHuman, pas des scans de personnes. Les quatre atlas textiles utilisent les UV des nouveaux vêtements ; aucune vieille image de denim n’est lue. Les fichiers `HUMAN-*-SOURCES.json`, les licences publiques et les ledgers restent la provenance détaillée.

Preuves externes du présent contrôle : `final-production-report-draft/proofs/character-provenance.json` et `step8-root-bakes/all-ten-map-byte-equivalence.json`, sous `/workspace/trapeze-evidence/bright-human/`. Les wrappers textile et atlas frais sont maintenant promus : ils désignent les exports courants `ffda…/4dcb…` et leurs sources canoniques. Les dix fichiers gardent exactement les mêmes pixels/octets. Les rapports bruts d’auteur conservent leurs statuts PENDING/REWORK d’origine ; les wrappers publics déclarent maintenant `casting-and-stage8-native-accepted`, scope `CASTING` / `STAGE8_NATIVE`, et `NOT_CERTIFIED_BY_THIS_WRAPPER` pour l’étape9. Les quatre rapports d’auteur inline restent byte-identiques ; cette acceptation ne certifie pas CI, verify:deploy, déploiement ou offline.

## Registre court des vagues

Tous les chemins de preuve ci-dessous sont sous `/workspace/trapeze-evidence/bright-human/`. Un PASS est borné à sa porte, à son candidat et à son corpus.

| Vague | Responsable / livrable | Porte actuelle et preuve |
|---|---|---|
| 0 | Revue indépendante : référence f640, casting, défauts illustrés, invariants/coût initial | **PASS préparation** ; `wave-00/`, `docs/BRIGHT-HUMAN-GATES-2026-11-30.md` reste la note historique de départ. |
| 1 | Pipeline : vrai maître éditable, export frais et diagnostic visible | **PASS chaîne** ; `wave-01/gate-01-review.json`. L’essai diagnostique n’est pas le casting final. |
| 2 | Anatomie + pipeline : nouvelle base saine, vrai cou, pieds, poignets, macroforme | **PASS macroforme** ; `wave-02/candidate-05c-native-wrist-bind/gate-02-review.json`. Les candidats refusés restent archivés. |
| 3 | Visage/cheveux : sculptures personnelles, paupières, coiffures, morphs/normales | **PASS porte artistique + consommation** ; sources finales ci-dessus, `wave-03/`, `wave-05/claire-face-04/`, rapports de normales du casting final. |
| 4 | Anatomie + cinématique + pipeline : vêtements/rig21, vrai jeu et contacts | **PASS borné final** ; `render-palette21/marc-singlet-02-finish/final-fit-handoff.json`, `claire-four-stations/`, films natifs du casting. Limites de fit conservées ci-dessous. |
| 5 | Casting/intégration Root : qualité des deux acteurs, normales et dérivés | **PASS** ; `wave-05/casting-final-singlet-normals/full-source-consumer.json` (16 poses), `gpu-normal-qa03/gpu-normal-campaign.json` (8 états, PASS). Les QA01/02 refusées restent refusées. |
| 6–7 | Design/intégration Root + revue : palettes, lumière, matières, géométrie de trois mondes | **PASS assemblage 24 cas / 144 PNG**, `world-stage67-sequence/final-assembly-proof.json`, statut `ASSEMBLY_MATCHED`. Références retenues : Marina04a / Airshow07 / Regatta05. Inspection étagée54points /162PNG et revue ciblée favorables ; les trois programmes ordinaires complets de Marc disposent maintenant de preuves distinctes ci-dessous. Six nouveaux posters natifs relus et promus. |
| 8 | Pipeline + CI + cinématique : legacy hors runtime, codecs, optique | **ACCEPTÉE NATIVEMENT EN LOCAL**, non livrée. Sources promues/réexportées, gate stricte21 PASS ; `step8-root-canonical-source-gate.json`. Scratch575 contextes exacts, puis logique,149 tests du rig,25 tests de chorégraphie et13 événements PASS local. Six paires optiques natives, portraits frais et six posters relus ; lifecycle25 PASS, relevés GL balanced03, LOW et HIGH clos et audités ; HIGH dépasse le seuil de référence des cibles. Migration pin71 éprouvée ; films ordinaires Marc20/28/36 techniquement complets et revue ciblée favorable. Wrappers casting/étape8 appliqués, bridge5296→b414 établi. Le reçu Root clôt la QA locale ; aucune réussite CI ou livraison publique n’est anticipée. |
| 9 | Root : recette complète et publication | **PASS LOCAL UNIQUEMENT / CANDIDAT À LIVRAISON**. `npm run verify:deploy` terminé avec exit0 selon le reçu Root ; bridge final et fullSmoke local PASS. Trois jobs CI, Pages et contrôles publics/offline restent à établir. |

Les comparaisons des mondes figent les vrais contrôles : acteur/source, géométrie, caméra/FOV, temps, seed, viewport, DPR/preset et progression. Les étapes filtrées à huit ou seize cas gardent `coverageComplete:false` ; seul FINAL07 couvre les 24 cas/144 images. Les moyennes de couleur ou les tests techniques n’ont pas remplacé les revues de PNG. Le contrôle effectué à 54 points avec déplacements préparés n’est pas un trajet natif continu.

## Trois programmes natifs complets et portée du bridge

Les films `MARC-FINAL-FULL-MOVIES-01/` couvrent Marc en mode ordinary/defaultFlow, avec les contrôles natifs, sans staging ni faute injectée. Les trois programmes atteignent réellement leur fin, avec sources/outils stables, zéro erreur de capture et aucun sous-pas manquant. Les vidéos sont encodées à15images/s depuis une simulation60Hz ; ces valeurs ne sont pas une cadence de téléphone mesurée.

| Programme | Prises natives | Images encodées | Durée vidéo |
|---|---:|---:|---:|
| Marina | 20 | 684 | 45,600s |
| Airshow | 28 | 950 | 63,333s |
| Regatta | 36 | 1 217 | 81,133s |

`root-completion-summary.json` épingle les trois `stream-encoding.json`, `frames.json` et `jump.mp4`. La revue indépendante `MARC-FINAL-FULL-MOVIES-01-cpu-review/review.json` n’observe aucun nouveau défaut visuel bloquant dans les contacts sélectionnés au début, au milieu et à la fin des trois parcours. Elle reste une revue d’échantillons, pas une inspection exhaustive de chaque image, ni une qualification de toutes les figures, variantes ou de Claire.

Les films restent des captures du build **5296b912f230**. Après leur fermeture, les deux wrappers publics d’acceptation ont été appliqués puis le build **b414807953fb** produit. `metadata-native-acceptance-bridge-01/future-build-equivalence.json` établit l’équivalence contrôlée : deux payloads de métadonnées approuvés et seuls littéraux BUILDID/imports, liens HTML et valeurs de précache autorisés ; code normalisé, graphe et autres octets/entrées graphiques identiques. Les sept fichiers différents sont attribués, sans exemption JSON générale. Les wrappers et les quatre rapports bruts sont contrôlés par `step8-wrapper-native-acceptance/ready-metadata-audit.json`.

Ce bridge n’est ni une nouvelle capture des films sur b414, ni un PASS d’étape9. Le changement de BUILDID modifie l’identité des URL et des espaces de cache/service worker ; les contrôles de sortie, d’upgrade/offline et de publication restent distincts. `npm run verify:deploy` est maintenant clos avec exit0 selon le reçu Root ; son journal et les étapes réellement terminées y sont épinglés. La recette CI/publique reste distincte.

## Reçu de QA locale et livraison à établir

Les vagues0–8 sont acceptées dans leurs portes et corpus bornés décrits plus haut. L’étape9 possède maintenant un **PASS local**, attribué au reçu Root `final-local-qa-receipt.json` SHA `6f42857a3ef98e0429af568391da1a008ddc3efe6ff7e83b80730ed8e3c40db8` : `npm run verify:deploy` terminé avec exit0, 17 étapes npm réellement closes, journal exact épinglé et fullSmoke local PASS sur `b414807953fb`. Le finaliseur documentaire exige ce reçu ; aucun log partiel n’est converti en certification. Les étapes terminées sont : `test:human-source`, `test:logic`, `build`, `test:rig`, `test:choreography`, `test:events`, `test:publication`, `test:site`, `test:startup`, `test:render`, `test:sw`, `test:input`, `test:audio`, `test:risk`, `test:experience`, `test:encounters`, `test:controls`.

Le bridge final est `METADATA_BUILD_LINK_EQUIVALENCE_ESTABLISHED` et porte sur le build `b414807953fb`. Les films restent les captures5296 originales, avec la portée d’équivalence précédemment décrite. Le manifest local porte le commit `d4b7d23c2350cbf51542f14bbea3520f9163be70` et offlineBuildId `b414807953fb` : ce commit est le HEAD de préparation avant le commit de release, sans SHA final déployé inventé dans ce rapport.

Le candidat est destiné aux **trois jobs CI**, à Pages puis aux vérifications des octets réellement servis, de l’upgrade et du parcours public/offline. Leur réussite n’est pas déclarée ici. Les preuves CI/publiques seront consignées après exécution dans un **reçu externe distinct**, lié au commit et à l’artefact effectivement déployés ; le rapport n’a donc pas à contenir son propre SHA de commit. Le reçu local conserve `publication: NOT_YET_PUSHED_OR_DEPLOYED`.

## Limites à conserver et QA restante

Les quinze liens physiques et les vrais contacts sont protégés, mais le fit n’est **pas déclaré sans collision globale**. Les rapports bruts gardent leurs contacts/croisements internes — comptages de paires du harnais, pas nombres de trous visibles : Marc haut 4 749, max own 8,039 mm ; Marc bas 8 549, max own 11,900 mm ; Claire haut 5 099, max own 8,014 mm ; Claire bas 7 439, max own 12,026 mm. Les derniers tests extérieurs sont à zéro visibleSkinLeads/missing sur 45 cas Marc et 46 Claire, avec bind/idle zéro inside/cross. Le singlet conserve l’ancien contrôle cuff INCOMPLETE ; son remplacement déclaré porte sur ses quatre vraies frontières (col86, emmanchures74/71, ourlet95), sans inventer une manche ni relever le seuil de pénétration.

La bande beige en marches observée dans AIR ordinaire est attribuée à la traînée FX devant le pantalon : rayons corporels et palettes peau/pantalon concordent. Elle n’a pas été « corrigée » par un masque de peau. La correction locale de la traînée est maintenant intégrée. Le contrôle natif avant/après porte sur 12 cas, 72 PNG de chaque côté : `flight-trail-qa-03-hidden-empty/native-proof.json`, statut `FX_CONTROLS_MATCHED`, contrôles/domaines protégés identiques, 337 fichiers protégés inchangés et une seule branche FX explicitement isolée. Les revues Root et indépendante sont favorables sur cette correction. Les préparations CPU et les échecs de garde QA01/02 gardent leurs statuts historiques ; ce contrôle ciblé reste distinct des trois programmes continus maintenant complets ci-dessus.

**À remplir après exécution réelle, pas avant :**

- [FAIT] Six paires optiques forcées/automatiques (HIGH/auto), 12 PNG natifs à pose/caméra identiques, relues ; preuve logicielle GL et visuelle distincte du ledger mémoire.
- [FAIT BORNÉ] Lifecycle25 PASS ; balanced03, LOW et HIGH clos et audités, avec vraie photo native PBO terminée et buffer libéré. Les cibles HIGH dépassent32MiB ; aucun PASS de VRAM physique ni de cadence.
- [FAIT] Quatre portraits 320/640 réexportés avec nouvelle identité complète, SHA vérifiés et huit tests de cohérence ; six posters natifs relus, SHA vérifiés et promus.
- [FAIT BORNÉ] FX natif contrôlé avant/après ; migration explicite pin71, sans réécriture des archives pin88.
- [FAIT BORNÉ] Trois programmes Marc ordinary/defaultFlow complets20/28/36, captures et encodages clos ; revue indépendante favorable sur des contacts sélectionnés. Ce corpus ne qualifie pas toutes les variantes, six figures ou Claire.
- [PASS LOCAL BORNÉ] QA locale étape9 : commande `npm run verify:deploy` close avec exit0, étapes npm réellement terminées et fullSmoke local PASS, dans les portées du reçu Root. Ce PASS local ne certifie pas la future publication ni son parcours offline.
- [À ÉTABLIR] Trois jobs CI, déploiement Pages, identité du commit/artefact réellement servi, octets publics et parcours public/offline après déploiement. Le candidat local n’anticipe aucune de ces réussites.
- [NON FAIT] Mesure sur smartphone physique, FPS réel, mémoire driver et latence tactile. Aucun niveau GTA/AAA n’est revendiqué.

Les statuts restant à finaliser concernent la livraison CI/Pages, les vérifications publiques et offline après déploiement, le registre final des vagues et ACTIVE-STATE. Les portraits/posters ont déjà été réexportés, relus et promus ; leurs rapports bruts de capture restent séparés de cette acceptation artistique. Ne pas réécrire les rejets, notes de préparation, rapports bruts PENDING/REWORK ni métriques f640 pour les faire passer rétroactivement.

## Mesures locales du même casting avant/après optimisation

| Fichier JavaScript | Brut avant → après | gzip niveau6 avant → après |
|---|---:|---:|
| `index` | 55322 → 44729 octets | 20089 → 17323 octets |
| `main` | 863173 → 844777 octets | 244882 → 244443 octets |
| `player` | 13585116 → 7323555 octets | 4739771 → 2261768 octets |

Ces tailles portent sur les fichiers de deux builds locaux du même casting, avant/après étape8. Elles ne mesurent ni un transfert HTTP servi, ni la cadence d’un téléphone. Les données compactées gardent leurs attributs Float32 exacts ; les six paires HIGH/auto sont une preuve visuelle distincte.

## Optique, dérivés statiques et protocole de preuve

La campagne `optic-gpu-qa-step8/runs/root-final21-01/optics-qa.json` contient six comparaisons entre détail optique forcé HIGH et sélection automatique, pour les deux acteurs aux trois diamètres optiques préparés (environ 16, 8 et 2,5 pixels). Les poses et caméras concordent, sans erreur enregistrée ; seules les huit pièces optiques existantes changent de niveau. La revue visuelle Root et indépendante est favorable. Le rapport brut conserve son libellé `ART_REVIEW_PENDING`, qui décrit la capture avant cette décision externe ; il ne mesure pas la résidence GL.

Les quatre portraits sont de vraies photographies statiques du modèle jouable (320×400 et640×800), explicitement rendues HIGH hors jeu. Leurs fichiers totalisent65 792octets et correspondent aux SHA de `game3d/src/assets/portraits/provenance.json`. Les deux identités et les dix cartes sont épinglées ; aucune personne externe ni génération d’image de remplacement n’est utilisée. Les six posters totalisent257 898octets, avec SHA vérifiés dans `game3d/public/assets/welcome/provenance.json`. Ils photographient les vrais mondes, avec personnes/supports/UI masqués uniquement pour leur fabrication hors jeu. La source et le traitement sont attribués ; les rapports de capture conservent leur ancienne attente de revue, tandis que Root a relu puis promu les fichiers.

La migration du protocole de capture est explicite : pin71 `710db68022428ef9309d87eca53cd844a402defefec9e43f6879df1fea2b3d7d`, au lieu du pin88 historique. Le contrôle `ab-pin-migration-final21/root-native-migration-proof.json` est `NATIVE_SAME_ARTIFACT_MIGRATION_VALIDATED` : un cas A/B (six PNG) et un cas de route étagée (trois PNG) sont byte-identiques sur le même artefact. Leurs couvertures restent partielles. Les 15 tests de protocole et 31 contrôles associés passent. Les anciens rapports pin88 ne sont ni réécrits ni certifiés rétroactivement par ces neuf images.

## Résidence graphique des acteurs — pools logiques observés

Le relevé historique01 conservait simultanément les cartes des deux acteurs et mesurait92 791 460octets de textures échantillonnées et19 097 818octets de buffers géométriques. Les helpers `actor-card-residency.js` et `actor-geometry-residency.js` libèrent maintenant les uploads de l’acteur inactif avant le réchauffement suivant. Images décodées, tableaux, morphs, matériaux et géométries CPU restent disponibles. Les ressources partagées, les acteurs visibles et les buffers `posedNormal` du TOP sont protégés ; les intentions périmées ne peuvent pas réactiver leur acteur. Vingt-cinq tests de cycle de vie passent. Aucun partage de géométrie ni retrait de détails n’a été ajouté pour obtenir ces résultats.

Les relevés balanced03, LOW et HIGH sont clos, audités indépendamment et sans erreur enregistrée : mêmes 18 sources et 102 fichiers d’artefact stables. Deux cycles de changements d’acteur/monde, des vues de ressources étagées et un balayage caméra sont exercés. Ces vues ne remplacent pas les parties natives continues 20/28/36.

| Profil / campagne | Textures échantillonnées — pic connu | Géométrie — pic connu | Cibles — pic connu | État |
|---|---:|---:|---:|---|
| balanced03 | 63 512 864octets | 16 441 564octets | 26 595 892octets | Clos et audité ; pools connus sous les seuils de référence 80/16/32 MiB. |
| LOW final01 | 63 512 864octets | 16 444 900octets | 10 649 392octets | Clos et audité ; pools connus sous les mêmes seuils. |
| HIGH final01 | 63 512 864octets | 16 503 796octets | 51 224 304octets | Clos et audité ; DPR2 et bloom réels. Cibles au-dessus de32MiB de17 669 872octets. |

Ces trois maxima par profil sont des pics de pools indépendants : leur somme n’est pas un pic simultané ni une VRAM physique. Le total simultané de handles LOW est86 871 356octets, contre101 420 808pour balanced03 et125 376 574pour HIGH ; il ne faut pas comparer ces totaux au seul pic de textures63 512 864. Le pic simultané de cartes des personnages équivaut à un seul jeu de cinq cartes : 27 962 020 octets, mips inclus. Au retour d’un acteur, les mêmes sources CPU sont réuploadées sous de nouveaux handles ; les anciens handles sont déjà supprimés.

Les campagnes balanced03, LOW et HIGH ont chacune terminé une vraie capture après atterrissage : une requête, une capture terminée, zéro erreur/fallback/perte de contexte. Un PBO est alloué puis supprimé, ainsi que sa fence ; retour à l’accueil avec zéro buffer de capture mis en cache. Balanced03 emploie un PBO de2 962 440octets, LOW de1 316 640octets et HIGH de5 266 560octets. Une seule capture est exercée par campagne, pas la limite de trois. Le menu froid observé ne crée aucun contexte GL ; cela prouve ce parcours froid, pas un budget global de jeu.

Preuves : `gpu-resource-ledger-step8/runs/{balanced-root-final21-03,low-root-final21-01,high-root-final21-01}/` (`run.json`, `ledger-final.json`, `ledger-teardown.json`) et audits homologues (`attribution.json`, `comparison-and-lifetime.json` pour balanced03 ; `peak-composition.json` pour LOW ; `attribution.json` et `peak-composition.json` pour HIGH). Les journaux sont interceptés avant le premier contexte et les allocations connues sont attribuées ; les buffers TOP posés restent vivants et mis à jour. Le test photo02 incomplet reste archivé comme tel :15secondes murales ne lui avaient donné que1,15seconde de simulation ; il n’est pas transformé en PASS par la réussite03.

Le contre-audit HIGH attribue exactement les 18 handles du pic des cibles : couleurs/profondeurs du compositeur, Bloom, ombres et PBO. Les rôles sémantiques non résolus et les avertissements d’alias restent consignés. Le snapshot de teardown précède `context.close` ; il ne prouve pas une libération après fermeture.

Les seuils de pools connus du profil de référence balanced sont respectés sur ce corpus. HIGH est clos, coûte davantage et dépasse le seuil connu de32MiB pour les cibles ; il ne faut pas annoncer que tous les presets respectent ce seuil. Les copies cachées du framebuffer/compositeur, le padding et le driver restent non bornés par ces outils ; `overallVRAMBudgetPass` reste faux. Ce sont des stockages logiques GL observables sur rendu logiciel instrumenté, sans mesure de VRAM physique, de FPS smartphone ou de latence tactile. Les trois films Marc ordinary sont techniquement complets et le reçu Root clôt la QA locale étape9 avec **PASS LOCAL** ; la réussite CI, Pages et les contrôles publics/offline après déploiement restent **À ÉTABLIR**.
