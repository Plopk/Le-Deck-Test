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

## Deck Test — bêta 35 (candidate, 17 décembre 2026)
Base : archive bêta 34 testée sur iPhone. Les retours et la liste finale ont été approuvés par Guillaume. Polychrome B et scintillement D validés ; titre et jauge provisoires à valider sur iPhone. Aucun petit format de carte, aucune pile graphique, aucun hibou. Ne pas réintroduire de choix de thème général. Rétablir et préserver les ressources validées. 
- Identité : titre textuel épais ivoire « LE DECK » et score compact (XP quotidien / objectif, barre continue dorée, reste, nombre de missions). Ancien logo34.png et icônes conservés dans l’archive ; ancien logo non affiché.
- Navigation : bas, Retour #46565e, positif #23845e, Modifier/Stats #275d9c, Supprimer #b63e39, Options/Réglages #956a22. Bouton maison retiré après l’initialisation, retour vers l’accueil. Les huit palettes des catégories restent disponibles ; les rôles fonctionnels utilisent les couleurs fixes. Liste : Consulter retiré ; ligne cliquable, sélection par « Finir une tâche ». Libellés spécifiques étapes/avancées conservés pour ne pas modifier leur sens.
- Matières : le fragment GLSL bêta 21 est identique (mode 3, a=.29, b=.70, c=.70, d=.72, e=.46, rose #d6a5a9, texture 65×88 bruit historique, filtrage voisin le plus proche). Un contexte WebGL partagé produit une texture appliquée sur le fond des grandes cartes Chantiers, les lignes de liste et le texte de l’en-tête. Cadence max 20 Hz ; repli raster basé sur les mêmes équations ; mise à jour suspendue hors vues concernées/en arrière-plan/animations désactivées. Rendu exact sur GPU et perception iPhone à vérifier.
- Or : scintillement approuvé, croix pixel 15 px, fréquence 4,8 s, deuxième éclat décalé de 2,4 s, à des emplacements libres. Ivoire sans animation de matière. Urgence : halo orange et 8 à 18 braises pixel réparties aux bords, selon le nombre de missions urgentes disponibles à l’accueil ; une ligne et grande carte urgentes reçoivent chacune 8 braises. Pas de flammes devant les libellés. Fond animé antérieur conservé. Création : panneaux sombres harmonisés, titre/dictée en bas, révélation au toucher, champs et règles conservés.
- Effets : copie DOM fixe de la grande carte visible, matériau gelé, original masqué seulement après insertion de la copie ; 1500 ms, dissolution progressive alpha 2,5 CSS px par cellule, champ de bruit multiscalaire, 228 fragments lumineux et front d’érosion. Absorption en six paliers XP affichés, notes ascendantes, gain .38×volume, duck à 12 %, crédits réels déjà persistés par moteur antérieur. Combustion indépendante : même copie, masque GLSL de bêta 26 ou repli raster, bord incandescent, 91 particules ; disparition à la fin, sans ajout XP. Timeout de nettoyage 2200 ms. Effets désactivables. Limites : rendu et performances réels non vérifiés.
- Code : beta35.css, materials35.js, beta35.js, effects35.js. app.js, pixel-engine.js, art.js, illustrations, icônes, tous les WAV (Casino hypnotique compris) identiques bit à bit à bêta 34. Clé deck-test-v2-beta16 et schéma de données conservés. Cache deck-test-beta35, installation atomique et activation après fermeture des fenêtres anciennes. Aucun changement de dépôt stable ni de données personnelles.

## Bêta 36 — 18 décembre 2026
- Titre TO-DO Braise et braises légères sur l'accueil ; score commun sur listes et statistiques ; navigation contextuelle basse.
- Réglages harmonisés et raccourcis (4 palettes, interrupteurs et volumes), 2 nouvelles pistes originales, carte de test isolée.
- Création : en-tête redondant supprimé, catégorie sélectionnée seule accentuée, XP automatiques.
- Continuité de texture polychrome via canvas persistants, clonage de matière pour les deux effets. Fond, matériaux, ressources d'origine et logique XP préservés. Cache beta36, sept références actualisées, extension des scénarios QA. Candidate, non publiée.


## 37 — 18 décembre 2026
Rubans lumineux (shader original) et choix du fond; animation visible du titre TO-DO, titres de listes agrandis; remplacement du masque PNG dynamique par clip géométrique et prévention des conflits d'animations. Cache 37. Tests supplémentaires et documentation. Aucun changement volontaire de règles XP, modèle de données, sons ou ressources graphiques.


## 38 — 18 décembre 2026
Forge lumineuse de création, carte réactive, consultation distribuée, signatures audio physiques et magiques, récompenses XP et combustion sonore, test fictif enrichi. Réglages et version 38. Règles, ressources et carte au repos inchangées.

## 39 — candidate
Échéance progressive, urgence dynamique, annulation dernière validation, retours XP/objectif, fonds et palettes supplémentaires, titres matière, logo oscillant, prévisualisation nettoyée, mixage et trois sons originaux, réparation périphérique de cinq sprites, QA. Base 38 et historique maintenus ; pas de publication stable.

## Bêta 40 — candidate du 18 décembre 2026
Voir PLAN_BETA40.md, PLAN_BETA40_DICTEE.md et BETA40_DECISIONS_ARTISTIQUES.md pour spécifications cumulatives. Nouvelle interface à trois identités indépendantes des palettes et du fond. Foyer V12, rituel déclenché volontairement après objectif, instantané des XP du jour exclusivement visuels et retour volontaire. Critères de création repliables, interprétation locale et maintien pour dicter, onze sprites sélectionnés. Cache deck-test-beta40, clé deck-test-v2-beta16 inchangée. app.js, pixel-engine.js, materials35.js, effects35.js et les illustrations antérieures identiques. Utiliser uniquement le dépôt Test. Node : tests historiques et cinq scénarios de dictée, vérifications ressources et syntaxe du rituel réussis. Tentative des deux tests navigateur dédiés sur Chromium et WebKit : binaires absents, 4 échecs au lancement (aucun parcours exécuté). CI et Safari physique à effectuer. Le contrôle visuel global, la cadence, l'audio, le micro, les costumes et le retour du lutin nécessitent validation ; pas de garantie d'absence de régression visuelle. Ne pas déclarer la candidate stable. Les ressources d'origine et prototypes restent archivés séparément dans les versions précédentes.

## Bêta 41 — 18 décembre 2026 (candidate Test)
- Bandeau Chantiers facetté, variation chromatique et balayage de lumière ; braises de liste renforcées.
- Fond global continu ; compteur XP alimenté par l'arrivée des fragments liés au masque, attente et toucher après absorption.
- Test rituel indépendant dans Réglages, transition d'écran progressive, musique C depuis parent et gain dédié, suppression du retournement miroir de marche.
- Audio PCM décodé en avance quand possible, récompense offset 50 ms ; ressources originales conservées.
- Tests Node et syntaxe réussis, deux tests Playwright accueil bloqués au lancement (binaires non installés). Le rendu réel reste à valider sur iPhone.

## Bêta 42 — 18 décembre 2026
Bonus quotidien de régularité plafonné à 20 %, progression et pénalité de 5 points par période. Migration des anciens bonus, aucun recalcul historique ; défaut objectif 1000 XP, réglages déjà enregistrés préservés. Accueil sans titre. Nouvelle suite Node de migration/bonus, anciens tests adaptés aux nouvelles règles. Cache 42, pas de publication automatique.
