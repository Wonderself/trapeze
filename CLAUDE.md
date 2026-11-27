# Trapeze Stars — consignes du dépôt

## Direction actuelle

La dernière demande du **27 novembre 2026** exige beaucoup plus de précision
sur le gameplay, la morphologie, les mouvements et le graphisme. La sélection
doit montrer les vrais visages du modèle 3D. Une revue de gros plans et de
séquences réelles est obligatoire : des métriques vertes ne suffisent pas à
qualifier une tête ou un mouvement de réaliste. Conserver l'identité massive
à deux lignes, les polices locales et très peu de texte.

Le saut suit un centre de masse physique explicite. Barre et corps forment une
suspension couplée ; le pompage apporte un couple musculaire, pas une servo
d'amplitude. L'envol est balistique et la prise change les vitesses sans
repositionner le COM. Mesurer les deux vraies paumes avant admission. Les figures
se préparent avant le lâcher (F/glissement vers le haut) : le groupé modifie
l'inertie en conservant le moment angulaire, sans rotation gratuite en l'air.
La portée doit rester respectée pendant tout l'attachement, y compris un cycle
après une figure. Une prise juste au premier contact ne valide pas la suspension ;
ne pas remplacer la contrainte par un gainage visuel qui expire après un délai.
La barre est orientée sur Z, perpendiculaire au déplacement X ; le personnage
regarde dans le sens du vol. Les mains restent contraintes à la vraie barre
pendant la prise, même lorsque le bassin et les coudes absorbent l’impact.

Les têtes utilisent les données anatomiques CC0 documentées dans
`docs/HUMAN-ASSETS.md` ; garder la provenance et la licence avec les assets.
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
- Cadeau pour Marc & Claire : échec généreux, filet, commandes lisibles.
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
