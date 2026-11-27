# Trapeze Stars — consignes du dépôt

## Direction actuelle

La dernière demande du **27 novembre 2026** remplace la restauration Showtime :
un seul jeu, une refonte visuelle ambitieuse inspirée d’une côte tropicale au
crépuscule, avec une scène riche, de la profondeur, une eau animée, une ville et
des palmiers. Le niveau GTA VI demandé est une direction artistique ; ne pas
prétendre atteindre la fidélité d’une production AAA dans ce projet navigateur.

L’utilisateur a explicitement rejeté les deux apparences précédentes. Ne pas
réintroduire le chapiteau, les enseignes de théâtre, le public en sphères ni les
panneaux explicatifs. À l’ouverture : titre, choix du personnage, PLAY et icône
de réglages seulement. Pendant le jeu : score, vies, pause et action tactile
sans texte. Les détails secondaires sont accessibles sur demande dans les réglages.

Conserver les correctifs de jouabilité, les sauvegardes et la publication unique.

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
