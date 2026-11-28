# Trapeze Stars — consignes du dépôt

## Direction actuelle

La dernière demande du **28 novembre 2026** trouve le jeu trop automatique :
il faut davantage d'interactions et une vraie possibilité de tomber, modérée
et contrôlée par le joueur. Le primaire devient **JUMP → WAIT → GRAB → READY**.
Le départ reste assisté ; toute réception exige une nouvelle pression GRAB dans
une fenêtre généreuse. Les trois premières prises ont une fenêtre plus large,
sans réception automatique cachée. Maintenir JUMP, répéter une touche ou un
click synthétique après pointerdown ne doit pas armer la prise. Un GRAB validé
ne programme jamais le saut suivant. Un oubli ou un appui nettement mal placé
peut entraîner la vraie chute, l'eau et les requins ; le premier secours par
monde reste gratuit. Les bons timings annoncés doivent prendre des deux tailles.
Tester séparément réussite volontaire, vrais ratés, correction d'un appui précoce,
maintien, pause et bords de fenêtre ; rapporter honnêtement les taux des grilles
d'appuis, sans exiger que tout appui aléatoire réussisse.

La demande précédente du même jour veut un jeu moins plat : rencontres
variées, singe qui aide réellement à lancer plus haut, mouvements plus naturels,
oiseaux et détails amusants. Une chute doit aller jusqu'à l'eau, puis montrer
le personnage en surface et un requin qui le mange, sans sang. Garder un échec
généreux : la première récupération reste gratuite, les suivantes coûtent une vie.
L'option secondaire DIVE en pause permet de voir cette scène sans rendre les
sauts ordinaires plus difficiles. Le contact du singe doit précéder son impulsion ;
les anneaux sont des bonus facultatifs fondés sur le passage réel du corps.
Les prises élevées et mobiles doivent être réellement atteignables des deux tailles.
Les animaux et effets utilisent des pools bornés, avec une revue native sur téléphone.

La demande précédente du même jour refuse encore les personnages
« gadget » et un saut trop difficile. La priorité est un appui JUMP intuitif,
un balancement plus vif et une option SALTO réellement accessible en vol.
Le jeu entretient l'élan et tamponne la demande jusqu'à un départ atteignable ;
le joueur n'a plus à relâcher dans une fenêtre de 233 ms. Tester des appuis
naïfs à des instants variés, sans attendre le signal interne du planner.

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
paumes avant admission. Le bouton SALTO en vol commande une manœuvre angulaire
assistée et continue, avec groupé puis extension ; documenter cette aide de jeu
sans la présenter comme une conservation parfaite du moment angulaire.
Un appui SALTO trop tardif reste ignoré. Une prise GRAB manquée peut faire tomber.
Aucun salto imposé au vol normal.
La portée doit rester respectée pendant tout l'attachement, y compris un cycle
après une figure. Une prise juste au premier contact ne valide pas la suspension ;
ne pas remplacer la contrainte par un gainage visuel qui expire après un délai.
La barre est orientée sur Z, perpendiculaire au déplacement X ; le personnage
regarde dans le sens du vol. Les mains restent contraintes à la vraie barre
pendant la prise, même lorsque le bassin et les coudes absorbent l’impact.

Les têtes utilisent les données anatomiques CC0 documentées dans
`docs/HUMAN-ASSETS.md` ; garder la provenance et la licence avec les assets.
Les cartes de visage et de cheveux doivent être prêtes avant les portraits,
chargées localement et précachées pour les installations hors connexion.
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
- Boucle centrale : balancer → lâcher → voler → rattraper. Une action principale.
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
Les captures sont à relire visuellement. Un test vert ne suffit pas à déclarer
un jeu agréable ; distinguer les critères mesurés et le jugement de qualité.

Après validation, commit et push sur `main` selon le périmètre autorisé. Attendre
la réussite du déploiement puis vérifier les octets sur
<https://wonderself.github.io/trapeze/> avant d’annoncer que c’est en ligne.
Le miroir Coolify nécessite sa propre preuve de déploiement. Ne jamais présenter
une copie locale ou un ancien miroir comme la release actuelle.
