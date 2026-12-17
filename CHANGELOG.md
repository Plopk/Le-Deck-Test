# Historique
Historique bêta 16–32 conservé intégralement dans DECK_REFERENCE.md et archives originales.
## 17 décembre 2026 — infrastructure QA initiale
Bêta 32 inchangée. Ajout des six références et d'un kit CI initial. Aucun numéro de bêta nouveau. Tests Node exécutés : règles et 127 matrices réussis. CI distante non exécutée.

## Audit QA complémentaire
Ajout de 48 assertions métier, ciblage explicite de la mission et scénario XP navigateur. Aucun changement de production. Nouveau scénario navigateur non exécuté.

## Bêta 33 — lot 1, candidat non validé
Révélation persistante jusqu'au toucher ou activation clavier ; ajustements de défilement, catégories sur une colonne, carte non comprimée et commandes espacées. Cache beta33 et suit0.svg ajouté. Tests Node réussis ; navigation Chromium locale bloquée par politique administrateur. CI à exécuter. Logo, thèmes, icône et collisions d'ornements non traités.


## Deck Test — update1
Update1 Test : cache versionné, installation atomique avec revalidation HTTP, activation différée jusqu’à fermeture des anciennes fenêtres, navigation depuis le cache cohérent. Aucun changement de données ou de graphismes.


## Deck Test — bêta 33 lot 2
Lot 2 Test : indicateur de version dans Réglages, thème général Balatro fixe (huit palettes conservées), commandes sur grille et défilement, fond CSS de secours permanent et gestion de perte WebGL, enseignes légèrement rentrées. Clé de données inchangée. Cache deck-test-beta33-lot2. Tests Node réussis (règles, 127 matrices, 48 assertions, simulation cache), syntaxe JS réussie. Navigation Chromium bloquée ERR_BLOCKED_BY_ADMINISTRATOR ; rendu, collisions et Safari à valider. Logo et icône reportés. Update1 : données conservées selon Guillaume, version effectivement chargée non confirmée.


## Deck Test — bêta 33 lot 3
Lot 2 : 12 contrôles iPhone validés, trois défauts de récompense ; XP et sons présents selon Guillaume, mixage faible. Lot 3 : effet indépendant de la combustion, masque 24×34, 164 particules dorées environ, durée 1500 ms, absorption en six paliers, notes ascendantes, duck() existant, moteur XP et clé inchangés. Musique à remplacer ultérieurement. Cache deck-test-beta33-lot3. npm test et syntaxe JS réussis ; Chromium localhost bloqué ERR_BLOCKED_BY_ADMINISTRATOR, test visuel CI et iPhone requis.

### Correctif QA lot 3
Assertion de version alignée sur lot 3. Rapport CI : échec de version Chromium et WebKit ; autres vérifications navigateur à confirmer après relance. npm test réussi localement. Aucun changement applicatif.


## Deck Test — bêta 34 (candidate)
Base : bêta 33 lot 3 + correctif QA. Retour iPhone : 6 OK, 3 défauts, 1 non testé. Clé deck-test-v2-beta16 conservée ; cache deck-test-beta34. Moteur XP inchangé. Dissolution : clone indépendant, clip-path de cellules pseudo-aléatoires, 1500 ms, six paliers et notes renforcées (gain .38 × volume), musique atténuée à 12 %. Combustion de suppression conservée. Retour bas, titre et dictée dans la zone basse, listes avec accents ivoire/or/polychrome, reflets polychromes CSS animés, scintillement doré ponctuel, contour urgent commun CSS. Logo issu du visuel sans coche retrouvé dans les ressources (détourage du fond sombre), icône pixel art originale provisoire. Musique Casino hypnotique originale synthétisée, boucle 16 mesures à 100 BPM, ancienne piste conservée. Transitions 180/250 ms. Fond caché beta23 désactivé et boucle WebGL suspendue en arrière-plan.
Contrôles : npm test réussi (règles, 127 matrices, 48 assertions, simulation cache), syntaxe JS, 102 ressources cache présentes. Chromium réel via set_content inline : navigation, création, clone et fermeture après récompense réussis, capture examinée ; navigation URL bloquée ERR_BLOCKED_BY_ADMINISTRATOR, donc assets externes, service worker réel, Safari et mixage auditif non validés. CI mise à jour et test navigation basse ajouté, non exécuté ici.
Restent à valider : rendu iPhone, logo/icône, musique et volume, polychrome, urgence, dissolution et clavier. Charte sonore complète, matérialisation de création retravaillée, intensité proportionnelle XP, dictée avec confirmation dédiée, optimisation batterie mesurée et célébration complète restent ouverts. Ne pas considérer la candidate comme stable.
