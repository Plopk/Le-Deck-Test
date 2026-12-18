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


## Deck Test — bêta 34 (candidate)
Base : bêta 33 lot 3 + correctif QA. Retour iPhone : 6 OK, 3 défauts, 1 non testé. Clé deck-test-v2-beta16 conservée ; cache deck-test-beta34. Moteur XP inchangé. Dissolution : clone indépendant, clip-path de cellules pseudo-aléatoires, 1500 ms, six paliers et notes renforcées (gain .38 × volume), musique atténuée à 12 %. Combustion de suppression conservée. Retour bas, titre et dictée dans la zone basse, listes avec accents ivoire/or/polychrome, reflets polychromes CSS animés, scintillement doré ponctuel, contour urgent commun CSS. Logo issu du visuel sans coche retrouvé dans les ressources (détourage du fond sombre), icône pixel art originale provisoire. Musique Casino hypnotique originale synthétisée, boucle 16 mesures à 100 BPM, ancienne piste conservée. Transitions 180/250 ms. Fond caché beta23 désactivé et boucle WebGL suspendue en arrière-plan.
Contrôles : npm test réussi (règles, 127 matrices, 48 assertions, simulation cache), syntaxe JS, 102 ressources cache présentes. Chromium réel via set_content inline : navigation, création, clone et fermeture après récompense réussis, capture examinée ; navigation URL bloquée ERR_BLOCKED_BY_ADMINISTRATOR, donc assets externes, service worker réel, Safari et mixage auditif non validés. CI mise à jour et test navigation basse ajouté, non exécuté ici.
Restent à valider : rendu iPhone, logo/icône, musique et volume, polychrome, urgence, dissolution et clavier. Charte sonore complète, matérialisation de création retravaillée, intensité proportionnelle XP, dictée avec confirmation dédiée, optimisation batterie mesurée et célébration complète restent ouverts. Ne pas considérer la candidate comme stable.

## Bêta 35 — 17 décembre 2026
Critères définis : version/cache corrects, ressources disponibles, conservation clé/règles et ressources validées, liste cliquable, choix de palettes conservé, retour accessible et couleurs stables, shader historique animé et repli, scintillement visible, urgence avec particules, création/révélation inchangée, masque visible dès la carte originale, XP uniques, suppression sans crédit, animations désactivables, cache hors ligne.
- npm test : réussi (règles, 127 matrices de glyphes, 48 assertions supplémentaires, simulation d’installation/activation du cache, test-effects35.cjs). Ce dernier vérifie les paramètres, évolution raster du polychrome, bornes du masque et chargement/cache ; il ne valide pas le GPU.
- Syntaxe Node contrôlée pour scripts actifs modifiés, sw.js et qa.spec.cjs. 106 ressources uniques du cache présentes, index sans référence de script/feuille de style manquante. GLSL extrait identique à beta21 ; app.js, pixel-engine.js, art.js, illustrations, icônes et pistes audio inchangés. 
- npm run test:browser : tentative en échec avant lancement des tests (« unknown command 'test' » ; module Playwright Test non installé dans le conteneur, binaires Chromium/WebKit absents). Aucun résultat navigateur ni capture après modifications. Ne pas qualifier la bêta de stable. 
- Suite GitHub Actions : huit scénarios par moteur (16 au total), nouveaux contrôles matières, shader/repli, navigation, couleurs, combustion, suppression et animations désactivées. À exécuter sur le dépôt Test. Qualité visuelle, son, fluidité et Safari physique à contrôler selon VALIDATION_IPHONE_BETA35.txt.

## Bêta 36 — exécution locale 18 décembre 2026
- npm test : succès. Règles XP, dépendances, bonus, 127 matrices de glyphes, 48 assertions complémentaires, cache simulé, paramètres matière/masque CPU, palettes et migration, ressources et intégration statique. Toutes les sources JS/CJS/MJS passent node --check. PNG/WAV historiques, pixel-engine.js et art.js identiques bit à bit à la 35.
- Playwright 1.57, Chromium 143 headless (distribution Sparticuz), serveur HTTP réel 127.0.0.1. Dernière suite séquentielle : **12/12 réussis** (1,2 min). Accueil/ressources, création et révélation, rechargement, service worker réel et hors-ligne, XP persistés, navigation, matière animée avec canvas persistant, couleurs, urgence/or, combustion/suppression, réglages/animations, navigation et choix, barème automatique, test isolé, données et audio (métadonnées), largeur 320. Premier passage : défaut du bouton Retour en sélection corrigé (priorité CSS). Deuxième passage concurrent : contrôle de combustion a échoué et conflit des artefacts ; dernier passage séquentiel intégral réussi. La vérification de matière accepte moteur GLSL ou repli raster, donc aucun GPU physique certifié.
- Comparaison visuelle réelle avant/après Chromium à 390×844, mêmes missions fictives : cinq vues capturées (accueil, liste chantier, grande carte, réglages, création). Composition grandes cartes, braises, fond conservés ; navigation et score repositionnés, réglages compacts, en-tête création retiré. La capture fixe ne valide pas l'absence de flash sur Safari. Captures/rapport local archivés séparément. La dictée et le clavier natif ne sont pas certifiés.
- WebKit 26 téléchargé, lancement bloqué par dépendances système libgtk-4.so.1, libgraphene-1.0.so.0 et libwoff2dec.so.1.0.2 absentes. AUCUN test WebKit exécuté localement. Workflow GitHub Actions prêt pour 12 scénarios Chromium + 12 WebKit ; CI encore non exécutée pour 36. Safari réel, GPU physique, qualité musicale et haptique non certifiés ; validation Guillaume indispensable. Aucun test de données personnelles effectué (fixtures synthétiques uniquement).

## Bêta 37 — 18 décembre 2026
- npm test : tous les scripts OK (règles, 127 matrices, 48 assertions additionnelles, simulation cache, contrôles effets/matières/migration et nouveau masque).
- Chromium réel headless, serveur HTTP local et viewport iPhone : premier passage 11/12 réussis, échec de l'observation du canvas de combustion (animation déjà finie). Observation transitoire installée avant le clic : nouvelle exécution combustion réussie ; contrôle des deux clips et absence d'URL d'image réussi.
- Nouveau contrôle rubans/titre/préférence/listes : première exécution a révélé animation CSS inactive. Longhands explicites : nouvelle exécution réussie (animation active puis désactivée, préférence persistante, trois titres ≥24 px à 320). Renforcement de la priorité CSS pour préférence système réduit après le dernier passage ciblé. Pas de passage intégral de 14 tests en une seule exécution sur ce ZIP final.
- Les 14 scénarios ont donc un résultat positif au cours des différents passages ; conserver les logs et traces des échecs initiaux. Comparaison captures avant/après effectuée sur accueil et cartes. WebKit non exécuté localement (binaire absent) ; workflow GitHub prévu. Safari iPhone réel, perception de l'animation et fluidité à vérifier. Aucun résultat de CI distant déclaré.
- Les fichiers app.js, pixel-engine.js, art.js, illustrations et WAV sont inchangés par rapport à 36 (comparaison SHA256).

## Bêta 38 — 18 décembre 2026
- npm test : OK (127 matrices, 48 assertions supplémentaires, règles XP, simulation cache, contrôles des générations 35–38, fonction de progression/puissance).
- Chromium 143 headless, vrai serveur HTTP, profil iPhone : **17/17 réussis sur un passage complet** (2 min 24 s). Includes les 14 scénarios de régression et 3 nouveaux : forge réelle, attente 2,5 s après construction puis toucher, enregistrement unique ; test fictif matière/urgence, inclinaison puis relâchement, motion off et stockage inchangé ; création d'oscillateurs et de source bruit via Web Audio réel, absence de nouveaux nœuds lorsque effets désactivés.
- Comparaison visuelle des captures de la carte Mission QA avant/après, captures de forge partielle et terminée ; dessin de la carte préservé. Les captures n'établissent pas une absence de flash sur Safari réel.
- WebKit 26 Playwright : téléchargement réussi, lancement bloqué par libgtk-4.so.1, libgraphene-1.0.so.0 et libwoff2dec.so.1.0.2 manquantes. Aucun scénario WebKit local exécuté. CI WebKit conservée, à lancer sur le dépôt Test. Qualité perceptive des sons, performances, tactile/iPhone Safari réel à vérifier.
- Synthèse sonore vérifiée techniquement, pas d'écoute physique. Les ressources et fichiers moteur protégés sont comparés SHA256 à la bêta 37, sans changement. Aucun changement de dépôt stable.

## Bêta 39 — 18 décembre 2026
- npm test : contrôles historiques et échéances (date civile, fenêtre progressive, veille/jour J, ancien format), WAV et cache : réussis.
- Chromium réel profil iPhone sur HTTP : premier passage ciblé 2/2 (création date, après rechargement, urgence, annulation et comparaison JSON missions/historique ; gain musical 0–100 et déclenchement des trois médias sans rejet de lecture). Qualité sonore perceptive non attestée. 
- Contrôle pixel : seuls composants périphériques identifiés supprimés ; aucun des autres pixels des cinq PNG modifié. Originaux dans 38. Forge de 38 non réécrite, seul branchement audio évolue.
- Passage complet Chromium : 19/19 réussis (3,2 min) ; en sus scénario récurrente + étape réussi (1/1). Après dernier affinage CSS des flammes, scénario échéance/annulation relancé avec succès (1/1). Total 20 scénarios distincts positifs ; pas de passage intégral de 20 sur le dernier CSS.
- Comparaison visuelle côte à côte 38/39 : grande carte inchangée hormis nettoyage des pixels, titre et illustration toujours aux mêmes positions ; capture finale des flammes d'échéance examinée. 
- WebKit local : binaire absent ; aucun test exécuté. Workflow GitHub Actions conserve WebKit et Chromium. Safari iPhone et perception sonore restent à valider. Pas de nouvelle distorsion thermique GPU.

## Bêta 40 — candidate du 18 décembre 2026
Voir PLAN_BETA40.md, PLAN_BETA40_DICTEE.md et BETA40_DECISIONS_ARTISTIQUES.md pour spécifications cumulatives. Nouvelle interface à trois identités indépendantes des palettes et du fond. Foyer V12, rituel déclenché volontairement après objectif, instantané des XP du jour exclusivement visuels et retour volontaire. Critères de création repliables, interprétation locale et maintien pour dicter, onze sprites sélectionnés. Cache deck-test-beta40, clé deck-test-v2-beta16 inchangée. app.js, pixel-engine.js, materials35.js, effects35.js et les illustrations antérieures identiques. Utiliser uniquement le dépôt Test. Node : tests historiques et cinq scénarios de dictée, vérifications ressources et syntaxe du rituel réussis. Tentative des deux tests navigateur dédiés sur Chromium et WebKit : binaires absents, 4 échecs au lancement (aucun parcours exécuté). CI et Safari physique à effectuer. Le contrôle visuel global, la cadence, l'audio, le micro, les costumes et le retour du lutin nécessitent validation ; pas de garantie d'absence de régression visuelle. Ne pas déclarer la candidate stable. Les ressources d'origine et prototypes restent archivés séparément dans les versions précédentes.

## Bêta 41 — 18 décembre 2026
Exécuté : npm test (règles, 127 matrices, 48 assertions, cache, matériaux, versions 36–40 et 41) réussi. Node --check de tous JS/CJS réussi. Nouveau test 41 : 352 origines de fragments concordantes avec seuil, 353 états monotones de crédit, total, présence du WAV et branchements rituel/matière/cache. Test Playwright accueil tenté dans Chromium et WebKit : échec avant navigation, exécutables navigateur manquants. Serveur local HTTP 200. Deux scénarios CI supplémentaires (rituel fictif, bandeau facetté) écrits mais non exécutés. Aucun rendu comparatif navigateur, Safari, GPU, mesure audio réelle ni validation artistique perceptive certifiés.

## Bêta 42
npm test réussi (suite 42 comprise, anciennes assertions de régularité actualisées, migration idempotente et historique intacts) ; syntaxe JS/CJS réussie. Test Playwright dédié à la migration/accueil tenté sur Chromium et WebKit : binaires absents, échec avant lancement ; aucune capture ou validation physique. Aucun rendu visuel comparé en navigateur. Cache et ZIP contrôlés.
