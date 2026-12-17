# LE DECK — référence maître
Sauvegarde du 17 décembre 2026. Ce dossier est une consolidation, pas une nouvelle bêta.

## Règle permanente
Chaque livraison : archive autonome complète, référence cumulative actualisée, conservation des ressources validées et des versions antérieures, signalement des lacunes, copie par mail si possible. Ne jamais substituer une approximation à un rendu validé. Ne jamais supprimer une ressource validée sans autorisation.

## Reprise immédiate
- `application/` : source intégrale de la dernière archive déployable disponible (éditeur de disposition iPhone, dérivé étude 19). Ce n'est pas une version finale validée.
- `ateliers/Le_Deck_Disposition_PC_v2.html` : dernier éditeur PC autonome, 15 vues. Ouvrir directement dans un navigateur. Les configurations de cet éditeur ne sont pas encore consommées par le moteur de production sur tous les écrans.
- `versions/` : archives historiques intactes, dont bêta 16, 17, 17 v2, 18, 18 v2, étude 19, éditeur iPhone.
- `ressources/` : originaux disponibles, trois illustrations validées, études et variantes conservées sans présumer leur validation. Les assets effectivement utilisés sont dans application/.
- `configurations/` : JSON originaux des labos. `documentation/` : historique source et inventaire.
- `INVENTAIRE_SHA256.tsv` : empreintes de chaque fichier (hors inventaire lui-même).

## Décisions les plus récentes (issues des échanges, distinctes du code existant)
- Conception uniquement sur PC, cible iPhone 12 Pro 390 × 844 points CSS, 1170 × 2532 pixels physiques. Validation finale sur Safari réel.
- Accueil : titre et statistiques existantes en moitié supérieure, trois piles alignées horizontalement en moitié inférieure, juste au-dessus du seul bouton Ajouter une carte. Pas de nouveau titre, ornement ou élément non demandé. Symétrie horizontale imposée : centrage des blocs, piles de même taille et espacements égaux, déplacements synchronisés.
- Éditeur de disposition : toutes les vues, manipulation simple, export de configuration ; ne pas modifier la disposition intérieure des piles déjà validée sans autorisation. V2 PC couvre accueil, trois listes, sélection, création, grande carte, modification, trois statistiques, réglages, laboratoire, studios sonore et animation. Les vues secondaires règlent largeur, marges et hauteur minimale. Pas de validation navigateur attestée.
- Création : dictée ou saisie immédiatement accessibles, interprétation automatique, boutons Créer la carte et Options avancées sous le milieu de l'écran ; options masquées initialement.
- Validation : désintégration immédiate en poussière d'étoiles absorbée par compteur XP, aucun état accompli intermédiaire. Retirer le hibou de l'interface jusqu'à validation, conserver ses fichiers. Restaurer les enseignes originales aux emplacements d'origine.
- Création de carte : apparition visible plus longtemps puis dissolution et migration vers pile ; durée exacte non validée (proposition 3,5 s).
- Studio d'effets à reprendre ultérieurement : transformations, shaders/matières, particules, lumière, destruction, caméra, rendu rétro, sons. Références Golden Sun GBA et Balatro ; moteur de rendu commun entre aperçu et production, pas de simulation différente. PixiJS seulement proposé.

## Règles du jeu autonome (vérifiées dans app.js)
Catégories Classiques, Récurrentes, Chantiers. XP de base selon pénibilité : Très facile 50, Tranquille 100, Chiant 200, Ultra chiant 350 ; ancienneté +150. Objectif initial 2000 XP. Enseignes : trèfle <100, carreau dès 100, cœur dès 200, pique dès 300 ; feu pour ancien + ultra chiant. Pour modes session/contact, seuil calculé sur unité. Prérequis bloquants, cycles interdits. Récurrentes : une validation par jour, bonus +10 points de pourcentage si quota atteint, plafond 50 %, perte 10 points par période manquée, pas de bonus en mode libre ; récompense arrondie XP × (1+bonus/100). Périodes hebdomadaires, mensuelles ou fréquence en jours. Chantiers par étapes : 40 % répartis par différences d'arrondis cumulés, solde final 60 % environ. Les autres modalités et citations sont définies par app.js, à conserver sans réécriture implicite.
Ancien système conversationnel (historique, non applicable automatiquement à l'application) : importance 50/100/150/200, pénibilité 0/25/75/100, ancienneté 0/75/150, urgence importance 200, critères absents minimum, doublement exceptionnel pénibilité. Ne pas fusionner ces deux barèmes.

## Charte et paramètres
La charte finale n'est pas entièrement validée. Les valeurs exécutables exactes sont dans style.css, direction.css, layout.css, pixel-engine.js, bitmap.json, art.js, emerald.js, beta17.js, beta18.js, direction.js, motion.js, studio18.js et les JSON conservés. Les trois PNG chien/social/divers validés en bêta18 v2 sont conservés séparément. Les palettes, textures, sons, icônes et polices éventuelles intégrées sont conservés tels quels ; aucune police externe non disponible n'a été reconstituée. Les anciennes cartes conversationnelles ivoire #F5E8CE, liserés bronze/argent/or, filigranes cible/roue/briques et nœud de Salomon, état accompli #24583D constituent un historique, pas la charte finale de l'application autonome.

## Déploiement et restauration
1. Exporter les données personnelles JSON depuis le Deck existant avant toute mise à jour. Exporter aussi les configurations des ateliers. Elles résident dans le navigateur et ne sont pas incluses automatiquement dans le code.
2. Extraire le ZIP maître ; copier le contenu de application/ (pas le dossier parent) à la racine du dépôt GitHub Pages ou dans le dossier publié configuré. Conserver les chemins relatifs. Activer Pages sur la branche/dossier correspondant. HTTPS requis pour service worker et certaines API.
3. Ouvrir l'URL publiée sur Safari, vérifier le chargement, la version du cache, les missions, l'audio, la dictée et les animations. Même origine : clé deck-v2-beta16 conservée ; nouvelle origine : importer JSON. Ne pas effacer les données du site avant export.
4. Pour revenir à une version, extraire son ZIP dans versions/ et republier ses fichiers, après export des données. La compatibilité descendante des données n'est pas garantie.
5. Test local : dans application/, `node test-rules.cjs`, `node test.mjs`, `python -m http.server 8000` puis ouvrir localhost:8000.

## Lacunes explicites
Aucun export réel des missions, historique personnel, réglages locaux ou dispositions PC personnalisées n'a été fourni. Pas de copie du dépôt GitHub distant ni de ses commits ; versions antérieures à bêta16 absentes comme archives complètes. Pas de garantie d'exhaustivité des anciens échanges, prototypes ou assets jamais exportés. Les décisions ci-dessus proviennent du contexte disponible ; les paramètres historiques non retrouvés ne sont pas inventés. Le code actuel ne garantit pas encore la désintégration immédiate, le retrait total du hibou, la symétrie sur toutes les vues ni l'application directe des réglages PC. Pas de test visuel Safari. Pas de shader thermique réel ni de studio d'effets complet. Les licences présentes sont conservées ; droits des études graphiques non vérifiés individuellement.

## Historique et paramètres documentés dans les livraisons précédentes
# Le Deck — référence cumulative disponible, bêta 17
Base : archive originale bêta 16 fournie par Guillaume. Tous les fichiers et ressources originaux conservés. Historique antérieur détaillé non fourni dans cette archive ; voir LISEZ-MOI.txt original et modules existants.
## Architecture
Application statique HTML/CSS/JS, GitHub Pages, service worker et manifeste. app.js : règles, stockage, écrans ; pixel-engine.js, renderer.mjs, components.mjs : graphismes ; motion.js : animations ; beta15.js : hibou et mode test ; beta17.js : thèmes, clic et validation. Clé locale deck-v2-beta16 conservée pour mise à jour sur même origine. Export JSON avant déploiement. Nouvelle origine : import nécessaire. Aucun changement de schéma des missions.
## Bêta 16
Hibou original en calques, mode test isolé, musique et sons existants, cartes et illustrations, sauvegarde locale. Voir documentation originale conservée sous LISEZ-MOI-beta16.txt.
## Bêta 17
Six palettes validées, sélection Réglages, mémorisée dans settings.theme. Fond d'accueil emerald.js inchangé ; autres écrans recolorés. Valeurs hex exactes dans deckThemes. Clic F : sinusoïde 350→140 Hz, 55 ms, attaque 4 ms, amplitude volume effets × 0,14. Pas de nouveau bruitage de progression des cartes ; sons existants conservés hors nouvelle validation. Objectif par défaut 2000, objectif déjà personnalisé conservé.
Création : dictée Web Speech si navigateur compatible, interprétation locale par règles, première phrase séparée par point-virgule, saut de ligne, puis/ensuite ; aperçu titre/art/XP, critères existants, barre basse, apparition 450 ms, retour accueil. Pas de service IA externe. Objectif associé manuel non implémenté : modèle bêta16 sans champ objectif. Barème bêta16 conservé (50/100/200/350 + ancienneté 150), pas de migration implicite.
Validation : 1500 ms, rotation Y 360° et Z 12°, 8/16/28/45/60 symboles, trajet via point intermédiaire radial, absorption incrémentale, pixels lumineux superposés (pas de véritable masque perforant). XP persistés avant animation. Jingle existant au franchissement, éclat 700 ms. Animation désactivable. Flammes CSS pixelisées, 5+2 par mission urgente plafonnées à 15, hauteur 12+4×min(n,6)+5×(i mod 4), cycle 650 ms, six braises maximum. 
## Restant / limites
Tests Node règles et matrices, syntaxe JS ; pas de test visuel ou sonore réel sur iPhone/Firefox. Dictée dépend du navigateur et de ses permissions. Prévisualisation simplifiée, pas de nouveau sélecteur d'objectif, pas de véritable shader de perforation, pas de nouvelles notes d'absorption (report des sons cartes). Hibou, musiques, atelier d'effets, nouvelles illustrations et refonte globale reportés. La nouvelle validation n'affiche pas le dialogue du hibou pendant la récompense ; sprite original conservé ailleurs. Vérifier flux de validation, rendu flammes, contraste, sauvegarde et mode test sur appareil.

## Bêta 17 révisée (v2)
Base : ZIP bêta17 v1. Stockage missions inchangé. Hibou : images, calques et CSS animation conservés ; voix 265 Hz, caractères 32 ms, pauses 65 ms ; bulle jade existante conservée. Ornements existants limités aux deux angles demandés. Inclinaison pointeur ±4°, perspective 800 px, ombre de profondeur. Objectif associé : champ texte facultatif. Deux pistes existantes alternées au franchissement de l’objectif ; pas de nouvelle composition musicale. Illustrations originales pixel 64×64 agrandies sans interpolation : chien brun/roux/crème, liste et bulles. Chien stylisé, race non vérifiée. Studio sonore : 23 samples existants + 4 oscillateurs, 24 couches max, départ/durée en ms, gain, hauteur ±24 demi-tons, export JSON/WAV mono PCM 44,1 kHz 16 bits. Studio animation : 14 effets nommés, couches, départ/durée/intensité, export JSON, aperçu isolé ; plusieurs effets particulaires partagent le même moteur simplifié, pas de reproduction exacte des anciens prototypes. Sauvegarde locale de la dernière composition de chaque studio, indépendante des missions. Pas d'affectation automatique des créations aux événements de l'application. Pas de modification des règles XP. Les paramètres exacts des prototypes antérieurs ne sont pas présents dans les archives. Dissolution et vortex de création restent simplifiés. Le dialogue de récompense du hibou n'est pas rétabli dans la nouvelle validation. Tests Node et contrôle syntaxique ; pas de validation sur iPhone.

## Bêta 18 — 16 décembre 2026
Base : bêta 17 v2, même clé de stockage. Configurations JSON 01–03 incluses. Fond : algorithme du labo 01 repris, valeurs exactes, parallaxe souris supprimée. Boutons ivoire : couleurs, double bordure, relief 6, rayon 8, pression 98 ms ; dimensions réduites dans les actions secondaires pour lisibilité. Piles triangulaires, 126 × 176 px, neuf couches maximum, or #c69b42, perspective 568 px, inclinaison fixe 12°, oscillation 3 px / 6 s, clic 320 ms. Pas de survol. Face simplifiée avec catégorie et compteur, obsidienne noir/gris/blanc pour récurrentes, tranches dorées. Feu canvas pixelisé arrière et avant, hauteur plafonnée à 30 pixels internes, braises et projection au clic. Distorsion thermique réelle non réalisée. Les illustrations chien/social/divers de v17 restent en place : refonte fidèle non réalisée. Ornements existants conservés, ombre légère ajoutée. Pas de changement volontaire aux règles XP, hibou, sons ou données. Tests Node règles et 127 matrices réussis ; navigateur local bloqué par ERR_BLOCKED_BY_ADMINISTRATOR, rendu non validé. Version de travail incomplète, ne pas considérer comme validation graphique finale.

## Bêta 18 v2 — illustrations validées
Les trois PNG validés par Guillaume (art-dog.png, art-social.png, art-misc.png) remplacent à l’identique les anciens fichiers. Cache service worker deck-beta18-v2. Aucun autre changement fonctionnel. Distorsion thermique et contrôle visuel navigateur restent non réalisés ; ornements partiellement affinés.

## Étude artistique 19 (non validée)
Direction libre : nuit indigo, or chaud, cartes ivoire / argent bleuté / rose poudré. Accueil trois piles, boutons communs 46 px. direction.css et direction.js remplacent la couche beta18 et le fond animé, sans changer le moteur de missions. Ouverture 440 ms perspective 700 px, échelle .58→1.055→1, rotation Y -26→5→0 ; piles 380 ms .86→1.13→1, éventail ; particules Canvas 2D à résolution 1/3, alpha progressif, trajectoires spiralées, absorption 1450 ms. Sons et validation beta17 conservés. Pas de reproduction exacte des jeux ni shader WebGL. HTML autonome de test avec stockage séparé et données fictives. Tests règles et 127 matrices OK ; Chromium n'a pas terminé la capture, Safari non testé. Ne pas considérer comme version finale.

## Éditeur de disposition iPhone
Édition directe de l'accueil réel : titre, statistiques, trois piles et ajout. Déplacement tactile, dimensions et positions en pourcentage du viewport, sauvegarde locale et export JSON. Aucun changement des listes internes. Contrôle Safari réel non effectué. Le panneau peut masquer les éléments inférieurs pendant l'édition ; fermer pour vérifier. Les autres écrans ne sont pas éditables dans cette version.

## Bêta 20 — intégration partielle, 17 décembre 2026
Base étude 19. Configuration-effets.json conservée intégralement, valeurs non toutes exploitées par le moteur. Accueil en trois colonnes, compteurs seuls, ivoire #f2e8cf, or #e8b94f, polychrome CSS approximatif. Piles 92×124 CSS, sept couches maximum, pas de symbole. Création dictée démarrer/arrêter, transcription, options avancées repliées. Carte et commandes en bas, stats en haut. Suppression des transitions principales et du retournement de validation. Dissolution particulaire raster 1500 ms, absorption vers XP, six incréments sonores, suppression sur place. Bruit de flamme synthétique à la pression d’une pile urgente. Sprites hibou originaux 48×56 PNG transparents, non activés avant validation. Pas de nouveau niveau ni de nouvelle musique. Intérieur des piles : code et styles antérieurs conservés.
Tests Chromium via injection HTML/CSS/JS : accueil, création clavier, ouverture pile, carte, accomplissement, aucune exception. Navigation URL bloquée par environnement : images externes, service worker, stockage réel, microphone et Safari non vérifiés. Tests Node règles et 127 matrices OK. Les shaders WebGL des studios ne sont pas intégrés, le rendu des matières et effets reste approximatif ; configuration exportée conservée pour intégration ultérieure. Aucun rendu de présentation d’image demandé : fichiers PNG indépendants uniquement. Vérification navigateur obligatoire avant livraison.

## Bêta 23 — refonte depuis bêta 20
Catégories conservées, raccourcis textuels avec compteurs, sans piles graphiques. Interface anthracite, boutons colorés à relief court, fond procédural raster animé, bannière hibou. Grande carte et logique XP de bêta 20 conservées. Ergonomie : commandes principales en bas, cibles 48 px, options secondaires. Police système lisible (pas m6x11plus), sons et shaders de cartes existants conservés, pas de copie des assets Balatro. Sources ergonomiques : https://developer.apple.com/design/human-interface-guidelines/buttons et https://developer.apple.com/design/human-interface-guidelines/accessibility. Tests Chromium par injection HTML : création, catégorie, carte, accomplissement ; 127 matrices et règles XP. Safari, dictée, déploiement réel non vérifiés. Les fichiers inactifs des versions ultérieures ne sont pas utilisés.

## Bêta 24 — interface de production
Base bêta 23 (elle-même issue de 20). Retrait des accès aux laboratoires dans les réglages et du chargement studio18.js ; fichiers historiques conservés. Bibliothèque illustrations repliable. Ajustements des panneaux, boutons, titre et couleurs des catégories ; moteur de carte et effets inchangés. Cache beta24. Tests Node règles et 127 matrices, Chromium par injection : accueil, création, catégorie, grande carte, accomplissement. Limites : pas de police Balatro authentique, pas de réimplémentation exhaustive des shaders ni sons ; Safari, dictée, persistance et déploiement non vérifiés.

## Bêta 25
Fond GLSL WebGL original : tourbillon, impulsion annulaire tactile et lueur urgente. Repli sur fond raster si WebGL indisponible. Sons synthétiques originaux triangle et bruit quantifié : pression, urgence, accomplissement, absorption. Grandes cartes et règles inchangées. Les effets de dissolution existants restent raster ; pas une reproduction exacte de Balatro. Tests Node 127 matrices et règles, parcours Chromium par injection HTML. Safari, audio audible et GPU réel non vérifiés.

## Bêta 26 — dissolution
Base bêta 25, grandes cartes inchangées. beta26.js : masque alpha GLSL bruit multiscalaire 5/13/32, seuil progressif, trois bandes incandescentes, résolution 1/3, durée 1500 ms. Suppression sur place, accomplissement particules vers XP, son de combustion et absorption. Repli Canvas 2D si WebGL indisponible. Cache PWA beta26. Tests Chromium par injection : création, consultation, accomplissement, suppression, masque actif, aucune exception ; WebGL indisponible, seul repli testé. Tests Node règles et 127 matrices réussis. Safari, audio perceptif, GLSL réel non vérifiés. Réimplémentation originale inspirée de Balatro, pas son shader exact.

## Bêta 27
Base 26. Nouvelle composition de création (panneaux blancs, choix directs, options repliables, actions basses), mêmes champs et validation. Bannière typographique avec deux cartes, sans hibou. GLSL original tourbillon rouge/vert et braises sur surface des boutons urgents et cartes urgentes; repli CSS. Cues supplémentaires sur catégories, critères, création et suppression. Moteur des grandes cartes, XP et dissolution 26 inchangés. Tests Chromium avec ressources inline, règles et 127 matrices; WebGL et Safari non certifiés, qualité sonore non écoutée. Pas de copie exacte des ressources Balatro.

## Bêta 28 — palettes de boutons
Base bêta 27. Six palettes (Arcade original, Casino, Océan, Braises, Royal, Graphite) sélectionnables dans Réglages, avec nuancier et sélection persistée dans settings.buttonPalette. Les couleurs concernent les boutons d'accueil et de création ; les grandes cartes, leurs matériaux, les listes, le fond, les shaders d'urgence et les règles XP sont inchangés. Aucun changement de disposition. Palette originale par défaut. Cache deck-beta28. Tests : règles et 127 matrices OK ; Chromium avec document injecté : six sélections, couleur calculée, sauvegarde sérialisée et ouverture création OK. Navigation réelle bloquée par politique du navigateur ; rechargement réel, Safari et rendu WebGL non vérifiés.

## Bêta 29
Deux palettes de boutons Arcade et Casino, anciennes sélections ramenées à Arcade. Aucun changement des grandes cartes, shaders, sons ou règles. Cache deck-beta29. Livraison en deux lots à fusionner à la racine du dépôt.

## Bêta 30
Restauration des six palettes bêta 28 et ajout des deux palettes Balatro bêta 29 sous identifiants distincts. Les anciens identifiants original et casino retrouvent leurs couleurs bêta 28. Cache deck-beta30. Aucun changement des cartes ou règles.

## Bêta 31
Retrait complet du hibou : ancien titre illustré (également utilisé dans les catégories), sprite de secours, dialogue et ressources dédiées. Cache beta31. Bannière textuelle existante conservée, refonte différée. Grandes cartes et palettes inchangées.

## Bêta 32
Déploiement iPhone : tous les fichiers applicatifs à la racine, audio compris. Chemins audio et cache corrigés. Aucun changement graphique ou fonctionnel volontaire.


## Directives du 17 décembre 2026 — prioritaires sur les décisions incompatibles
Bêta 32 dernière référence, audit complet en attente. Voir AGENTS.md, DESIGN_SYSTEM.md, BACKLOG.md, CHANGELOG.md et TESTS.md pour le protocole et les corrections. Aucune bêta 33. Infrastructure GitHub Actions Chromium/WebKit, main stable et dev développement ; rapports, captures et traces. Connexion GitHub à examiner. Les archives historiques restent intactes.

## Audit QA bêta 32
CI initiale corrigée : Ubuntu 24.04, cache dédoublonné, arrêt réel du serveur pour le test hors ligne. Résultat vert signalé par Guillaume. 48 assertions Node supplémentaires réussies. Révélation automatique encore présente dans app.js ; correction prévue en bêta 33.

## Bêta 33 lot 1 — candidat
Voir CHANGELOG.md et TESTS.md. Aucun changement des règles XP ou matériaux. Validation CI et graphique requise avant livraison stable.


### Déploiement test séparé
Copie réservée au dépôt Le-Deck-Test. Clés localStorage deck-test-* et cache deck-test-beta33 ; ne jamais fusionner cette copie dans main. Même origine GitHub Pages : séparation logique, non frontière de sécurité. Tests navigateur et coexistence iPhone à vérifier.


## Deck Test — update1
Update1 Test : clé deck-test-v2-beta16 inchangée ; cache deck-test-beta33-update1 ; activation différée, navigation index en cache. Ne pas fusionner dans stable.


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
