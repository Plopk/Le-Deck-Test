# Charte cumulative — complément à DECK_REFERENCE.md
Référence graphique : bêta 32, audit à effectuer. Préserver illustrations, matériaux, shaders, proportions et composition des grandes cartes ; seules corrections de chevauchement CB/ornements et espacement actions autorisées. Ornements haut droit et bas gauche, enseignes haut gauche et bas droit. Aucun hibou à l'accueil ni ailleurs dans l'interface. Refonte bannière reportée. Inspiration Balatro : boutons colorés en relief, panneaux contrastés, fond tourbillonnant GLSL, braises sur boutons de catégories urgentes et cartes urgentes. Conserver les huit palettes de boutons ; supprimer les thèmes complets d'interface. Création : cartes blanches, commandes tactiles accessibles, révélation maintenue jusqu'au toucher de la carte. Cibles tactiles principales ≥44 CSS px, aucun bouton jointif, aucun libellé tronqué, retour à la ligne permis. Icône iPhone : carte en flammes pixel art. Dissolution GLSL 1500 ms, combustion sur place pour suppression, particules vers XP pour accomplissement, bruitages synchronisés. Pas de retournement ni écran accompli intermédiaire. Transitions à affiner secondairement. Musique originale reportée. Paramètres historiques et configurations : conserver les originaux dans les archives, voir DECK_REFERENCE.md.

Logo statique provisoirement validé : lettres ivoire à extrusion rouge sombre, cinq cartes derrière, flammes à gauche, cible ivoire, roue acier damassé, briques irisées, dissolution dorée à droite. Sans hibou ni coche verte. Animation du logo abandonnée. Fichier définitif et transparence à confirmer avant intégration.

Lot 33 candidat : catégories de création en colonne, panneaux non comprimés, carte à dimensions intrinsèques, actions espacées de 12 CSS px. Choix de disposition provisoire à vérifier visuellement.


## Deck Test — update1
Update1 : aucun changement graphique.


## Deck Test — bêta 33 lot 2
Lot 2 Test : indicateur de version dans Réglages, thème général Balatro fixe (huit palettes conservées), commandes sur grille et défilement, fond CSS de secours permanent et gestion de perte WebGL, enseignes légèrement rentrées. Clé de données inchangée. Cache deck-test-beta33-lot2. Tests Node réussis (règles, 127 matrices, 48 assertions, simulation cache), syntaxe JS réussie. Navigation Chromium bloquée ERR_BLOCKED_BY_ADMINISTRATOR ; rendu, collisions et Safari à valider. Logo et icône reportés. Update1 : données conservées selon Guillaume, version effectivement chargée non confirmée.


## Deck Test — bêta 33 lot 3
Lot 2 : 12 contrôles iPhone validés, trois défauts de récompense ; XP et sons présents selon Guillaume, mixage faible. Lot 3 : effet indépendant de la combustion, masque 24×34, 164 particules dorées environ, durée 1500 ms, absorption en six paliers, notes ascendantes, duck() existant, moteur XP et clé inchangés. Musique à remplacer ultérieurement. Cache deck-test-beta33-lot3. npm test et syntaxe JS réussis ; Chromium localhost bloqué ERR_BLOCKED_BY_ADMINISTRATOR, test visuel CI et iPhone requis.


## Deck Test — bêta 34 (candidate)
Base : bêta 33 lot 3 + correctif QA. Retour iPhone : 6 OK, 3 défauts, 1 non testé. Clé deck-test-v2-beta16 conservée ; cache deck-test-beta34. Moteur XP inchangé. Dissolution : clone indépendant, clip-path de cellules pseudo-aléatoires, 1500 ms, six paliers et notes renforcées (gain .38 × volume), musique atténuée à 12 %. Combustion de suppression conservée. Retour bas, titre et dictée dans la zone basse, listes avec accents ivoire/or/polychrome, reflets polychromes CSS animés, scintillement doré ponctuel, contour urgent commun CSS. Logo issu du visuel sans coche retrouvé dans les ressources (détourage du fond sombre), icône pixel art originale provisoire. Musique Casino hypnotique originale synthétisée, boucle 16 mesures à 100 BPM, ancienne piste conservée. Transitions 180/250 ms. Fond caché beta23 désactivé et boucle WebGL suspendue en arrière-plan.
Contrôles : npm test réussi (règles, 127 matrices, 48 assertions, simulation cache), syntaxe JS, 102 ressources cache présentes. Chromium réel via set_content inline : navigation, création, clone et fermeture après récompense réussis, capture examinée ; navigation URL bloquée ERR_BLOCKED_BY_ADMINISTRATOR, donc assets externes, service worker réel, Safari et mixage auditif non validés. CI mise à jour et test navigation basse ajouté, non exécuté ici.
Restent à valider : rendu iPhone, logo/icône, musique et volume, polychrome, urgence, dissolution et clavier. Charte sonore complète, matérialisation de création retravaillée, intensité proportionnelle XP, dictée avec confirmation dédiée, optimisation batterie mesurée et célébration complète restent ouverts. Ne pas considérer la candidate comme stable.
