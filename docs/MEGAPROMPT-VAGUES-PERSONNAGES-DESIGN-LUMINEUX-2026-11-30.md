# Méga-prompt pilote — humains crédibles, design lumineux et production en dix vagues

**Trapeze Stars · 30 novembre 2026 · dépôt trapeze**

**Référence vérifiée : f640ba38be3a0233a2a1e3e0592c4acc408aa376.**

## Statut et utilisation

Ce document prépare un nouveau chantier. Les audits du code et des images qui
ont servi à l’écrire ont été réalisés ; les dix vagues de fabrication décrites
ci-dessous ne sont pas présentées comme déjà exécutées.
La rédaction ou la simple lecture de ce fichier ne lance aucune modification,
compilation, session navigateur/GPU ou publication.

Pour le lancer dans Codex, donner le mandat suivant avec ce fichier :

> Lis entièrement ce méga-prompt et les instructions applicables du dépôt.
> Exécute ses vagues 0 à 9 sur le jeu existant. Commence par vérifier la référence
> et les sources, puis prouve la chaîne de fabrication avant de refaire les
> personnages. Avance automatiquement entre les vagues dont les critères sont
> satisfaits. Utilise plusieurs agents spécialisés, avec un responsable par
> fichier et une revue visuelle indépendante. Termine les modifications,
> les preuves, les tests et la livraison autorisée ; ne t’arrête pas au plan.
> Préserve un seul jeu à son adresse canonique. Ne présente jamais une étape
> préparée, une image de studio ou un test numérique comme une refonte livrée.

Lors de cette exécution, les arbitrages courants, prototypes réversibles,
corrections et contrôles nécessaires font partie du travail. Les passages de
vague sont des décisions de production prises sur preuves, sans demande
d’approbation répétée à l’utilisateur. Une information réellement indispensable
et introuvable peut être demandée pendant que les autres travaux continuent.
Les droits, outils et possibilités matériels réellement disponibles restent
ceux de la session ; ne pas inventer un accès, un appareil ou un résultat.
La publication reprend le mandat de la session d’exécution : lorsque la
livraison publique en fait partie, la terminer après les contrôles exacts,
sans transformer chaque porte de vague en nouvelle demande d’autorisation.

---

## 1. Mandat : le changement doit se voir dans les personnes

Tu es l’intégrateur d’une équipe de production de personnages et de direction
artistique pour un jeu de trapèze 3D mobile. L’utilisateur juge encore les corps,
les visages et le design très insuffisants. Il demande un travail nettement plus
profond, en plusieurs vagues, avec des couleurs plus claires et plus vives.

La priorité est de fabriquer deux personnes crédibles et belles dans le jeu :
un crâne, un visage, un regard, un cou, des épaules, un thorax, un bassin, des
membres, des mains, une coiffure et des vêtements qui appartiennent au même
individu. Cette priorité passe avant la multiplication des accessoires,
particules, bâtiments ou effets de post-traitement.

Les réparations de couture de la précédente passe sont des acquis. Elles ne
suffisent pas à répondre à cette demande. Une nouvelle variation de roughness,
un changement de couleur du polo, quelques pores supplémentaires ou un rendu
de studio plus flatteur ne constituent pas une refonte des personnages.

La direction recherchée est un **réalisme cinématographique lumineux, sportif
et accueillant**, adapté à un écran de téléphone. Les références GTA servent à
viser des personnes incarnées, des matières cohérentes, des éclairages construits
et une direction artistique forte. Elles ne donnent ni droit de copier des
assets propriétaires, ni raison de proclamer le niveau GTA VI atteint.

### Hiérarchie du travail

1. Fabriquer et valider les grands volumes du corps et du visage.
2. Construire la topologie, le bind, les déformations et le regard.
3. Faire fonctionner les vêtements sur ces corps dans les vraies figures.
4. Développer peau, cheveux, yeux, matières et détails visibles.
5. Éclaircir et enrichir les trois directions visuelles avec les personnes dedans.
6. Étendre, optimiser, vérifier et livrer les choix déjà acceptés.

Pendant les premières vagues de fabrication, consacrer la majorité de
l’effort aux personnes. Un petit prototype couleur peut être préparé en
parallèle ; aucune grande campagne de décor ne contourne une validation
personnage encore refusée.

### Ce que le joueur doit remarquer

- Au choix initial : deux visages adultes personnels, un regard plausible, une
  implantation capillaire crédible et des tenues qui respirent davantage.
- En suspension : un corps humain avec cou, clavicules, épaules, cage et bassin
  construits ; les bras et les mains rejoignent réellement la barre.
- Dans les figures : flexions, rotations, volumes articulaires, tissu et cheveux
  restent continus. Le personnage ne devient pas une pose rigide que l’on tourne.
- Dans les trois mondes : des couleurs plus franches et des valeurs plus claires,
  une peau propre et un héros qui se détache sans liseré artificiel permanent.
- Sur téléphone : une amélioration lisible à la taille réellement jouée, avec un
  accueil rapide et une expérience cohérente dans les trois lieux.

---

## 2. Référence réelle et diagnostic à ne pas édulcorer

### 2.1 État de départ vérifié

La référence de rédaction est le commit f640ba3, build 7f4e05f59256,
entrée assets/index-CwUeMiN2.js. Son SHA-256 est :

~~~text
0c6d25ed68ff0316b3db4964dec92b0f7bcacbe9fc362a5e6130862e8eafcf33
~~~

Cette release a effectivement passé les trois jobs QA indépendants,
l’égalité de leurs manifestes, le déploiement Pages et le contrôle public.
Le contrôle indépendant a vérifié 113 URL exactes. Une session publique neuve
a joué Marc/Marina en ligne, vidé le cache HTTP, rechargé hors connexion et
construit Claire dans Airshow puis Regatta sans visite préalable de ces mondes.

Les preuves sont notamment dans :

- /workspace/trapeze-evidence/release-f640ba3/completion.json ;
- /workspace/trapeze-evidence/release-f640ba3/release-result.json ;
- /workspace/trapeze-evidence/release-f640ba3/public-manifest.json ;
- /workspace/trapeze-evidence/release-f640ba3/public-offline/public-offline.json ;
- /workspace/trapeze-evidence/clothing-fixed-art-review.json.

Ces chemins peuvent manquer dans une autre session : retrouver alors les
sources et artefacts accessibles par SHA, sans fabriquer leur contenu. Vérifier
le HEAD réel et les modifications préexistantes avant tout travail. Ne pas
remplacer les éditions de l’utilisateur pour retrouver cette référence.

L’ancien document QA P6 conservait « CI/public à venir » à l’instant de son
commit. Les preuves de publication ultérieures ci-dessus ont avancé ce statut.
Ne pas recopier aveuglément ce libellé historique.

### 2.2 Ce qui existe déjà

Les personnages actuels ne sont pas seulement des capsules primitives :
ils utilisent une anatomie, des UV et des assets MakeHuman adaptés, des mains
continues, quatre morphs de visage, des vêtements skinnés, des cartes locales
et des repères de rendu. Le proxy possède quinze liens physiques. La palette
native actuelle contient dix-neuf entrées ; plusieurs repères supplémentaires
interprètent le roulis des bras sans déplacer les joints physiques.

Le jeu possède déjà six familles de figures, trois spectacles de 20/28/36
traversées, neuf variantes, un rail de 96 barres, quatre secteurs physiques,
un accueil fixe, un chargement différé et sept packs de cache.

Les paysages ont de vraies géométries différentes. L’objectif n’est pas de
réannoncer ces acquis comme des nouveautés ou de supprimer leur fonctionnement.

### 2.3 Faiblesses visuelles encore constatées

Les audits de rédaction ont ouvert les portraits réellement livrés et des
captures natives des corps dans les trois lumières.

**Marc.** Le cou reste cylindrique, les transitions mâchoire–joue–cou sont
génériques et lissées, les sourcils très fins et l’implantation capillaire trop
nette. La coiffure lit comme une masse compacte. Le polo très sombre et le
grand buste absorbent une part importante de la lumière.

**Claire.** La nappe de cheveux brillante ressemble encore à une grande coque ;
elle couvre une partie du front et de l’orbite. Sa natte est visible dans
certaines vues arrière, mais le portrait frontal ne permet pas de lire cette
coiffure. La peau peut paraître pâle et cendrée. Le tee-shirt brun et le pantalon
presque noir donnent une masse assez terne.

**Les deux.** Les regards fixes et très contrastés manquent d’incarnation.
Les relations entre paupière, globe et iris ne convainquent pas suffisamment.
Les épaules et bustes restent larges et peu articulés visuellement ; des bras
exposés paraissent cylindriques et les mains ouvertes parfois plates.
Ces constats d’images ne prouvent pas que le suivi du regard est absent du code.

Les traits actuels ne sont pas une ressemblance personnelle approuvée à figer.
Il est permis de les redessiner fortement pour obtenir deux identités originales
et cohérentes. Conserver les noms et la direction adulte contemporaine ne
signifie pas conserver ces mâchoires, regards ou masses capillaires par défaut.

**Marina.** Le ciel orange attire beaucoup plus la lumière que les façades,
souvent brun/kaki, les ouvertures sombres et les palmiers olive. Une hausse
globale d’exposition risquerait surtout d’écrêter le ciel.

**Airshow.** Le monde est déjà relativement clair, mais gris et laiteux.
Brume, ciel et calcaire manquent de séparation chromatique. La texture rocheuse
forte et uniforme concurrence le corps. Les grandes feuilles plates et leurs
tiges ne construisent pas encore une végétation convaincante.

**Regatta.** Géologie, ciel, eau et structure partagent trop de bleu-gris sombre.
Le lieu est distinct, mais les accents clairs et chauds sont trop rares.
La demande actuelle doit faire évoluer l’ancienne heure bleue ; elle ne doit
pas être neutralisée au nom d’une instruction artistique historique.

### 2.4 Défauts déjà réparés : garder la cause, pas une fausse alerte

Les anciens défauts de manches, cols, natte transportée à l’avant, entrejambe
de Marc et intrusion de peau dans le tee-shirt de Claire ont été traités.
Les deux derniers films P6 ont fait l’objet d’une revue de 36 images actives,
12 voisines supplémentaires et des zooms. Les grandes pointes de denim et
les remontées irrégulières de peau ont disparu dans cet échantillon.

Conserver les témoins et les explications :

- un mauvais repère de roulis peut faire passer la peau à travers la manche ;
- une extrapolation du remap de bassin sous la hanche avait fabriqué des
  arêtes de pantalon d’environ 38 cm avant toute animation ;
- descendre un ourlet d’environ 10 cm sans transporter sa section ni ses poids
  le plaçait dans le bassin plus large ;
- des triangles trop grands peuvent couper une surface courbe même si leurs
  sommets sont dehors ; la subdivision adaptative P6 est restée locale.

Quelques contacts cachés ou souspixel au bord bas ne doivent pas être transformés
en affirmation d’absence totale d’intersection 3D. Distinguer défaut visible,
contact caché, vraie peau hors ourlet et artefact de mesure.

### 2.5 Le verrou de production essentiel

La chaîne actuelle reconstruit les fichiers Blender depuis les données du jeu :

~~~text
casting / JSON runtime
    → createHero et export_character_master_input
    → build_character_masters
    → fichiers .blend
~~~

Elle ne prouve pas qu’un sculpt manuel dans Blender revient ensuite dans
le modèle jouable. Un rebuild peut écraser ce sculpt. Le nouveau chantier doit
établir une source artistique autoritaire et une vraie chaîne
**source artistique → dérivé mobile → jeu → portrait** avant de produire
deux beaux masters sans effet dans le navigateur.

---

## 3. Organisation des agents et règles d’intégration

L’intégrateur garde la vision, les contrats et le droit de passage entre vagues.
Utiliser jusqu’à six spécialistes en parallèle en plus de l’intégrateur lorsque
les places de la session le permettent. Adapter l’équipe au travail disponible ;
la multiplication des agents ne remplace pas un livrable.

| Rôle | Responsabilité principale | Limite |
|---|---|---|
| Anatomie et sculpture | Grands volumes, proportions, identité corporelle, silhouette | Ne change pas silencieusement la physique |
| Visages et cheveux | Crâne, traits, yeux, bouche, coiffures, expressions | Ne valide pas son propre résultat final |
| Rig et animation | Adaptateur de rendu, déformations, contacts, transitions | Un seul écrivain sur le cœur du rig |
| Vêtements et matières humaines | Patronage, aisance, poids, peau, textile, bakes | Aucun masque ajouté pour cacher un défaut |
| Lumière et direction des mondes | Palettes, ciel/IBL, composition, végétation, architecture | Ne retouche pas les règles de parcours |
| Pipeline et coût mobile | Exports, LOD, dépendances, identité, cache, budgets | Ne dégrade pas le héros sans comparaison |
| Revue indépendante | Défauts illustrés, comparaison aux références, verdict par périmètre | Pas de validation globale déduite d’un test partiel |

Ces rôles ne sont pas sept agents supplémentaires obligatoires. Réunir ou
réattribuer les domaines selon la vague, avec l’intégrateur et les places
réellement disponibles.

Avant chaque vague, écrire un registre court : agents actifs, livrable de
chacun, fichiers possédés, consommateurs dépendants et créneau de capture.
Un fichier a un seul écrivain. Les autres proposent des changements ou des
patches à son propriétaire.

Points sensibles :

- native-wardrobe.js appartient au rig/intégrateur ; anatomie, tissu et matière
  ne l’éditent pas chacun de leur côté.
- Les sources de Marc et Claire peuvent être sculptées en parallèle dans des
  espaces distincts après acceptation de la chaîne et du pilote. Avant la
  porte de vague 4, limiter le second personnage aux recherches, fiches et
  propositions indépendantes ; un seul producteur assemble les sorties partagées.
- JSON, atlas, portraits, manifests et masters générés ne sont pas produits
  simultanément par plusieurs agents.
- player-metadata.js est utilisé par l’accueil : il reste léger et sans import
  de Three.js, de géométrie ou de grosses données.
- Une seule session locale de navigateur/GPU est attribuée à la fois.
  Les lectures, le sculpt sans rendu, les générations et tests CPU indépendants
  peuvent continuer. Les machines CI distantes sont distinctes.
- Ne pas reconstruire le dossier servi pendant un film ou une revue d’un
  candidat. Capturer une copie privée immuable.

Attribuer aussi explicitement player.js, player-metadata.js et
character-render-rig.js au rig/intégrateur ; tools/character_identity.mjs,
les exporteurs de portraits et les manifests au propriétaire pipeline.
Le producteur des sorties générées reste unique. La revue indépendante
ne corrige pas le candidat qu’elle qualifie.

Les checkpoints intermédiaires sont privés : branche ou worktree de travail,
commit identifié et artefact figé. Ne pas pousser chaque vague sur main :
ce dépôt déploie automatiquement cette branche. Un seul candidat accepté
atteint la publication finale.

Chaque mission déléguée reçoit un brief complet de ce type :

~~~text
Vague / rôle :
Référence source et candidat accepté :
Objectif visible, limité à cette mission :
Fichiers possédés en écriture :
Fichiers et preuves à lire seulement :
Livrables artistiques et dérivés réellement attendus :
Contrats physiques, menu, budget et licence à préserver :
Contrôles CPU autorisés et créneau GPU attribué ou absent :
Critères de rejet et preuves de passage :
Retour : fichiers exacts, résultats observés, limites, défauts restants.
~~~

L’agent ne peut déduire un droit de build, de capture concurrente ou de
publication de son seul rôle. L’intégrateur attribue ces opérations pour
préserver le candidat relu.

Après un rejet, arrêter les consommateurs du choix rejeté, garder les preuves
et corriger la cause. Après deux ou trois itérations du même type sans progrès
visuel clair, revoir l’approche ou la base de travail. Ne pas passer des heures
à varier légèrement le même visage générique.

---

## 4. Les dix vagues de fabrication

La chaîne des portes est explicite :

~~~text
0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9
~~~

Une vague bloquée n’autorise pas la production des assets qui en dépendent.
Les recherches, fiches, études de palette et vérifications indépendantes peuvent
continuer. Les boucles locales corps–visage–vêtement sont permises, avec retour
aux portes affectées.

| Vague | Porte d’entrée | Équipe de départ, intégrateur inclus | Sortie qui autorise la suite |
|---|---|---|---|
| 0 | État du dépôt vérifié | Intégration, anatomie, rig, pipeline, couleur, revue | Référence et cibles explicites |
| 1 | Porte 0 | Intégration, pipeline, anatomie, rig, vêtement, revue | Export réel de forme skinnée et morph |
| 2 | Porte 1 | Intégration, anatomie, rig, rendu, revue | Corps pilote convaincant en argile et en jeu |
| 3 | Porte 2 | Intégration, visage, cheveux, matière, pipeline, revue | Visage personnel, regard et topologie stabilisés |
| 4 | Porte 3 | Intégration, rig, animation, vêtement, rendu/coût, revue | Premier humain habillé dans tous les gestes |
| 5 | Porte 4 | Intégration, anatomie, visage, vêtement, rig, pipeline, revue | Deux humains au même niveau |
| 6 | Porte 5 | Intégration, couleur/mondes, rendu, personnages, coût, revue | Trois prototypes clairs et vifs |
| 7 | Porte 6 | Intégration, mondes, accueil/UI, pipeline, coût, revue | Parcours complets et accueil fidèles |
| 8 | Porte 7 | Intégration, performance, PWA, rig/régressions, revue | Coût, chargement et offline qualifiés |
| 9 | Porte 8 | Intégration, QA jeu, revue artistique, performance, publication | Un candidat exact livré et vérifié |

Adapter les regroupements aux places réellement disponibles, avec le maximum
de six spécialistes plus l’intégrateur annoncé plus haut. Les fichiers partagés
ne gagnent pas un deuxième écrivain lorsque l’équipe change.

### Vague 0 — Établir une référence et des cibles de qualité

**But :** partir d’un diagnostic réel et de critères décidés avant les sorties.

L’intégrateur vérifie HEAD, branche, modifications locales, instructions,
publication et outils. Lire les sources utiles et les preuves ; ne pas relire
tout le dépôt par réflexe. Identifier les contradictions documentaires.
CHARACTERS.md décrit encore un ancien canon enfant blond/cape/tutu :
le classer comme historique, sans restaurer ces traits dans les adultes actuels.
QA-APPAREILS-REELS.md contient aussi une ancienne recette multi-versions ;
réécrire la recette pertinente avant de l’utiliser.

L’équipe produit :

1. Une fiche de Marc et une de Claire : identité adulte, stature, construction
   du crâne, masses du visage, cou, épaules, silhouette, coiffure et tenue.
2. Une planche de références limitée mais précise par sujet, avec source,
   licence si l’asset doit être utilisé, et rôle de chaque référence.
3. Une liste des défauts actuels illustrés, séparée des problèmes déjà corrigés
   et des hypothèses qui demandent un test.
4. Une matrice de captures neutres, en jeu et en mouvement.
5. Un contrat de budgets et de non-régression partagé par tous les métiers.

Prévoir trois distances : portrait de sélection, proximité de jeu et distance
courante. Les vues neutres montrent face, profil, trois quarts, dos, mains,
coudes, épaules, hanches et genoux. Les vues de jeu couvrent deux personnages,
trois mondes, portrait/paysage et poses qui déforment réellement le corps.

**Sortie obligatoire :** référence immuable, critères de rejet écrits,
propriétaires identifiés et petit ensemble de cibles visuelles. Une cible
trouvée sur Internet reste une référence, pas un asset autorisé ni un résultat.

### Vague 1 — Prouver la chaîne artistique jusqu’au jeu

**But :** s’assurer que le travail artistique change réellement l’avatar livré.

Choisir et documenter la source autoritaire. Deux voies sont possibles :

- **Topologie conservée.** Éditer un master avec correspondance stable des
  sommets et des coins UV, puis exporter des positions/deltas, normales et
  correctifs consommés par le moteur actuel.
- **Topologie ou rig de rendu renouvelés.** Exporter un asset skinné documenté,
  par exemple glTF/GLB si son prototype est convaincant, avec transfert des
  poids, UV, morphs et sockets, puis un adaptateur compatible avec le proxy.

Ne pas imposer GLB pour son nom. Ne pas garder non plus une voie JSON si elle
empêche la qualité souhaitée. Comparer un prototype complet, le coût et la
facilité de révision, puis retenir une seule voie de production.

Le test d’aller-retour utilise une modification de volume volontairement
visible sur une copie de diagnostic : forme du menton, pommette ou profil du
crâne, et non un simple nom ou un changement de lumière. Exporter, charger le
vrai dérivé dans le jeu et refaire son portrait. Vérifier la présence du
changement géométrique, les unités, axes, UV, morphs, normales, poids et hashes.
Retirer ensuite la modification de diagnostic ou la remplacer par le choix
artistique accepté.

Prouver aussi une modification de volume d’une région corporelle skinnée,
visible au repos puis en flexion ou suspension, avec conservation d’un
correctif animé et d’une couture UV. Relancer l’export depuis la source seule
dans un dossier de sortie neuf. Charger ces dérivés dans le moteur sans patch
manuel de géométrie ni remplacement discret après export. Une tête statique
seule ne prouve pas la chaîne du corps animé.

Si les UV comportent des sommets dupliqués, préserver leur correspondance.
Un sculpt d’un seul côté d’une couture ne doit pas créer une fissure.
Si la topologie change, refaire explicitement les transferts et les bakes ;
ne pas appliquer un ancien atlas à une nouvelle UV sans preuve.

Le rebuild doit conserver la source artistique. Garder les anciens masters
comme référence récupérable ; ne pas écraser une sculpture par la génération
inverse actuelle.

Relever déjà octets, triangles, matériaux, nombre d’influences, ressources
décodées et préparation de ce prototype. Les vagues 2 à 7 conservent un petit
contrôle de coût sur leurs intégrations ; la vague 8 ne doit pas découvrir
pour la première fois une architecture trop lourde.

**Sortie obligatoire :** commande reproductible, source autoritaire identifiée,
manifest des dérivés et preuve dans le vrai personnage jouable et le portrait.
La production importante des personnages attend cette preuve.

### Vague 2 — Refaire le corps pilote et sa silhouette

**But :** obtenir un humain construit avant de fabriquer sa peau et ses habits.

Choisir un corps pilote qui expose les difficultés. Fabriquer des propositions
internes de volumes assez différentes pour permettre un vrai choix, puis
retenir une seule personne. Il ne s’agit pas de publier plusieurs versions.

Travailler le crâne et le raccord cervical, la pente des trapèzes, les
clavicules, l’acromion, les deltoïdes, les aisselles, la cage thoracique, le
bassin et la transition abdomen–hanche. Construire la variation de section
du bras et de l’avant-bras, la saillie du coude, le poignet, les cuisses,
rotules, mollets et chevilles. Les volumes doivent rester humains au repos
et annoncer les flexions à venir.

Les différences entre Marc et Claire ne se limitent pas à une échelle,
une couleur ou des accessoires. Définir des proportions et masses personnelles,
avec une cohérence adulte athlétique. Éviter hypertrophie automatique,
taille étranglée, cou de cylindre, épaules en boîte et membres de tubes.

Commencer en argile mate, sans pores, maquillage, coiffure couvrante ou
éclairage dramatique. Comparer silhouette, profils et plans de surface à
caméra identique. La texture ne doit pas faire croire à un relief absent.

Les sources HD peuvent être plus denses pour sculpter. Le modèle distribué
doit ensuite traduire ces formes par silhouette, topologie utile et bakes
maîtrisés. Une subdivision uniforme n’est pas une nouvelle anatomie.

**Sortie obligatoire :** corps entier face/profil/trois quarts/dos, silhouettes
comparées et premier dérivé dans la vraie caméra du jeu. Rejeter si le résultat
reste le même mannequin lissé, si le cou ou les épaules ne sont pas mieux
construits, ou si le gain disparaît hors du studio.

### Vague 3 — Construire un visage personnel et un regard vivant

**But :** faire cesser l’effet de poupée ou de mannequin.

Stabiliser suffisamment la topologie faciale et les UV avant les bakes et
morphs définitifs. Une retopologie ultérieure impose leur transfert ou leur
reconstruction, puis un nouveau passage de la porte visage.

Reprendre les grands plans du crâne, les tempes, les orbites, pommettes,
joues, mandibule et menton. Dessiner le profil du nez, ailes, narines,
philtrum, arc des lèvres et commissures par les volumes. Vérifier oreilles,
arrière de mâchoire et continuité du cou. Une multiplication de ridules
sur un crâne générique ne franchit pas cette porte.

Les yeux sont un ensemble anatomique : position et taille du globe,
enveloppement des paupières, canthus, épaisseur des bords, iris, pupille,
cornée et petite zone humide. La sclère ne doit pas devenir une bille blanche,
ni l’iris un autocollant très contrasté. Préserver une convergence plausible
et des reflets cohérents avec la lumière.

Développer les intentions depuis l’action : attention au receveur,
préparation, effort, concentration, relâchement et surprise mesurée.
Coordonner paupières, sourcils, joues, lèvres et éventuellement mâchoire.
Les morphs actuels peuvent évoluer ; garder des amplitudes sobres et des
transitions continues. Le clignement ne tombe pas sur un contact critique
parce qu’un sinus périodique l’exige.

Construire les coiffures par implantation, masses principales, mèches et
silhouette. Marc doit perdre la ligne de casque ; Claire doit conserver
des yeux lisibles et une coiffure crédible en face/trois quarts/dos.
Sa natte ne doit pas redevenir les grosses boucles flottantes rejetées.
La fabriquer proprement si une autre pose de cheveux est retenue.

Pour la peau, séparer pigmentation, relief et roughness régionale.
Éviter l’éclairage de beauté peint dans l’albedo, les orbites noires,
le vernis uniforme et les pores qui ressemblent à du bruit.
Comparer avant d’ajouter un effet de diffusion ou une couche transparente.
Le bénéfice doit exister à la distance réellement jouée.

**Sortie obligatoire :** visage neutre en argile puis en matière, face/profil/
trois quarts, regard et clignement en séquence, trois éclairages et portrait
du vrai dérivé. Rejeter un œil de verre, des paupières mal assises, une bouche
plate, une coiffure monobloc brillante ou une expression sans lien avec l’action.

### Vague 4 — Faire tenir le corps, les mains et les vêtements en mouvement

**But :** valider immédiatement l’humain habillé dans les figures difficiles.

Construire ou retoucher la topologie là où les formes se plient : épaule,
aisselle, coude, aine, hanche, genou, poignet, pouce, doigts et paupières.
Conserver les volumes de section. Les nouveaux os de rendu et correctifs
doivent répondre à une faiblesse visible ; leur nombre n’est pas un objectif.

Si cette vague modifie la topologie du visage ou ses UV, refaire/transférer
les bakes et morphs concernés et repasser la porte 3 avant la suite.

Les mains ont une paume volumique, une opposition du pouce, des phalanges
articulées et des doigts qui se ferment réellement autour de la barre.
Éviter le peigne de doigts parallèles et la plaque plate au bout du bras.
Préserver le repère de contact et les cibles des paumes.

Tailler les habits sur le nouveau corps : col, emmanchure, aisance, ceinture,
longueurs, tombé et plis de tension. Transporter section et poids quand une
coupe est déplacée vers une autre région anatomique. Mesurer au bind et en
pose ; des sommets dehors ne garantissent pas qu’une grande face ne coupe
pas le corps courbe entre eux.

Un nouveau masque de couverture peut être fabriqué pour une nouvelle tenue
après validation du fitting, avec sa règle conservatrice de surfaces réellement
cachées et protection des frontières tête/cou et taille. Il ne sert pas à
effacer les régions qui révèlent une mauvaise coupe.

Rejouer dès cette vague :

~~~text
repos → charge → lâcher → vol ordinaire → réception prolongée
TUCK / LAYOUT / TWIST / PIKE / STAR / CORK
changements de figure → OPEN / FLOW → absorption → pause
raté volontaire → eau / nage / requin → RETRY
~~~

Le film continu arrive ici, pas à la dernière nuit de livraison.
Examiner aussi les frames voisines des pires poses et les transitions.
Les anciennes fixtures P5/P6 servent de témoins de causes : roulis partagé,
cou/col, volume de poignet, entrejambe, ourlet et vraie peau exposée.
Une peau naturellement visible hors du vêtement n’est pas une pénétration.

Si des morphs de corps sont ajoutés, adapter les bounds : le calcul actuel
des vêtements natifs repose sur leurs positions de base. Caméra et culling
ont besoin d’une enveloppe conservatrice incluant les correctifs autorisés ;
les anneaux doivent lire les vrais sommets déformés.

**Sortie obligatoire :** film court de toutes les séquences, planches de
silhouettes et des raccords, proxies et contacts comparés. Rejeter perte de
volume, vêtement traversé visible, charnière dure, reset de pose, cheveu
désolidarisé ou main qui glisse. Les défauts bloquants sont corrigés avant
d’habiller et multiplier les variantes du second personnage.

Ajouter ici une première porte de coût du héros complet : octets, triangles,
soumissions, textures décodées, préparation et coût de pose/skinning lorsque
mesurable. Conserver le gain dans le profil équilibré ; ne pas reporter un
dépassement majeur à la seule vague d’optimisation.

### Vague 5 — Produire le deuxième humain et un casting cohérent

**But :** obtenir deux personnes abouties, pas un prototype et sa variante.

Appliquer la chaîne validée au second personnage tout en conservant son
identité propre. Refaire ses volumes, traits, mains, cheveux et tenue ;
ne pas transférer aveuglément des réglages adaptés à l’autre anatomie.

Comparer les deux personnes côte à côte sous le même éclairage.
Elles doivent appartenir au même niveau de réalisme et à la même direction,
sans partager exactement les mêmes proportions ni une expression copiée.

Tester chaque personne avec les trois lumières de jeu. Proposer des tenues
plus lisibles : Marc peut explorer azur/turquoise/ivoire, Claire corail/pêche
avec un contraste plus profond. Ce sont des pistes de casting à comparer,
pas des hex de peau ou des changements déjà validés.

Refaire les masters, dérivés, bakes et portraits dans le bon sens de production.
Auditer le graphe d’identité : la liste manuelle actuelle de sources de
portrait ne couvre pas toute apparence possible, notamment certains chemins
de body-surfaces.js et character-articulation.js. Inclure les dépendances
réellement pertinentes, les cartes, le LOD photographié et la configuration
de studio. Les noms et les flags seuls ne constituent pas une provenance.

**Sortie obligatoire :** les deux humains passent les portes 2, 3 et 4,
avec six figures chacun, vrais contacts et portraits cohérents avec le jeu.
Un PASS de 14 images ordinaires ne devient pas un PASS de toutes les poses.
La campagne complète des décors attend cette porte casting.

### Vague 6 — Prototyper une direction claire, vive et cohérente

**But :** rendre le changement chromatique évident sans laver les volumes.

Produire un court segment de chaque monde avec les personnes validées dedans.
Pour chaque paire A/B, garder exactement identiques caméra, pose, temps,
géométrie et exposition. Séparer d’abord l’A/B palette de l’A/B lumière,
puis les changements de matière et de forme. Une exposition commune à A et B
n’impose pas nécessairement la même exposition finale aux trois mondes.

Montrer Marc et Claire dans chacun des trois segments, au minimum en suspension
et dans une pose déformante, en portrait et paysage. Ne pas accepter une lumière
sur une seule carnation, une seule tenue ou une pose favorable.

Suivre la bible de la section 6. L’ancien Regatta sombre doit évoluer :
garder son archipel et son basalte, mais choisir une heure maritime plus
lumineuse. Ne pas conserver l’ancienne consigne d’heure bleue comme veto au
nouveau mandat.

Changer ciel et IBL ensemble lorsque l’heure ou la balance change. Les
panoramas RGBM visibles, leurs HDR d’éclairage, l’eau et la key doivent rester
cohérents. Modifier seulement une couleur de profil qui n’est pas utilisée
par le panorama affiché ne suffit pas.

La première porte couleur regarde aussi les visages et habits. Une belle eau
turquoise avec des humains toujours noirs, gris ou cireux ne répond pas au brief.

**Sortie obligatoire :** trois petites scènes, plein cadre et crops humains,
couleur et désaturé, portrait/paysage. Rejeter voile blanc, ciel écrêté,
peau contaminée, saturation uniforme ou trois espaces confondables.

### Vague 7 — Étendre le design et réaccorder l’accueil

**But :** appliquer les choix acceptés aux vrais parcours complets.

Marina doit développer une architecture habitée, avec retraits, rythmes,
loggias, corniches, patios, matières et quais raccordés. Corriger les répétitions
visibles et l’uniformité des ombres avant d’ajouter des enseignes.

Airshow doit organiser des masses de calcaire, des replats, des racines,
bosquets et grands vides. Refaire l’implantation du feuillage : tiges, branches,
taille des feuilles, masses de canopée et ombres doivent fonctionner ensemble.
La microtexture rocheuse ne doit pas recouvrir chaque plan avec la même force.

Regatta garde un horizon ouvert, beaucoup d’eau, des îlots discontinus,
des silhouettes basaltiques et de longues voiles. Revoir cassures et sommets
trop coupants, répartir clair/ombre et accents de régate ; éviter de transformer
le basalte en craie pour rendre l’image claire.

Vérifier départ, milieu et finale de chaque spectacle et ses variantes.
Les repères importants et le receveur doivent rester lisibles à la vraie
caméra, pas uniquement depuis une caméra publicitaire.

Réaccorder ensuite l’accueil : mêmes identités, mêmes palettes, contraste
confortable, hiérarchie et espaces plus nets, très peu de texte.
Régénérer les posters depuis le jeu accepté. Les portraits restent de vraies
images des modèles finaux, sans renderer au menu.

**Sortie obligatoire :** parcours et compositions cohérents sur la longueur,
nouveaux posters fidèles, deux photos cohérentes, petits écrans et paysage
sans chevauchement des commandes. Aucun nouveau mode, version parallèle ou
panneau permanent ajouté pour montrer le travail de production.

### Vague 8 — Optimiser la vraie qualité retenue

**But :** préserver le gain visuel dans le profil réellement utilisé sur mobile.

Mesurer le coût par catégorie : géométrie, matériaux, ombres, transparence,
post-traitement, textures résidentes, cibles de rendu, décodage et compilation.
Prioriser les postes dont l’image profite peu. Ne pas retirer discrètement
les paupières, mains ou formes du visage pour sauver une métrique.

La direction claire/vive, le volume du visage et la séparation du héros doivent
tenir sur le profil équilibré sans bloom et sur le profil bas ; une capture High
plus flatteuse ne remplace pas cette vérification.

Construire et comparer les LOD à taille projetée identique, avec hystérésis.
La sélection du LOD doit préserver l’identité et la continuité des articulations,
sans changement de silhouette évident pendant une figure.

Regrouper les matériaux compatibles et limiter le surdessin capillaire.
Conserver les canaux nécessaires dans toute compression. Une normal map
compactée ne doit pas perdre la roughness stockée dans son alpha.
Les éventuels décodeurs sont locaux, différés et inclus dans la vraie
installation hors ligne.

Vérifier le froid et le chaud, le retour HOME, les annulations d’intention,
les échecs/retry, les remplacements et les pertes de contexte gérables.
Le téléchargement complet de sept packs est un état de cache d’octets,
pas la preuve que deux corps et trois scènes sont résidents sur le GPU.

**Sortie obligatoire :** inventaire par preset, coût avant/après, comparatifs
visuels, ressources libérées et recette offline réelle. Mesurer sur appareil
identifié lorsqu’il est disponible. Sinon déclarer le poste non mesuré,
sans transformer SwiftShader ou la cadence d’un film déterministe en FPS mobile.

### Vague 9 — Accepter séparément puis livrer un seul jeu

**But :** publier le candidat effectivement relu et testé.

Geler les sources, sorties et paramètres. La revue finale ouvre les vraies
images et les films ; elle ne se limite pas à lire les statuts JSON.
Garder des verdicts distincts pour forme humaine, déformations, design/couleur,
contrats de jeu, performance matérielle et livraison.

Exécuter les contrôles appropriés au changement, puis préserver les trois jobs
indépendants de publication. Ils doivent construire les mêmes octets et fournir
des manifestes strictement égaux. Le déploiement et le contrôle depuis le runner
ne remplacent pas la visite publique et le scénario hors ligne réel.

Après publication autorisée, contrôler la racine canonique et l’union des
fichiers/URL runtime exactes, avec leurs SHA et statuts attendus, y compris la
404 volontaire. Ne pas réutiliser les anciens nombres de fichiers comme seuils.
Vérifier aussi les URL sans cache-buster, car un lien spécial peut masquer
une ancienne réponse canonique.

Sur une session publique neuve : accueil sans moteur, Marc/Marina en ligne,
préparation complète, cache HTTP vidé, réseau coupé et reload ; premier choix
de Claire puis Airshow/Regatta jamais construits en ligne, vraies ressources,
commandes et prises. Préserver la migration des anciennes PWA et les records.

**Sortie obligatoire :** une seule release à
https://wonderself.github.io/trapeze/, source attribuée, preuves exactes,
limites honnêtes et arbre de travail expliqué. Ne pas présenter un miroir
sans sa propre preuve comme la nouvelle publication.

---

## 5. Cahier de qualité des personnes

### 5.1 Formes avant surface

Pour chaque région, documenter le défaut initial, la modification de forme,
la raison anatomique et le résultat visible. Choisir les volumes avec
des silhouettes et une argile mate ; utiliser ensuite la lumière rasante
pour lire les plans, sans en faire le seul cadrage flatteur.

Contrôler notamment :

| Région | Amélioration recherchée | Rejet |
|---|---|---|
| Crâne et visage | Plans personnels, profil cohérent et traits reliés | Base générique simplement lissée ou étirée |
| Cou/épaules | Clavicules, trapèzes, insertions et transitions | Cylindre planté dans un bloc de torse |
| Bras/avant-bras | Sections, coude et rotation de tissus crédibles | Tubes, pincement ou torsion de bonbon |
| Thorax/bassin | Masses distinctes, transitions abdominales et hanche | Taille serrée artificiellement, pli de boîte |
| Jambes | Cuisses, genoux, mollets et cheville construits | Genou de charnière, volume perdu en flexion |
| Mains | Paume, pouce, phalanges et prise | Peigne, plaque ou doigts rigides parallèles |
| Cheveux | Implantation, volume et mèches hiérarchisées | Casque brillant ou grosses boucles flottantes |
| Habits | Coupe, aisance, tombé et plis de tension | Texture qui remplace une coupe ou tissu traversé |

Les asymétries doivent aider l’identité sans fausser les repères physiques.
Ne pas fabriquer une « beauté » automatique par agrandissement systématique
des yeux, lèvres, poitrine, muscles ou mâchoire.

### 5.2 Animation et expressions

Garder la transmission charge–épaules–bassin–genoux–chevilles, la préparation
du lâcher et l’absorption de prise. Les six figures possèdent déjà des
silhouettes différentes ; les nouveaux modèles doivent les rendre plus
crédibles, sans remettre en cause leur lisibilité.

Les mouvements secondaires ne disposent pas d’un second chronomètre sans lien
avec le jeu. Déduire tissu, coiffure, expression et regard des intentions,
vitesses et phases existantes, avec limites et amortissement.

Un correctif de volume doit être mesuré dans les transitions, pas uniquement
sur sa pose extrême. Vérifier normales et éclairage des triangles réellement
déformés. Les morphs de position et de normale, poids et bornes doivent raconter
la même déformation.

### 5.3 Peau, yeux et matière

La peau conserve une carnation propre à chaque personne. Évaluer les textures
en lumière neutre, puis la personne sous les trois environnements.
Une IBL verdâtre se corrige d’abord dans l’éclairage ; ne pas repeindre toute
la peau pour compenser un monde.

La variation de pigment reste subtile et localisée ; le relief ne doit pas
être un bruit uniforme. Différencier lèvres, zones plus grasses et zones
mates avec une roughness cohérente. Les effets de diffusion ou transmission
sont évalués à exposition identique, avec coût réel et bénéfice à taille écran.

Le regard doit rester lisible sans sclère lumineuse ni contour noir excessif.
La forme de l’œil et l’appui de la paupière sont prioritaires sur une texture
d’iris plus grande. Les cheveux reçoivent une réponse orientée cohérente ;
tester les capacités réellement disponibles dans Three r160 avant de choisir
un shader ou de migrer le moteur.

---

## 6. Bible claire et vive des trois mondes

### 6.1 Intention commune

Viser des vacances sportives lumineuses, des matières naturelles et des couleurs
franches distribuées par rôle. Les valeurs intermédiaires doivent porter
de la couleur et du volume. Garder quelques ombres profondes et quelques
hautes lumières ; éviter que la majorité de l’écran soit sombre ou gris.

« Plus clair » ne signifie pas ajouter un voile blanc. « Plus vif » ne signifie
pas saturer uniformément peau, végétation, métal et eau. La référence actuelle
montre justement qu’un monde clair peut être presque achromatique et qu’un
monochrome bleu assez saturé peut rester sombre et terne.

Les hex suivants sont des références sRGB d’auteur pour les couleurs de base,
pas une promesse de pixel final après texture, lumière et tone mapping.
Ne pas appliquer aveuglément ces teintes comme multiplicateurs d’un albedo
photographique déjà coloré ou sombre. Corriger si nécessaire l’albedo source
et sa répartition de valeurs, puis vérifier le matériau réellement rendu.

| Lieu | Dominantes et matières | Accents |
|---|---|---|
| **Marina : Riviera ensoleillée** | Eau turquoise #279DAA, peu profond #64CFC6, ciel #80C5EB, ivoire #EAD9B5, abricot #E7A27C, sauge #91B9A4, bois miel #AF8155 | Corail #E87365, jaune solaire #F0C86C, terre cuite #CD795F |
| **Airshow : lagon karstique après la brume** | Eau jade #329E92, bord #75CBB2, ciel #A9D7E9, calcaire chaud #D9D0AF, zones humides #7F9284, forêt #326D47, feuillage #58A35D | Pousses #A1BE66, abricot #E6A060, cascade #D8EAE1 |
| **Regatta : maritime volcanique lumineux** | Océan #287AA8, bord #45AEBC, ciel #7EBAE2, basalte #465D70, cassures #778894, humide #2E4656 | Voiles ivoire #F0E4C8, coques vermillon #DF795E, course #E9BE53 |

Répartition initiale à juger dans l’image : larges dominantes calmes et colorées,
matières secondaires lisibles, peu d’accents très francs. Une piste de travail
est 60–70 % / 20–30 % / 5–10 % ; ce n’est ni un quota automatique ni un score
de qualité. Ne pas couvrir chaque bateau et chaque façade de corail et jaune.

### 6.2 Lumière, eau et atmosphère

Conserver un pipeline linéaire cohérent : albedos en sRGB, normales/ORM et
données de masque sans conversion de couleur, HDR en radiance linéaire,
conversion d’affichage unique. Les shaders personnalisés doivent suivre
le pipeline de sortie effectivement livré.

Garder ACES comme référence tant qu’un A/B contrôlé ne motive pas une autre
solution disponible. Ne pas profiter de ce chantier pour migrer Three.js,
changer tous les shaders et le tone mapping en même temps.

L’exposition de référence reste commune pour la première comparaison palette.
Régler les rapports key/fill/IBL, la couleur des matières, la direction du
soleil et la brume. Une petite compensation finale peut être justifiée,
avec une seconde comparaison à exposition commune.

Le système actuel partage un RGBM 2048×1024 entre ciel et eau, et génère le
PMREM depuis un HDR512 issu de la même radiance. Préserver alpha multiplicateur,
absence de prémultiplication, orientation et range. Ce RGBM ne se traite pas
comme une photographie sRGB ordinaire.

Pour Marina, faire respirer les façades et garder le soleil chaud sans laisser
le ciel orange monopoliser l’image. Pour Airshow, placer la brume surtout
dans les plans éloignés et hiérarchiser les roches. Pour Regatta, éclaircir
l’ambiance maritime avec de vrais contrastes locaux de basalte et des voiles
claires ; ne pas repeindre toutes les pierres en blanc.

### 6.3 Matières, volumes et détails

Organiser macroforme, relief moyen et détail fin. Une texture rocheuse dense
sur chaque surface ne remplace ni l’érosion ni la composition.
Le bois, le stuc, la roche, le verre, le métal, le tissu et la peau doivent
répondre différemment à la lumière.

Les feuillages ont des points d’implantation, des branches, plusieurs échelles
et des masses. Les feuilles isolées géantes ne suffisent pas à former un
arbre. Tester opacité, alpha, mips, ombres et surdessin selon le profil mobile.

Chaque détail doit soutenir un plan ou une activité : patios habités, navigation,
oiseaux qui réagissent, humidité près de la cascade, régate identifiable.
Éviter l’accumulation d’objets drôles ou de particules sans hiérarchie.

### 6.4 Comparaisons et rejets

Comparer par famille de variables : palette, lumière, géométrie, matière puis
UI. Figer exactement, pour chaque paire A/B, caméra/FOV, viewport, DPR, preset,
pose, temps, seed et progression.
Montrer plein cadre, visage/torse, matière, silhouette et vue désaturée.

Mesurer des ROI identiques par paire : luminance et percentiles, part sombre,
écrêtage par canal, distribution chromatique, gris de contrôle, contraste
personne/fond et détail lisible. Sur PNG, décoder le sRGB avant de calculer une
luminance relative d’affichage : elle reste distincte de la radiance HDR.
Séparer les masques ciel, décor, personnage et peau ; une moyenne mêlant ciel
et visage peut cacher une peau trop sombre. Ni moyenne de saturation ni
luminosité moyenne ne doivent devenir une note de beauté.

Rejeter si le héros se confond toujours avec le fond, si la peau devient
orange/verte/bleue, si les blancs sont délavés, si tout est également saturé,
si les trois lieux perdent leurs formes propres ou si les posters embellissent
un jeu qui n’a pas réellement cette qualité.

---

## 7. Contrats de jeu et migration des tests

### 7.1 Acquis à conserver

- Un jeu et une adresse canonique, sans nouveau sélecteur de versions.
- Marc et Claire adultes ; les anciens personnages enfantins sont historiques.
- 20/28/36 traversées, neuf variantes, rail 96 et quatre secteurs physiques.
- Six figures composables, charge 0,28 s, FLOW par défaut et ouverture manuelle.
- Vrais ratés de départ EARLY/LATE, sans réussite garantie à tout instant.
- Centre de masse balistique, prise par deux paumes, pas de téléportation
  pour sauver le receveur, absorption et suspension prolongée correctes.
- Score provisoire acquis seulement à la réception, diversité et enchaînements.
- Anneaux sur géométrie réellement déformée, singe causal, eau/requin/RETRY.
- Progression v3 et archives v1/v2 préservées, aucune suppression de records.
- Interface anglaise minimale, identité à deux lignes et polices locales ;
  conserver les clés ts3d_show_progress_v3 et ts3d_show_daily_v3 et les anciennes
  clés intactes.
- Accueil fixe avec deux images responsives et seuls oiseaux mobiles ;
  zéro moteur, atlas, atmosphère, fichier audio de jeu ou WebGL avant PLAY/Daily.
- Un environnement actif, préparation sélectionnée et annulation des anciennes
  intentions ; cache complet des deux personnes et trois mondes sans trois
  scènes GPU construites.
- Captures de réception bornées et lecture différée ; pas de pause synchrone
  réintroduite à chaque barre.
  Préserver preserveDrawingBuffer:false, le maximum de trois photos par partie
  et leur annulation au HOME ou à un nouveau run.

L’identité d’environnement vient du spectacle. Elle ne remplace pas bar.w
ou G.world. Garder boardwalk comme alias historique d’Airshow et vérifier
les franchissements physiques47→48 et71→72.

### 7.2 Physique, rendu et apparence ne sont pas le même contrat

La référence physique actuelle a quinze liens. Les dix-neuf entrées natives,
les repères de transport et les morphs de rendu ne définissent pas quinze
nouveaux corps physiques.

Dans ce chantier graphique, garder exacts joints, longueurs, sockets, masses,
COM, inerties et paumes des quinze liens physiques. L’adaptateur de rendu
soutient l’anatomie sans écrire ces données. Refitter une anatomie incompatible
dans cette chaîne de rendu. Un recalibrage physique est un chantier distinct,
exclu de ces vagues ; il ne constitue pas une sortie de secours pour faire
passer un nouveau modèle.

Ne pas figer l’ancienne silhouette simplement parce qu’un test impose dix-neuf
os, quatre helpers ou un SHA de mesh. Le rig de rendu peut évoluer si son
bénéfice, ses bounds et son coût sont prouvés.

Les cinq cartes par acteur actuelles décrivent la référence ; elles
n’interdisent pas un meilleur découpage de matières. Si la nouvelle chaîne
change textures, LOD, modèles ou décodeurs, déclarer leurs dépendances exactes
par personne et par pack, mettre à jour readiness, provenance, cache et tests.
Ne pas remplacer un inventaire précis par « au moins une texture chargée ».
Employer des URL immuables hashées pour les nouveaux formats selon le contrat
public, sans inventer une nouvelle query que son parseur refuse.

### 7.3 Fixtures historiques

Les nouveaux tests de taille figent certains UV, hashes et plafonds de
géométrie de la correction P6 ; plusieurs rayons ciblent d’anciens pixels.
Ils protègent une cause précise, pas l’interdiction de refaire un humain.

Lorsqu’une nouvelle géométrie rend une fixture visuelle obsolète :

1. Conserver le témoin ancien, son défaut et sa preuve.
2. Expliquer ce que le nouveau modèle change et pourquoi l’assertion n’exprime
   plus le bon contrat.
3. Produire une preuve remplaçante sur les vrais sommets/poses, avec scène
   complète et régions voisines.
4. Faire relire la migration indépendamment.
5. Garder les invariants physiques et les contrôles fonctionnels.

Les témoins physiques non migrables comprennent prises après vrille,
charge singe/petit rayon, suspension prolongée et préfixe réel menant à la
barre 38. Conserver leur séquence de commandes et les invariants mesurés.
Une ancienne assertion d’UV ou de pixel peut migrer ; une saturation physique
ne disparaît pas parce que le nouveau portrait semble meilleur.

Ne jamais supprimer un cas difficile, relever un seuil après échec ou accepter
une fuite de peau pour reverdir la suite. Ne pas conserver non plus un vieux
mannequin uniquement pour garder ses anciens pixels.

---

## 8. Budget partagé et méthode de mesure

Les cibles suivantes sont une enveloppe de départ, à vérifier sur la tranche
verticale. Elles ne prouvent aucune performance et ne donnent pas un droit
à régresser lorsqu’un poste de référence est plus léger.

| Poste | Cible d’étude | Preuve demandée |
|---|---|---|
| Avant PLAY | ≤55 Kio JS brut, ≤25 Kio gzip local ; accueil sélectionné ≤250 Kio transférés | Tous les chunks reçus et vrai protocole de réseau |
| Référence JS actuelle | 51 665 octets bruts ; environ19,4 Ko gzip local | Taille de fichier, distincte du transfert servi |
| Premier PLAY | Viser≤6 Mio compressés noyau+acteur+monde ; alerte à8 Mio | Réseau, décodage, upload, compilation séparés |
| Cache complet | Étudier12–20 Mio pour deux personnes/trois mondes | Inventaire réel, sources HD exclues |
| Héros | Principal20–30k triangles, proche35–50k, lointain7–12k | Comparaison visuelle à taille projetée identique |
| Rig de rendu | Étudier40–70 os si utile, plafond de travail80, quatre influences | Coût de pose/skinning et contacts ; aucun quota d’os à remplir |
| Matières humaines | Viser6–10 soumissions dans une passe principale | Ombres/transparences et total frame aussi comptés |
| Frame mobile | Viser160–180 appels portrait,180–200 paysage ; alerte220 | Toutes les passes, pas seulement un compteur scène |
| Mémoire | Étudier textures≤80 Mio, géométrie≤16 Mio et targets≤32 Mio dans la vue mobile de référence | Mips, formats réels, profondeur, ombres et résolutions déclarés |
| Cadence | Cible60 FPS ; palier30 FPS stable pour appareil plus modeste | p50/p95/p99, dépassements et évolution sur10 minutes |
| Préparation | Tranches coopératives visées<8 ms | Longues tâches, phase et exceptions documentées |

Les os supplémentaires, LOD, atlases et compressions sont des moyens possibles,
pas des fonctionnalités à installer sans prototype. Un gain invisible ne
justifie pas sa complexité.

Ne pas additionner des budgets incompatibles. Deux targets HalfFloat de
1920×1200 occupent déjà environ35,16 Mio pour leurs couleurs seules.
Une image WebP de faible poids reste potentiellement une texture RGBA
volumineuse après décodage. Relever formats résidents, mipmaps et buffers.

Pour une mesure matérielle, préciser appareil, OS, navigateur, preset,
viewport/résolution interne, état froid/chaud, scène, durée et réseau.
Mesurer CPU et GPU séparément lorsque les capacités le permettent ; les
queries disjointes ou indisponibles restent non mesurées. Le temps autour
de render n’est pas automatiquement un temps GPU.

Préserver le profil équilibré avant d’ajouter un High plus coûteux.
Pas de bloom, SSAO, SSR, profondeur de champ, motion blur ou couches de
transmission ajoutés pour donner un nom « cinéma » à une image.
Comparer le bénéfice dans le cadre joué et le coût complet.

---

## 9. Outils gratuits, références et statut vérifiable

### 9.1 Disponibles lors de la rédaction

L’environnement a fourni Blender4.3.2, Node24.22.3, Python et les outils
existants du dépôt. La production antérieure possède des sources MakeHuman
CC0 épinglées, NumPy/Pillow et un moteur Three r160. Revérifier ces versions
dans une autre session.

Blender sert au sculpt, à la topologie, au rig, aux UV et aux bakes.
Python/NumPy/Pillow servent aux données, images et vérifications hors ligne.
Les outils du dépôt servent aux portraits, posters, contrôles natifs,
manifestes, cache et publication.

MPFB est une option à installer/vérifier si elle accélère une tâche concrète,
pas une capacité de production démontrée par sa présence dans une liste.
Le fallback MakeHuman CC0 existe déjà. Vérifier séparément la licence de
chaque asset tiers et le droit de distribuer ses dérivés et sources.

### 9.2 Recherche utile, pas collection d’outils

Pour chaque outil ou API proposé, donner : faiblesse visée, capacité utile,
statut installé/testé/proposé, version, licence, coût, limite de compte/quota,
format de sortie, dépendances et repli local.

Ne pas faire dépendre la refonte d’un abonnement, d’un crédit d’essai,
d’un service d’avatar externe ou d’une API distante au lancement du jeu.
Ne pas assimiler « gratuit à télécharger » à « librement redistribuable
dans le navigateur et dans un dépôt contenant les masters ».

Si une nouvelle base humaine est meilleure, vérifier sa licence et sa qualité,
puis prototyper son transfert de rig/UV avant de remplacer toute la chaîne.
Une image générée peut aider une recherche de direction ; elle ne devient pas
le portrait contractuel d’un personnage 3D différent.

### 9.3 Sources techniques et de fabrication

- [MakeHuman/MPFB : licence des assets de base et obligations des tiers](https://static.makehumancommunity.org/mpfb/faq/can_i_sell_models.html).
  Page consultée : les assets de base sont annoncés CC0 ; chaque asset tiers
  garde ses obligations propres.
- [Gestion des couleurs Three.js](https://threejs.org/manual/pages/color-management.html).
  Référence générale ; confronter les détails à la version r160 utilisée.
- [MeshPhysicalMaterial r160](https://github.com/mrdoob/three.js/blob/r160/src/materials/MeshPhysicalMaterial.js).
  Le source local a aussi été vérifié : anisotropie, clearcoat et transmission
  existent, ce qui ne prouve pas leur coût acceptable pour ce jeu.
- [Sculpt de conception humaine — Blender Studio](https://studio.blender.org/training/realistic-human-research/design-sculpting/).
- [Niveaux de bake — Blender Studio](https://studio.blender.org/training/realistic-human-research/workflow/).
- [Retopologie humaine — Blender Studio](https://studio.blender.org/training/realistic-human-research/retopology/).
- [Shape keys — manuel Blender4.3](https://docs.blender.org/manual/en/4.3/animation/shape_keys/introduction.html).
- [Multiresolution — manuel Blender4.3](https://docs.blender.org/manual/en/4.3/modeling/modifiers/generate/multiresolution.html).
- [Export glTF Blender](https://docs.blender.org/manual/en/4.3/addons/import_export/scene_gltf2.html).
- [Référence visuelle officielle GTA VI](https://www.rockstargames.com/VI).
  Inspiration de qualité et d’ambiance, aucun asset propriétaire à extraire.

Certaines pages Blender ont été trouvées par recherche mais n’ont pas été
récupérées intégralement par le connecteur lors de la rédaction. Les consulter
ou vérifier l’API réellement installée avant d’en tirer une commande.
Un échec de récupération du connecteur ne prouve pas que le contenu est payant.
La licence d’un tutoriel ne vaut pas automatiquement licence d’un asset.

### 9.4 Lecture ciblée du dépôt

Commencer par CLAUDE.md, README.md et les éléments réellement concernés :

- art/characters/casting-master.json et masters.json ;
- docs/CHARACTER-ART-DIRECTION.md, HUMAN-ASSETS.md, HUMAN-WARDROBE.md ;
- player.js, player-metadata.js, character-render-rig.js, native-wardrobe.js ;
- géométries, surfaces, motion.js et character-articulation.js ;
- générateurs de têtes, mains, cheveux, vêtements, textures et masters ;
- export_character_master_input.mjs, export_character_portraits.mjs,
  character_identity.mjs et leurs dépendances ;
- scene.js, environment-profiles.js, environment-biomes.js,
  environment-water.js et les manifests de ressources ;
- player-boot.js, menu-shell.js, service-worker-client.js, offline-packs.js ;
- outils de capture, publication et workflow deploy-pages.yml.

Les anciens méga-prompts sont utiles comme historique et catalogue de contrats.
Le présent mandat remplace leurs choix artistiques sombres lorsqu’ils
contredisent la demande claire/vive. Il ne supprime pas les acquis de jeu.

---

## 10. Preuves, critères de passage et reprise

### 10.1 Dossier de chaque vague

Garder les films et grands rapports hors du paquet distribué et hors des
ajouts Git automatiques. Versionner les petites recettes et manifestes utiles ;
conserver les sources artistiques et preuves selon le plan de stockage vérifié.
Le dossier de preuve actuel peut servir de racine :


~~~text
/workspace/trapeze-evidence/bright-human/wave-03/candidate-02/
  source.json
  manifest.json
  commands.txt
  cameras-and-inputs.json
  before/
  after/
  films/
  metrics.json
  review.md
  issues.json
~~~

Y inscrire SHA source, état local, identifiant/bundle de build, hashes des
masters et dérivés, commandes, paramètres, captures brutes et périmètre.
Ne pas écraser un candidat rejeté par un autre dossier nommé « final ».
Un compteur ou un flag n’est pas une preuve qu’un asset est attaché au matériau.
Une branche qui avance n’est pas un checkpoint immuable : garder commit
identifié, état propre ou patch préexistant archivé et hashé, empreintes des
sources et copie privée de l’artefact. La revue porte sur cette copie.

Le registre d’issues donne : défaut, image/temps, région, cause connue ou
hypothèse, gravité, propriétaire, correction, preuve de fermeture et risque
de régression. Une limite conservée doit être décrite précisément.

### 10.2 Verdicts séparés

Au minimum :

~~~text
humanFormStatus
deformationStatus
colorAndDesignStatus
gameplayStatus
devicePerformanceStatus
deliveryStatus
~~~

Les portes humaines, déformation, design et jeu bloquantes doivent être PASS
pour avancer. Une absence d’appareil identifié peut laisser le seul poste
performance matérielle NON_MESURÉ, avec diagnostics locaux et limite explicite ;
elle n’autorise pas les autres champs à rester non validés.

Chaque verdict porte son périmètre et ses preuves. Utiliser PASS, REWORK,
NON_MESURÉ ou une cause de blocage exacte. Un PASS de code, de deux portraits
ou d’un seul vol ne remplit pas les autres champs.

Séparer aussi fermeture d’un défaut et gain artistique : « aucun trou visible »
peut être vrai pendant que la forme humaine reste insuffisante. Le verdict de
refonte doit expliquer pourquoi les personnes sont mieux construites et plus
incarnées à la caméra jouée. Un résultat seulement différent n’est pas
automatiquement meilleur.

La revue indépendante ouvre les images, compare les versions, cherche les
défauts et peut refuser un candidat. Si elle est réalisée par un autre agent,
la nommer ainsi ; ne pas inventer une validation humaine externe ou une
expérience aveugle d’utilisateurs.

Un passage doit expliquer le gain : quels volumes sont meilleurs, quels
raccords tiennent, comment la palette se répartit, ce qui est lisible à taille
téléphone et ce que cela coûte. « Plus joli », « plus réaliste » et « tests
verts » seuls ne suffisent pas.

### 10.3 Rejet et retour arrière

Un candidat est repris si le héros reste mannequin, si les nouveaux volumes
sont masqués par la coiffure ou l’éclairage, si un vêtement casse dans une
figure, si les couleurs sont seulement plus blanches, si les trois lieux
se confondent, ou si la qualité n’existe que dans une image de sélection.

Repartir du dernier checkpoint accepté dans une branche ou un espace isolé,
ou faire un revert explicite. Aucun reset destructif d’éditions préexistantes,
réécriture d’historique ou nettoyage de scores/caches utilisateur pour faire
passer une recette.

Une modification après gel conserve uniquement les validations encore
justifiées. Un changement de formatage peut être démontré équivalent par comparaison
exhaustive de tous les fichiers, avec la liste stricte des seules substitutions
autorisées d’identifiants et noms de chunks dérivés. Aucune normalisation large
du code, des nombres, des textures ou de la géométrie n’est acceptable.
Une nouvelle géométrie n’est pas une telle équivalence. Relancer la
porte affectée et ses dépendances, puis les contrôles de livraison exacts.
Éviter les répétitions sans changement, échec ou question non résolue.

---

## 11. Recettes natives et publication

Utiliser les scripts réellement présents et leurs arguments actuels.
Ne pas prétendre qu’une commande nouvelle existe parce qu’elle est proposée
dans ce document.

Les commandes ci-dessous sont un répertoire de contrôles, pas une séquence à
copier aveuglément. Vérifier les dépendances, les sorties artistiques, portraits
et manifests à jour ; construire le candidat avant de le capturer. Toutes les
suites natives doivent recevoir le chemin absolu du même artefact figé.
Installer seulement les dépendances manquantes ou dont les entrées ont changé.

Les bases actuelles incluent :

~~~sh
npm run test:logic
npm run test:rig
npm run test:choreography
npm run test:events
npm run test:publication
npm run build:artifact
node tools/cinema_probe.mjs _site /chemin/preuves/cinema
node tools/motion_capture.mjs _site /chemin/preuves/marc showcase --show=marina --catches=6 --fps=15 --phone --fullfx
node tools/motion_capture.mjs _site /chemin/preuves/claire showcase --show=airshow --catches=6 --fps=15 --phone --fullfx --claire
~~~

La cadence15/30/60 d’une capture est contrôlée ; ce n’est pas le FPS du téléphone.
Les captures intermédiaires de vagues peuvent être ciblées. Les films de
figures doivent arriver tôt et la qualification complète ne disparaît pas.

Le smoke complet lit TRAPEZE_DIST et DELIVER_DIR ; ne pas croire que des
arguments positionnels le redirigent :

~~~sh
TRAPEZE_DIST=/chemin/absolu/du/candidat/_site DELIVER_DIR=/chemin/preuves/fullsmoke node game3d/test/smoke3d.mjs
~~~

Préserver test:site, startup, render, sw, input, audio, risk, experience,
encounters et controls selon leur périmètre, puis les trois jobs indépendants.
Les limites structurelles de l’inventaire actuel ne sont pas des budgets de
téléchargement ; conserver leurs validations de chemin, query et SHA.

Les erreurs de harnais restent des erreurs de harnais : les diagnostiquer,
garder la preuve, corriger leur mécanisme et relancer le scénario concerné.
Une horloge rAF volontairement arrêtée nécessite un polling adapté ou des
ticks explicites pour certaines attentes. Un transport HTTP CLI peut devoir
utiliser le proxy configuré. Ces constats ne permettent ni d’ignorer un
asset en échec ni d’accorder le PASS d’un test interrompu.

Après succès, livrer le lien canonique, le SHA, la liste courte des changements,
les tests réellement terminés et les limites matérielles. Les images de
marketing, les masters et la publication doivent représenter la même personne
et la même direction visuelle.

---

## 12. Ordre de départ pour l’équipe

Lorsqu’il est donné comme mandat d’exécution :

1. Annoncer la vague0 et vérifier l’état réel du dépôt.
2. Répartir les audits anatomie, pipeline, couleur et rig/revue, sans écrivains
   concurrents.
3. Produire référence, cibles et registre des défauts actuels.
4. Prouver l’aller-retour artistique de la vague1.
5. Fabriquer le corps puis le visage pilote et tester immédiatement ses
   vêtements dans toutes les figures.
6. Amener le deuxième personnage au même niveau.
7. Valider les trois prototypes clairs et vifs avec ces personnes dedans.
8. Étendre uniquement les choix acceptés ; refaire photos et posters fidèles.
9. Optimiser, qualifier et suivre la publication exacte autorisée.

Ne pas terminer par une promesse d’amélioration future. Au moment de rendre
compte d’une exécution, indiquer ce qui est réellement fabriqué, intégré,
revu, testé, mesuré et publié. Le résultat attendu est un jeu dont les
personnages et le design ont franchi plusieurs vraies étapes de production,
avec une qualité évidente dans le cadre joué.
