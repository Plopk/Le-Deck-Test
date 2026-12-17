# Le Deck — Point de reprise
Date : 17 décembre 2026

## Base de travail
- Dépôt : https://github.com/Plopk/Le-deck-31 ; dev pour développement, main stable.
- Base : bêta 32, archive utilisateur `Le deck beta 32 et QA.rar`, complétée par `Le_Deck_QA_Audit32.zip` (9 fichiers).
- Dernier commit : « QA - Audit beta 32 et tests renforcés » ; SHA non confirmé. CI verte signalée par Guillaume, rapport détaillé de cette exécution non vérifié.
- Aucune bêta 33 livrée. Ne pas fusionner dev dans main sans validation.

## Reprendre dans une nouvelle conversation
Fournir la dernière archive autonome du code et les sept références : AGENTS.md, DECK_REFERENCE.md, DESIGN_SYSTEM.md, BACKLOG.md, CHANGELOG.md, TESTS.md, HANDOVER.md. Consulter ces fichiers avant de coder. Vérifier la concordance avec dev. Ne pas prendre les souvenirs de conversation pour une preuve de test ou de livraison. Actualiser ce point de reprise à chaque étape significative et l'inclure dans chaque sauvegarde.

## État des contrôles
- Kit audit : 48 assertions métier et 127 matrices de glyphes rapportées réussies localement ; ces matrices ne sont pas des scénarios métier.
- CI initiale : 6 tests rapportés réussis après remplacement de la simulation réseau par interruption du serveur. CI renforcée : verte selon Guillaume, détail à confirmer.
- Audit graphique partiel sur accueil, création et grande carte : fond noir WebKit (cause inconnue), textes tronqués, espacement et chevauchements à corriger. Autres écrans non audités exhaustivement.
- Safari iPhone physique, shaders GPU, audio, migration réelle et régressions graphiques complètes restent à valider. Verrouillage npm à produire.

## Décisions à préserver
- Grandes cartes : conserver graphismes, matériaux, illustrations et ornements sauf corrections explicitement demandées. Huit palettes de boutons conservées ; supprimer les thèmes d'interface complets.
- Retirer le hibou. Révélation de création jusqu'au toucher. Accomplissement : dissolution immédiate en particules vers XP, sans écran intermédiaire. Préserver sons et règles XP existants.
- Logo statique provisoirement validé : lettres crème extrusion rouge sombre, cinq cartes derrière, flammes à gauche, dissolution dorée à droite ; cible ivoire, roue acier damassé, briques irisées. Animation du logo abandonnée. Identifier et conserver le PNG exact avant intégration ; ne pas substituer une nouvelle image.
- Icône iPhone : carte en flammes pixel art. Musique originale reportée.

## Prochaine action
Développer les corrections bêta 33 par lots indépendants : révélation persistante, libellés complets, espacement et zones tactiles, collisions CB/ornements ; puis autres corrections du BACKLOG. Définir les assertions avant modification, comparer captures à viewport et données identiques, exécuter tests réels et documenter les limites. Aucun changement de production effectué dans cette livraison documentaire.

## Mise à jour lot 33
Candidat local lot 1 : app.js, beta27.css, sw.js, qa.spec.cjs modifiés. npm test et syntaxe réussis ; navigation locale bloquée par politique administrateur. CI et captures comparatives à obtenir. Ne pas fusionner main. Voir BACKLOG.md pour travaux restants.


### Déploiement test séparé
Copie réservée au dépôt Le-Deck-Test. Clés localStorage deck-test-* et cache deck-test-beta33 ; ne jamais fusionner cette copie dans main. Même origine GitHub Pages : séparation logique, non frontière de sécurité. Tests navigateur et coexistence iPhone à vérifier.


## Deck Test — update1
Base exacte : Le-Deck-Test.rar, 131 CRC identiques au ZIP Test. Guillaume a importé sa sauvegarde et confirmé la persistance après relance. Candidat update1 : cache uniquement ; déployer sur Le-Deck-Test/main, vérifier données et réouverture. Lot graphique 2 en attente.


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
