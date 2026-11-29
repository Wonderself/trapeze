# Accueil léger et corps plus naturels — 29 novembre 2026

Un seul jeu conserve ses spectacles de 20/28/36 traversées. L'implémentation est
gelée ; les validations locales P2 sont décrites ci-dessous. La publication
canonique exige trois jobs QA, le déploiement et les empreintes publiques
identiques. Son état est dans le [workflow de livraison](https://github.com/Wonderself/trapeze/actions/workflows/deploy-pages.yml)
et le badge du README. La livraison précédente `7accb4c` ne prouve pas ces changements.

## Accueil et démarrage

L'accueil fixe montre la côte et les deux photos des modèles jouables ; seuls
des oiseaux légers bougent. Les fonds WebP portrait/paysage pèsent ensemble
101 570 octets, avec provenance/SHA sous `game3d/public/assets/welcome/`.
Le shell garde choix, réglages et records sans moteur ni WebGL. PLAY ou Daily
importe le jeu ; HOME arrête sa boucle et coupe son audio explicitement.

La recette P1 vérifie zéro tentative WebGL et zéro requête 3D avant PLAY,
46 889 octets de JavaScript (18 224 gzip local), les intentions concurrentes,
un HTTP 503 réel puis RETRY et des frames/renders stables après HOME.
Le monde se construit par étapes coopératives. Le scénario retarde certaines
réponses volontairement : ses temps globaux ne mesurent pas une latence normale.

Le worker installe seulement 15 ressources d'accueil. Après une partie vraiment
démarrée et sa première peinture, le warmup complet attend un idle borné et ne
bloque pas le lancement. L'accueil installé fonctionne hors ligne ; le jeu exige
ce téléchargement volontaire terminé. La recette native P1 passe aussi les
atlas versionnés, premier Claire hors ligne, audio, scores, caches étrangers
et migrations 2D/3D. Elle ne certifie pas les corrections P2 suivantes.

## Corps et rendu

Bras V2, poignets et raccords des chemises sont repris sur le vrai rig. Deux os
de rendu répartissent le roulis des manches, avec calage dans les poses de vol.
L'écart moyen de la référence d'inertie sur les poses ordinaires échantillonnées
est d'environ 2–3 %, contre environ 9 % avant calibrage. Cette approximation de
jeu ne remplace ni le centre de masse ni les contacts réels des paumes.

Deux constructions Canvas de textures inutilisées sont retirées sans changer
la géométrie. Les profils de rendu sont explicites ; le profil mobile équilibré
borne résolution et bloom. Les visages et vêtements se jugent également sur
les séquences natives, pas seulement sur les tests numériques.

## Photos de réception

La politique garde première prise, une composition améliorée et finale : au plus
trois captures par partie ; 36 prises ordinaires en produisent deux dans le test.
HOME et un nouveau run annulent le travail en attente. WebGL2 utilise un Pixel
Pack Buffer, une fence interrogée par timers, puis lecture et encodage hors de
la frame de jeu ; un repli Canvas existe.

Le probe P2 produit un vrai PNG lisible et à l'endroit : 585 × 1266 pixels,
929 647 octets, sans erreur ni repli. Entrée `index-D9-CuiMK.js`, SHA-256
`6cd23d33c55b4554a40a9be87827aabf3b0fd747ec34901e9d1047336ec1a592`.
Dans Chromium/SwiftShader local, le coût immédiat passe de **1 089,7 ms** pour
`toBlob` P1 à **5,8 ms** d'enqueue PBO P2.

| Étape P2 observée | Durée |
| --- | ---: |
| Attente GPU, 55 polls/timers | 1 371,3 ms ; 0,5 ms CPU de polling cumulé |
| Lecture CPU différée | 37,6 ms |
| Retournement des lignes | 0,7 ms |
| Encodage, attente asynchrone incluse | 48 ms |
| Photo complète | 1 464,1 ms |

Le coût est déplacé, pas supprimé : la lecture CPU peut encore bloquer.
Un PBO de 2 962 440 octets est réutilisé, la fence libérée. L'annulation est
vérifiée par dix tests CPU, pas par ce probe natif. Cela ne prouve ni « zéro
stall » ni des FPS sur téléphone. `npm run test:render` est désormais obligatoire
en CI et vérifie le vrai renderer, le PNG et les métadonnées de capture.

## Recette avant publication

Le contrôle local de logique couvre 1 388 prises physiques ; 70 tests de
rig/rendu, 25 de chorégraphie, 13 d'événements et cinq de publication passent.
Ces preuves ne certifient ni une beauté GTA VI ni une fluidité d'appareil
physique. Une livraison exige la CI complète du build canonique puis la
comparaison de ses octets publics ; le workflow indique leur résultat courant.

## Inventaire hors ligne réellement servi

Le contrôle public de `1e6d18e` a révélé un fichier `.nojekyll` renvoyé en 404
par GitHub Pages : ce marqueur de déploiement bloquait la fin du précache.
Les fichiers cachés sont exclus de l'inventaire runtime. Le contrat public v3
conserve les 73 fichiers/64 assets et ajoute les empreintes des 69 URL hors ligne
exactes, dont les queries des atlas et les icônes. La publication vérifie cette
union complète ; un serveur local servant les métadonnées en HTTP 200 ne peut
plus masquer ce défaut.
