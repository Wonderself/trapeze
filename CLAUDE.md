# Trapeze Stars — consignes du dépôt

## Direction actuelle

La demande du **29 novembre 2026, après 14 h UTC**, allonge nettement les
niveaux, éloigne davantage les barres, accélère fortement la charge et demande
un rendu plus naturel et cinématographique. Elle supplante les bornes 6/8/10
et la charge de 0,70 s de la passe de 11 h 54. Conserver le jeu de six figures
accessible et les mouvements continus. **FLOW / Auto-open est activé par défaut** : le joueur dose
JUMP, relâche et compose ses figures ; le corps se déploie automatiquement avant
la réception. OPEN reste disponible volontairement. Désactiver Auto-open dans
les réglages conserve le contrôle manuel et ses vrais risques. Le réglage est
persisté séparément, sans effacer les records historiques ou les étoiles.

Six commandes composables : **FLIP** (groupé), **LAYOUT** (tendu), **TWIST**
(vrille axiale), **PIKE** (carpé), **STAR** (écart en rotation axiale) et **CORK**
(salto avec vrille sur les deux axes). Seules les vraies figures réalisées
rapportent des points ; une pression rapide sans mouvement qualifié ne suffit
pas. Le corps reste balistique et les deux paumes doivent réellement atteindre
la barre. Les vols plus longs donnent de la place aux enchaînements.

La priorité visuelle est la continuité du corps : genoux et coudes souples,
transmission épaules → bassin → genoux → chevilles, vraie préparation puis
absorption à la prise, six silhouettes reconnaissables et transitions sans
reset de pose. Ne pas faire tourner une posture figée comme un mannequin.
Les surfaces des articulations et des vêtements suivent leurs vrais os ; les
visages et cheveux restent ceux des modèles 3D jouables. Vérifier les gros plans
et surtout des vidéos continues, pas seulement les chiffres d'un test.
L'ouverture doit freiner naturellement, sans accélération brutale pour forcer
un tour supplémentaire. Les éléments de support qui cachent le personnage
peuvent s'effacer en rendu, sans déplacer la physique ou la barre de réception.

Un seul jeu propose MARINA **0→10** (10 traversées), AIRSHOW **12→26** (14)
et REGATTA **28→46** (18), trois variantes chacun sur un rail de 48 barres.
Les écarts grandissent progressivement de +20 à +30 % ; la longueur cumulée
du rail est de 235,303 unités contre 188,081 auparavant (+25,1 %).
La pleine charge prend **0,28 s** ; la jauge, le mouvement préparatoire et
l'impulsion doivent partager cette durée. Un maintien prolongé ne doit pas
retarder artificiellement le départ.

Finir assure une étoile. Les annexes sont : MARINA 2 styles + 2 anneaux ;
AIRSHOW 3 styles + 2 vols réellement reçus avec au moins 2 styles chacun ;
REGATTA 4 styles + 3 anneaux. Les objectifs restent trois lignes, sans nouveaux
modes ni panneaux permanents. Les figures et objets restent
provisoires en vol ; seule une réception réelle les valide. La diversité et les
enchaînements ont une valeur, répéter mécaniquement la même figure est moins
rentable. NEXT et REPLAY sont immédiats, sans saisie de nom obligatoire.
Conserver les anciens records à part ; le nouveau progrès utilise
`ts3d_show_progress_v2` et `ts3d_show_daily_v2` par date/spectacle/variante.
Ne jamais réécrire les anciennes clés v1 ou `ts3d_daily`. Lire le progrès v1
sanitisé en archive « Previous shows » sous Scores, avec les anciennes longueurs
6/8/10 ; ses médailles ne valident pas les nouveaux parcours. Une chute offre RETRY rapide, avec un premier secours
gratuit par partie puis un coût en vies. La scène eau/nage/requin reste visible
si le joueur la regarde. Retry garde le parcours exact de la partie.

La sensation d'envol repose sur la charge visible, l'allongement réel du vol,
la caméra continue, le rythme sonore et l'impact. La caméra doit donner de la
présence au corps et montrer le receveur avant la prise ; pas de rotation de
caméra avec la vrille. Respecter reduced motion et la coupure du son. Les sons
CC0 locaux et leur provenance sont documentés dans `docs/AUDIO-ASSETS.md`.

Les anneaux sont facultatifs et exigent le passage réel du corps. Le singe
agit par contact avant une impulsion plus haute. Les prises mobiles, anneaux et
objectifs doivent être réellement faisables avec les deux personnages. Tester
par les vraies commandes, y compris maintien, répétition, pause, ratés choisis,
OPEN précoce/tardif, score provisoire perdu et Retry. Revoir des séquences du
moteur et les silhouettes ; des métriques vertes ne prouvent pas le plaisir.

Les personnages doivent ressembler à des acrobates adultes contemporains,
sans cape de super-héros ni jupe conique. Les vrais modèles jouables, avec
textures de peau et coiffures détaillées, servent aussi à la sélection.
Une revue de gros plans, de silhouettes entières et de séquences sur téléphone
est obligatoire : des métriques vertes ne prouvent ni beauté ni plaisir.
Conserver l'identité à deux lignes, les polices locales et très peu de texte.

Le saut suit un centre de masse physique explicite. Barre et corps forment une
suspension couplée. L'aide au départ est une impulsion bornée, avec sa réaction
sur la barre, pas une attraction vers le receveur. L'envol reste balistique et
la prise change les vitesses sans repositionner le COM. Mesurer les deux vraies
paumes avant admission. Les figures commandent une manœuvre angulaire
assistée et continue ; documenter cette aide de jeu sans la présenter comme une
conservation parfaite du moment angulaire. Aucun salto imposé au vol normal.
La portée doit rester respectée pendant tout l'attachement, y compris un cycle
après une figure. Une prise juste au premier contact ne valide pas la suspension ;
ne pas remplacer la contrainte par un gainage visuel qui expire après un délai.
La barre est orientée sur Z, perpendiculaire au déplacement X ; le personnage
regarde dans le sens du vol. Les mains restent contraintes à la vraie barre
pendant la prise, même lorsque le bassin et les coudes absorbent l’impact.

Les têtes, cheveux et vêtements utilisent des données CC0 documentées dans
`docs/HUMAN-ASSETS.md`, `docs/HUMAN-WARDROBE.md` et leurs manifestes de sources.
Conserver les URL épinglées, les empreintes et les licences. Les modèles sont
des assets MakeHuman adaptés ; ne pas les présenter comme des scans humains.
Les dix textures doivent être prêtes avant les portraits : six tête/cheveux,
quatre vêtements réellement attachés au même rig. Le thorax, les cols,
les manches et les cheveux doivent rester raccordés dans les mouvements,
y compris bras levés, carpé et vrille.

La côte emploie neuf cartes PBR, un HDR local et des modules de façade CC0
avec textures dérivées de photographies. Les provenances sont livrées sous
`game3d/public/textures/coast/provenance.json` et
`game3d/public/models/coastal-facade/provenance.json`. La référence visuelle
oriente le travail ; ne pas déclarer un niveau AAA ou GTA VI atteint.
Les copies P1/P2 rejetées pour déformations ou visage masqué ne sont pas une
validation de la copie suivante. La revue doit vérifier le bind des vêtements,
leurs poids positifs normalisés, l'intérieur des cols et la natte visible.
Tous les assets doivent être locaux, chargés avant les captures et précachés
pour les installations hors connexion.
L'envergure doit rester proche de la hauteur debout (actuellement 1,031) ; les
anciens bras de 0,54 + 0,54 produisaient un rapport de 1,269. Les segments
actuels sont 0,43 + 0,38. Recalibrer portée et inertie sur le rig mesuré après
toute modification morphologique, puis vérifier les prises et le parcours réel.
La caméra doit rendre l’action lisible et rester continue à la réception.
Les mouvements du lagon, des oiseaux, des piétons et des véhicules sont réels.
Les preuves comprennent des séquences du moteur, pas seulement des poses ou
des tests numériques. Les captures à temps de simulation fixe ne sont pas
une mesure des performances d’un téléphone physique.

Conserver un seul jeu et l’interface minimale. Son aide, ses scores et les
réglages secondaires restent accessibles uniquement sur demande.

## Garde-fous

- Source du jeu : `game3d/src/` et `game3d/index.html`. Interface anglaise.
- Cadeau pour Marc & Claire : échec généreux, récupération après la scène d'eau, commandes lisibles.
- Boucle centrale : charger → lâcher → composer → ouvrir → rattraper. Une action principale et six figures.
- Cible mobile, avec un décor lisible, une caméra adaptée et peu de draw calls.
- Conserver `window.__game`, l’architecture modulaire et les sauvegardes `ts3d_*`.
- Les anciennes variantes restent récupérables dans Git ; elles ne sont plus
  publiées comme des jeux séparés.

## Build, validation et publication

À la reprise, vérifier l’état local et le HEAD distant. Préserver les edits
existants ; ne jamais réécrire l’historique pour simplifier une restauration.

```sh
npm ci --prefix game3d
npm ci --prefix tools
npm run verify:deploy
# Le test de rig Three.js se lance après installation de game3d.
```

Le build copie le jeu à la **racine de `_site/`**. Les anciennes routes sont des
redirections vers ce jeu unique. Les workers `2d/sw.js` et `3d/sw.js` sont des
passerelles de migration pour les installations existantes, pas d’autres jeux.
Le worker racine utilise le namespace `trapeze-stars-*` et respecte les caches
étrangers à ce projet.

Le workflow `.github/workflows/deploy-pages.yml` vérifie le jeu, le responsive,
les commandes, les migrations PWA et le bundle exact avant de publier Pages.
Avant toute preuve native, attendre les indicateurs réels `gameAssets`,
`coastalTextures`, `coastalLighting` et `coastalFacade` à `ready`, les dix textures de personnage,
les portraits et les polices. Une texture téléchargée mais absente du matériau
ne satisfait pas la provenance du portrait. Relever 404, erreurs GLSL et
requêtes externes ; vérifier rechargement hors ligne et mises à jour de cache.
Les captures sont à relire visuellement. Un test vert ne suffit pas à déclarer
un jeu agréable ; distinguer les critères mesurés et le jugement de qualité.

Après validation, commit et push sur `main` selon le périmètre autorisé. Attendre
la réussite du déploiement puis vérifier les octets sur
<https://wonderself.github.io/trapeze/> avant d’annoncer que c’est en ligne.
Le miroir Coolify nécessite sa propre preuve de déploiement. Ne jamais présenter
une copie locale ou un ancien miroir comme la release actuelle.
