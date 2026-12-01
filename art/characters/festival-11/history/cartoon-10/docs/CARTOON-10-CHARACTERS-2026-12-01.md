# Cartoon10 — têtes originales et provenance

Les nouvelles têtes et coiffures actives sont des géométries originales éditables, et non les anciens deltas de sculpt MakeHuman. Les objets bright.cartoon-head et bright.cartoon-hair, leurs vrais indices, UV, groupes, normales et morphs sont exportés depuis les mêmes maîtres que le corps FULL. Le pack human-sculpt historique reste seulement une référence de raccord ; il n'est pas déclaré consommé comme visage ou cheveux actifs.

|Acteur|SHA maître courant|RGB8 octets|R8 retenu octets|
|---|---|---:|---:|
|marc|`644939452e133f476f10fdda6f762ad44e8c4a04f739932123af269c17a2b777`|14679|4893|
|claire|`1337b6d59717ba455bc27419178e0f86b02180ee7f77467a859b0e3dcc56630f`|14733|4911|

Une preuve indépendante exige deux nouvelles lectures Blender des maîtres sauvegardés, tous les attributs/morphs réels, le raccord cervical et les normales. La preuve FULL conserve corps, bind21, paumes/COM/inertie et24contours ; les changements artistiques de tête n'en sont pas déduits. Le reçu courant et le rapport actif sont archivés sans réécrire les preuves C09.

Les normales du nouveau visage sont les champs FLOAT_VECTOR éditables réellement sauvegardés dans Blender, pour Basis et chaque morph. Le rapport précise leur domaine et la différence mesurée avec l'encodage d'affichage des normales custom de Blender ; ces deux représentations ne sont pas déclarées identiques. Le factory consomme exactement les champs exportés et leurs empreintes sont enregistrées.

Le profil technique `cartoon-09-soft-lit-toon-01` est volontairement inchangé : peau/vêtements/cheveux MeshToonMaterial, sclère/iris Standard, pupille Basic et cornée Phong. Une seule DataTexture256×1RGBA8 linéaire est partagée :1024octets nominaux, pas d'IBL sur les surfaces Toon. RGB8 est actif sur le visage original, R8 reste une donnée source inactive ; aucun hook roughness Standard n'est revendiqué.

Les quatre nouvelles cartes512 totalisent **5942octets**. Les cheveux ont un pigment original et un alpha255 entièrement opaque : aucune couverture alpha native ni ancien UV de cartes ne leur sont attribués. Les faces conservent exactement les teintes pêche originales Paint01. Les sources et scripts Paint02, leurs SHA et les pixels décodés sont enregistrés.

Statut natif : **CURRENT_NATIVE_TOON_GRADIENT_AND_BUFFERS_OBSERVED**. Both real current original-head actors expose the exact source-bound RGB8 and retained R8 buffers, genuine compiled Toon lighting, one shared actual256gradient and inactive R8 shader attribute(-1). Optical surfaces retain their declared Standard/Basic/Phong classes. No Standard roughness hook is claimed or reused. This is not GPU byte readback, artistic approval, hardware FPS or full-route acceptance.

Portraits : **CURRENT_NATIVE_MODEL_AND_PIXELS_VERIFIED**. Native game model stills and their exact v3 capture/render/model identities are recorded separately; former OpenAI-generated illustrations remain separate original art, never CC0 relabelled. Une ancienne image ne reçoit jamais un nouveau modèleID. Le build de capture peut différer du build intégrant l'image ; les identités et pixels du vrai modèle courant doivent correspondre.

Les métadonnées, ledger, documents et recorder publiés C09 `a8612c8e956c6f407c01a753491ddf22ad15a230` sont conservés octet pour octet dans `art/characters/cartoon-10/history/cartoon-09/`. Le catalogue lie les anciennes sources et cartes aux objets Git exacts, sans dupliquer les maîtres. Ses témoins natifs, anciennes sources/alpha et portraits ne valident pas Cartoon10. Les sources originales tête/cheveux/peinture et le corps MakeHuman sont CC0-1.0 ; le code Three reste MIT ; les anciens dessins OpenAI gardent leur attribution propre sans réétiquetage CC0.

Le recorder `tools/record_cartoon10_character_provenance.py` stage par défaut hors du dépôt, impose des maîtres explicites, un reçu final, un rapport original indépendant et le vrai proof Paint02. Sans --native-report le statut reste PENDING ; --allow-pending-portraits ne change aucun garde public. Aucune beauté, plaisir, route complète, FPS/VRAM de téléphone ou publication n'est inférée du ledger CPU.
