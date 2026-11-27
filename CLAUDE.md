# Trapeze Stars — consignes du dépôt

## Direction actuelle

La dernière demande du **27 novembre 2026** porte sur les codes graphiques et
surtout sur un vrai envol. La côte ne suffit pas : conserver une identité
massive à deux lignes, des polices réellement chargées localement et une
animation articulée lisible en jeu, sans surcharge de texte.

Le saut normal doit montrer charge → extension → montée → apex → bras qui
cherchent la barre → absorption. Aucun salto automatique ni rotation forcée
pour retrouver une pose à la réception. Les figures sont volontaires ; un
appui trop tardif replie le corps sans accélérer artificiellement un tour.
La barre est orientée sur Z, perpendiculaire au déplacement X ; le personnage
regarde dans le sens du vol. Les mains restent contraintes à la vraie barre
pendant la prise, même lorsque le bassin et les coudes absorbent l’impact.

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
