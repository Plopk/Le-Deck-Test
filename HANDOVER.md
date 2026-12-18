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

## Deck Test — bêta 35 (candidate, 17 décembre 2026)
Base : archive bêta 34 testée sur iPhone. Les retours et la liste finale ont été approuvés par Guillaume. Polychrome B et scintillement D validés ; titre et jauge provisoires à valider sur iPhone. Aucun petit format de carte, aucune pile graphique, aucun hibou. Ne pas réintroduire de choix de thème général. Rétablir et préserver les ressources validées. 
- Identité : titre textuel épais ivoire « LE DECK » et score compact (XP quotidien / objectif, barre continue dorée, reste, nombre de missions). Ancien logo34.png et icônes conservés dans l’archive ; ancien logo non affiché.
- Navigation : bas, Retour #46565e, positif #23845e, Modifier/Stats #275d9c, Supprimer #b63e39, Options/Réglages #956a22. Bouton maison retiré après l’initialisation, retour vers l’accueil. Les huit palettes des catégories restent disponibles ; les rôles fonctionnels utilisent les couleurs fixes. Liste : Consulter retiré ; ligne cliquable, sélection par « Finir une tâche ». Libellés spécifiques étapes/avancées conservés pour ne pas modifier leur sens.
- Matières : le fragment GLSL bêta 21 est identique (mode 3, a=.29, b=.70, c=.70, d=.72, e=.46, rose #d6a5a9, texture 65×88 bruit historique, filtrage voisin le plus proche). Un contexte WebGL partagé produit une texture appliquée sur le fond des grandes cartes Chantiers, les lignes de liste et le texte de l’en-tête. Cadence max 20 Hz ; repli raster basé sur les mêmes équations ; mise à jour suspendue hors vues concernées/en arrière-plan/animations désactivées. Rendu exact sur GPU et perception iPhone à vérifier.
- Or : scintillement approuvé, croix pixel 15 px, fréquence 4,8 s, deuxième éclat décalé de 2,4 s, à des emplacements libres. Ivoire sans animation de matière. Urgence : halo orange et 8 à 18 braises pixel réparties aux bords, selon le nombre de missions urgentes disponibles à l’accueil ; une ligne et grande carte urgentes reçoivent chacune 8 braises. Pas de flammes devant les libellés. Fond animé antérieur conservé. Création : panneaux sombres harmonisés, titre/dictée en bas, révélation au toucher, champs et règles conservés.
- Effets : copie DOM fixe de la grande carte visible, matériau gelé, original masqué seulement après insertion de la copie ; 1500 ms, dissolution progressive alpha 2,5 CSS px par cellule, champ de bruit multiscalaire, 228 fragments lumineux et front d’érosion. Absorption en six paliers XP affichés, notes ascendantes, gain .38×volume, duck à 12 %, crédits réels déjà persistés par moteur antérieur. Combustion indépendante : même copie, masque GLSL de bêta 26 ou repli raster, bord incandescent, 91 particules ; disparition à la fin, sans ajout XP. Timeout de nettoyage 2200 ms. Effets désactivables. Limites : rendu et performances réels non vérifiés.
- Code : beta35.css, materials35.js, beta35.js, effects35.js. app.js, pixel-engine.js, art.js, illustrations, icônes, tous les WAV (Casino hypnotique compris) identiques bit à bit à bêta 34. Clé deck-test-v2-beta16 et schéma de données conservés. Cache deck-test-beta35, installation atomique et activation après fermeture des fenêtres anciennes. Aucun changement de dépôt stable ni de données personnelles.

## Reprise bêta 36
Archive autonome Le_Deck_Test_beta36.zip, base 35 intacte. Voir PLAN_BETA36.md, RETOURS_IPHONE_BETA35.md, TESTS.md et VALIDATION_IPHONE_BETA36.txt. Tester sur le dépôt Le-Deck-Test sans changer l'origine ni la clé deck-test-v2-beta16 ; cache deck-test-beta36. Pas de fusion vers dépôt stable avant décision utilisateur. Les corrections de la 36 sont décrites dans CHANGELOG et DECK_REFERENCE. La carte de test ne doit jamais avoir d'effet dans les données réelles. Toute évolution des shaders doit garder la grande carte de production. Les retours physiques iPhone restent à recueillir avant validation ; poursuivre ensuite les chantiers différés du BACKLOG.


## Bêta 37 — reprise
Archive autonome issue de 36, déploiement Test seulement. Lire PLAN_BETA37.md, RETOURS_IPHONE_BETA36.md et VALIDATION_IPHONE_BETA37.txt. Modifications ciblées : beta27.js, beta37.js/css, effects35.js, beta34.js, beta20.js, index.html, beta36.js, sw.js; QA et docs. Clé de données inchangée. Ne pas considérer le défaut de flash résolu sur Safari réel tant que Guillaume ne l'a pas vérifié. Tourbillon 36 sélectionnable. Préserver les anciens ZIP.


## Bêta 38 — reprise
Base 37 intacte. Decisions utilisateur dans PLAN_BETA38.md. Code nouveau beta38.js/css, adaptation beta36.js pour test matière/urgence/version, effects35.js pour finesse et notes. Ne pas publier sur le dépôt stable. Voir VALIDATION_IPHONE_BETA38.txt. Garder les anciennes versions et données. Retour haptique reporté; iPhone réel indispensable pour validation perceptive.

## Bêta 39
Base 38 conservée. Lire PLAN_BETA39 et VALIDATION_IPHONE_BETA39.txt. Archiver version et rapport, installer dans dépôt Test seulement. Ne pas supprimer .git ni effacer données Safari. Clé deck-test-v2-beta16. Ne pas intégrer de nouveaux sprites avant approbation visuelle. Limites des tests détaillées dans TESTS.md.

## Bêta 40 — candidate du 18 décembre 2026
Voir PLAN_BETA40.md, PLAN_BETA40_DICTEE.md et BETA40_DECISIONS_ARTISTIQUES.md pour spécifications cumulatives. Nouvelle interface à trois identités indépendantes des palettes et du fond. Foyer V12, rituel déclenché volontairement après objectif, instantané des XP du jour exclusivement visuels et retour volontaire. Critères de création repliables, interprétation locale et maintien pour dicter, onze sprites sélectionnés. Cache deck-test-beta40, clé deck-test-v2-beta16 inchangée. app.js, pixel-engine.js, materials35.js, effects35.js et les illustrations antérieures identiques. Utiliser uniquement le dépôt Test. Node : tests historiques et cinq scénarios de dictée, vérifications ressources et syntaxe du rituel réussis. Tentative des deux tests navigateur dédiés sur Chromium et WebKit : binaires absents, 4 échecs au lancement (aucun parcours exécuté). CI et Safari physique à effectuer. Le contrôle visuel global, la cadence, l'audio, le micro, les costumes et le retour du lutin nécessitent validation ; pas de garantie d'absence de régression visuelle. Ne pas déclarer la candidate stable. Les ressources d'origine et prototypes restent archivés séparément dans les versions précédentes.

## Reprise bêta 41
Dernière candidate Test, consulter PLAN_BETA41.md, BETA41_ETUDES_ARTISTIQUES.md et les sept références. L'utilisateur garde le même lien Test et ses données (clé inchangée). Ne pas publier sur le dépôt stable sans validation. Déposer sur dev via GitHub Desktop, commit/push, vérifier Actions, puis iPhone. Les tests navigateur locaux ont échoué avant lancement faute de binaires ; aucun feu vert CI présumé. Le ZIP complet est autonome, lots iPhone contenus à fusionner à la racine (exception .github/workflows). Exporter les données avant toute mise à jour par précaution.

## Reprise après pause — bêta 42
Dernière candidate Test, base 41. Lire PLAN_BETA42.md. Bonus 20 %, ±5 points, historique intact ; objectif de 1000 recommandé (défaut neuf ; ancien personnalisé conservé). Accueil sans logo. Déposer sur dev/Test, même origine et clé de stockage, export de précaution, CI, iPhone, puis stable uniquement après validation. Aucun développement additionnel demandé pour le moment.
