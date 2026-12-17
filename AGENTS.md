# Instructions impératives
Lire les sept références et la dernière version fonctionnelle avant toute modification. Décomposer les demandes, définir les critères avant de coder, préserver les décisions validées. Tester dans de vrais navigateurs, comparer les captures avant/après, vérifier les régressions, corriger et relancer. Actualiser les sept références et archiver une sauvegarde autonome avec code, ressources, configurations et historique ; copie par mail pour chaque bêta si possible, signaler tout échec. Ne jamais déclarer un test non exécuté réussi. Aucun laboratoire dans l'application. Ressources et fichiers techniques à la racine, exception .github/workflows/. Lots plats de moins de 100 fichiers pour iPhone, sans collisions. Cycle : directives → spécifications → développement → dev → tests → corrections → validation artistique par Guillaume → main → archivage. Guillaume décide du fonctionnel et de l'art ; responsabilité technique et QA de l'assistant. Ne pas publier automatiquement sur main. Ne pas modifier les grandes cartes sauf corrections explicitement autorisées.

Les matrices de glyphes ne constituent pas des scénarios métier. Ne pas confondre CI WebKit Linux et validation Safari physique.


## Deck Test — update1
Pour Deck Test, conserver les clés deck-test-* et ne jamais fusionner cette copie dans le dépôt stable.


## Deck Test — bêta 33 lot 2
Lot 2 Test : indicateur de version dans Réglages, thème général Balatro fixe (huit palettes conservées), commandes sur grille et défilement, fond CSS de secours permanent et gestion de perte WebGL, enseignes légèrement rentrées. Clé de données inchangée. Cache deck-test-beta33-lot2. Tests Node réussis (règles, 127 matrices, 48 assertions, simulation cache), syntaxe JS réussie. Navigation Chromium bloquée ERR_BLOCKED_BY_ADMINISTRATOR ; rendu, collisions et Safari à valider. Logo et icône reportés. Update1 : données conservées selon Guillaume, version effectivement chargée non confirmée.


## Deck Test — bêta 33 lot 3
Lot 2 : 12 contrôles iPhone validés, trois défauts de récompense ; XP et sons présents selon Guillaume, mixage faible. Lot 3 : effet indépendant de la combustion, masque 24×34, 164 particules dorées environ, durée 1500 ms, absorption en six paliers, notes ascendantes, duck() existant, moteur XP et clé inchangés. Musique à remplacer ultérieurement. Cache deck-test-beta33-lot3. npm test et syntaxe JS réussis ; Chromium localhost bloqué ERR_BLOCKED_BY_ADMINISTRATOR, test visuel CI et iPhone requis.
