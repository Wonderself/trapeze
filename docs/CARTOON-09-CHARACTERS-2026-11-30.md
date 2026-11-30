# Cartoon09 — personnages et provenance

Ce ledger relie les maîtres éditables réellement installés aux vrais packs FULL/HEAD, fitmaps, binding21, fixture24 et factories actuelles. Les candidats diagnostiques précédents ne sont pas désignés finaux par ce document. L'acceptation artistique et les parcours restent séparés.

|Acteur|SHA maître courant|RGB8 octets|R8 retenu octets|
|---|---|---:|---:|
|marc|`006ad207ef290305e75e8def76aab6f2b603512e5f588f365585f2a24f16e9ec`|13494|4498|
|claire|`8fb345249d0a8cc3e6f9d8aacc42ccf0ada01f869b4f96ff0f71d482a007020a`|13644|4548|

Profil `cartoon-09-soft-lit-toon-01` : peau, corps, vêtements et cheveux **MeshToonMaterial** réels ; sclère/iris Standard, pupille Basic, cornée Phong. Une seule vraie rampe DataTexture256×1RGBA8 est partagée, filtrée linéairement sans mipmaps :1024octets nominaux. Aucun IBL n'est consommé par les surfaces Toon ; les yeux Standard empruntent encore l'environnement existant. Aucun émissif caché, passe écran ou PMREM acteur n'est ajouté.

Les quatre cartes512 existantes restent exactement **135764 octets**, deux fichiers par acteur. RGB8 est actif sur le visage et neutre au raccord. R8 est encore généré une fois et lié au vrai sculpt, mais **inactif dans Toon** : aucun hook Standard de roughness ni BRDF PBR n'est revendiqué. Les programmes Toon observés doivent avoir skinRoughness à−1. Le test de hook avec ShaderLib enCPU est distinct de la compilation native.

## Portée native

Statut : **CURRENT_NATIVE_TOON_GRADIENT_AND_BUFFERS_OBSERVED**. Both real current actors expose the exact source-bound RGB8 and retained R8 buffers, genuine compiled Toon lighting, one shared actual256gradient and inactive R8 shader attribute(-1). Optical surfaces retain their declared Standard/Basic/Phong classes. No Standard roughness hook is claimed or reused. This is not GPU byte readback, artistic approval, hardware FPS or full-route acceptance.

## Portraits

Statut : **CURRENT_NATIVE_MODEL_AND_PIXELS_VERIFIED**. Native game model stills and their exact v3 capture/render/model identities are recorded separately; former OpenAI-generated illustrations remain separate original art, never CC0 relabelled. Les nouvelles cartes doivent montrer les mêmes modèles/renderer et garder leur pose d'auteur explicitement déclarée. Une ancienne carte native ne peut pas recevoir un nouveau modèleID sans nouvelle capture. Le build de capture diffère légitimement du build intégrant les images ; le modèleID doit correspondre.

## Histoire et reproduction

La release Sun07 `ac9b6a900c9fac8f45042aaa1c937c35f12c1c7c` et ses métadonnées Standard sont archivées octet pour octet sous `art/characters/cartoon-09/history/sun-07/`. Aucun ancien témoin Standard n'est transformé en preuve Toon. Les sources3D MakeHuman restent CC0 ; Three r160 reste MIT ; les anciens dessins OpenAI gardent leurs propres conditions et ne sont jamais réétiquetés CC0.

Le recorder `tools/record_cartoon09_character_provenance.py` lit des SHA de maîtres explicitement fournis et un vrai reçu de sources achevé. Sans --native-report il laisse le statut natif PENDING. --allow-pending-portraits décrit seulement un menu d'entrée obsolète à remplacer, et ne relâche aucun garde public. --diagnostic-current interdit toute promotion canonique. Aucune mesure de plaisir humain, téléphone physique, FPS ou VRAM n'est inférée.
