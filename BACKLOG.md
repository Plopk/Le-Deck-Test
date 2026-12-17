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


## Deck Test — bêta 33 lot 2
Lot 2 Test : indicateur de version dans Réglages, thème général Balatro fixe (huit palettes conservées), commandes sur grille et défilement, fond CSS de secours permanent et gestion de perte WebGL, enseignes légèrement rentrées. Clé de données inchangée. Cache deck-test-beta33-lot2. Tests Node réussis (règles, 127 matrices, 48 assertions, simulation cache), syntaxe JS réussie. Navigation Chromium bloquée ERR_BLOCKED_BY_ADMINISTRATOR ; rendu, collisions et Safari à valider. Logo et icône reportés. Update1 : données conservées selon Guillaume, version effectivement chargée non confirmée.


## Deck Test — bêta 33 lot 3
Lot 2 : 12 contrôles iPhone validés, trois défauts de récompense ; XP et sons présents selon Guillaume, mixage faible. Lot 3 : effet indépendant de la combustion, masque 24×34, 164 particules dorées environ, durée 1500 ms, absorption en six paliers, notes ascendantes, duck() existant, moteur XP et clé inchangés. Musique à remplacer ultérieurement. Cache deck-test-beta33-lot3. npm test et syntaxe JS réussis ; Chromium localhost bloqué ERR_BLOCKED_BY_ADMINISTRATOR, test visuel CI et iPhone requis.
