# Backlog
- P0 : installer GitHub Actions, Chromium/WebKit, dev/main, rapports et traces ; auditer bêta 32 sans modifier l'application.
- P1 : vérifier absence hibou ; supprimer thèmes complets sans supprimer palettes ; icône iPhone carte en flammes ; collision CB/ornements ; espacement carte/actions et boutons ; libellés complets ; révélation persistante jusqu'au toucher.
- P2 : transitions des animations.
- Reporté : musique originale, bannière.
- Tests à compléter : création/validation/suppression, toutes catégories et critères, XP et seuil, migration réelle depuis anciennes versions, import/export, audio audible et shaders GPU, hors ligne, captures comparatives, mobile Safari physique. Aucun élément de cette liste n'est déclaré corrigé par ce kit.

## Constats audit
- Création : fermeture automatique confirmée dans app.js après appearance20 ; corriger en bêta 33.
- Cache : 111 entrées dont 97 uniques ; dédoublonnage actif.
- Verrouillage npm à produire ; ne pas déclarer reproductibilité acquise.

Lot 33 candidat : révélation et espacements modifiés, validation en attente. Logo, thèmes complets, icône iPhone, collisions CB/ornements, fond WebKit et verrouillage npm restent ouverts.


## Deck Test — update1
Update1 : vérifier première mise à jour iPhone et CI ; lot graphique 2 non commencé.
