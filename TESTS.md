# Contrôle qualité
Statuts : réussi uniquement si exécuté ; échec si assertion échoue ; non exécuté sinon. Un test injectant HTML ne valide ni navigation réelle, ni cache, ni persistance.
## Exécution locale 17 décembre 2026
- Bêta 32 : node test-rules.cjs réussi ; node test.mjs réussi (127 matrices).
- Nouveau workflow et tests HTTP Chromium/WebKit : non exécutés dans GitHub Actions.
## Critères permanents
Navigation réelle HTTP, ressources sans 404, aucune exception JS, trois catégories, huit palettes, création et consultation, XP et suppression, rechargement et migration sans perte, cache service worker et hors ligne, cibles tactiles, boutons séparés et texte non tronqué, carte sans collision CB/ornements, révélation jusqu'au toucher, animations et audio déclenchés, shaders réellement compilés. Captures avant/après sur mêmes données et viewport, traces en cas d'échec. Les tests initiaux ne couvrent qu'une partie de ces critères ; compléter avant validation stable. WebKit Linux ne remplace pas Safari iPhone réel ; qualité sonore et artistique nécessitent validation humaine. Ne pas transformer les anomalies de bêta 32 en attentes validées.

## Audit complémentaire
48 assertions Node supplémentaires exécutées avec succès (test-audit.cjs). 127 matrices de glyphes, non 127 scénarios métier. 97 ressources uniques du cache présentes. Nouveau test navigateur accomplissement/XP et ciblage de mission : non exécutés. CI précédente verte signalée par Guillaume ; Safari physique non testé.

## Bêta 33 lot 1
npm test réussi (règles, 127 matrices, 48 assertions), syntaxe app.js, sw.js et qa.spec.cjs réussie. Chromium lancé mais navigation HTTP bloquée ERR_BLOCKED_BY_ADMINISTRATOR. Pas de capture après modification ni validation visuelle. Tests CI adaptés à la révélation persistante, non exécutés ici.


### Déploiement test séparé
Copie réservée au dépôt Le-Deck-Test. Clés localStorage deck-test-* et cache deck-test-beta33 ; ne jamais fusionner cette copie dans main. Même origine GitHub Pages : séparation logique, non frontière de sécurité. Tests navigateur et coexistence iPhone à vérifier.


## Deck Test — update1
Update1 : npm test réussi (règles, 127 matrices, 48 assertions et simulation cache Node). Test navigateur de migration et Safari physique non exécutés.


## Deck Test — bêta 33 lot 2
Lot 2 Test : indicateur de version dans Réglages, thème général Balatro fixe (huit palettes conservées), commandes sur grille et défilement, fond CSS de secours permanent et gestion de perte WebGL, enseignes légèrement rentrées. Clé de données inchangée. Cache deck-test-beta33-lot2. Tests Node réussis (règles, 127 matrices, 48 assertions, simulation cache), syntaxe JS réussie. Navigation Chromium bloquée ERR_BLOCKED_BY_ADMINISTRATOR ; rendu, collisions et Safari à valider. Logo et icône reportés. Update1 : données conservées selon Guillaume, version effectivement chargée non confirmée.


## Deck Test — bêta 33 lot 3
Lot 2 : 12 contrôles iPhone validés, trois défauts de récompense ; XP et sons présents selon Guillaume, mixage faible. Lot 3 : effet indépendant de la combustion, masque 24×34, 164 particules dorées environ, durée 1500 ms, absorption en six paliers, notes ascendantes, duck() existant, moteur XP et clé inchangés. Musique à remplacer ultérieurement. Cache deck-test-beta33-lot3. npm test et syntaxe JS réussis ; Chromium localhost bloqué ERR_BLOCKED_BY_ADMINISTRATOR, test visuel CI et iPhone requis.

### Correctif QA lot 3
Assertion de version alignée sur lot 3. Rapport CI : échec de version Chromium et WebKit ; autres vérifications navigateur à confirmer après relance. npm test réussi localement. Aucun changement applicatif.
