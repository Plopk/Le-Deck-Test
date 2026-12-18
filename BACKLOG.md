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


## Deck Test — bêta 34 (candidate)
Base : bêta 33 lot 3 + correctif QA. Retour iPhone : 6 OK, 3 défauts, 1 non testé. Clé deck-test-v2-beta16 conservée ; cache deck-test-beta34. Moteur XP inchangé. Dissolution : clone indépendant, clip-path de cellules pseudo-aléatoires, 1500 ms, six paliers et notes renforcées (gain .38 × volume), musique atténuée à 12 %. Combustion de suppression conservée. Retour bas, titre et dictée dans la zone basse, listes avec accents ivoire/or/polychrome, reflets polychromes CSS animés, scintillement doré ponctuel, contour urgent commun CSS. Logo issu du visuel sans coche retrouvé dans les ressources (détourage du fond sombre), icône pixel art originale provisoire. Musique Casino hypnotique originale synthétisée, boucle 16 mesures à 100 BPM, ancienne piste conservée. Transitions 180/250 ms. Fond caché beta23 désactivé et boucle WebGL suspendue en arrière-plan.
Contrôles : npm test réussi (règles, 127 matrices, 48 assertions, simulation cache), syntaxe JS, 102 ressources cache présentes. Chromium réel via set_content inline : navigation, création, clone et fermeture après récompense réussis, capture examinée ; navigation URL bloquée ERR_BLOCKED_BY_ADMINISTRATOR, donc assets externes, service worker réel, Safari et mixage auditif non validés. CI mise à jour et test navigation basse ajouté, non exécuté ici.
Restent à valider : rendu iPhone, logo/icône, musique et volume, polychrome, urgence, dissolution et clavier. Charte sonore complète, matérialisation de création retravaillée, intensité proportionnelle XP, dictée avec confirmation dédiée, optimisation batterie mesurée et célébration complète restent ouverts. Ne pas considérer la candidate comme stable.

## Bêta 35 — priorités restantes
Les demandes validées sont intégrées dans le candidat : header/score provisoires, couleurs des commandes et retour bas, matières sur listes, shader B, or D, braises, création harmonisée, copie DOM commune pour dissolution et combustion. Validation artistique iPhone toujours obligatoire ; difficultés possibles sur Safari (masques alpha, shaders, performance et comportement du scroll). Musique Casino hypnotique et mixage conservés. Tous les chantiers antérieurs non explicitement traités demeurent ouverts. Ne pas publier sur le dépôt stable sans accord.

## Après bêta 36
- À valider : disparition du clignotement polychrome sur Safari physique (titre, lignes, grandes cartes), navigation basse, titre Braise, réglages compacts, création et carte de test isolée, nouvelles pistes. Vérifier la lisibilité et la durée des animations à l’usage.
- Report explicite : choix de plusieurs fonds (C/D à approfondir), aucun changement de fond en 36. Annulation d’accomplissement accidentel à concevoir avec restauration des données, retour haptique (PWA/iPhone à vérifier), enrichissement ciblé des effets et sons à prototyper. Ne pas ajouter de recherche de mission ni sélection automatique. Pas de nouvelle hiérarchie visuelle globale. Les options de carte utiles et les champs historiques de titre/dictée restent à clarifier si nécessaire après usage.


## Bêta 37
- [x] Nouveau fond accueil et possibilité de revenir au fond 36.
- [x] Flammes de titre visibles et titres de listes agrandis.
- [x] Supprimer le remplacement répété des images de masque; réduire les animations concurrentes.
- [ ] Vérifier absence de clignotement sur iPhone, taille des titres, fond et flammes.
- [ ] Tester création de carte sur iPhone (36 non testée).
- [ ] Plus tard : autres choix de fonds, affinages matières/son et retour haptique compatible appareil, annulation accidentelle; préserver les décisions antérieures.


## Bêta 38
- [x] Forge ascendante avec particules et attente du toucher.
- [x] Manipulation réactive et ouverture de consultation courte.
- [x] Signatures sonores par matière et XP, forge, combustion et récompense.
- [x] Test isolé matière/urgence et forge.
- [ ] Validation iPhone : animation sans clignotement, réaction au doigt, plaisir sonore et mixage, performances.
- [ ] Retour haptique : non intégré en l'absence de garantie de support PWA/iPhone.
- [ ] Fonds supplémentaires, variations sonores et matières : à réévaluer après usage.

## Retour 38 / candidate 39
- À faire valider sur iPhone : nouveau contrôle volume, sons des trois événements (perception), intensité braises avant échéance, titre et fonds, lisibilité listes, lumière et annulation.
- Icônes : cinq fichiers isolés nettoyés ; proposer et valider avant intégration rendez-vous, voyage, banque, apprentissage, musique, entretien auto, électricité, vêtements, animaux, événements, repos, démarches numériques, randonnée et photo. Ne pas remplacer les dessins validés.
- Conservation : forge validée, dictée validée, fond rubans validé. Futur : haptique, enrichissement sonore/variations et optimisation perceptive quand utile.

## Bêta 40 — candidate du 18 décembre 2026
Voir PLAN_BETA40.md, PLAN_BETA40_DICTEE.md et BETA40_DECISIONS_ARTISTIQUES.md pour spécifications cumulatives. Nouvelle interface à trois identités indépendantes des palettes et du fond. Foyer V12, rituel déclenché volontairement après objectif, instantané des XP du jour exclusivement visuels et retour volontaire. Critères de création repliables, interprétation locale et maintien pour dicter, onze sprites sélectionnés. Cache deck-test-beta40, clé deck-test-v2-beta16 inchangée. app.js, pixel-engine.js, materials35.js, effects35.js et les illustrations antérieures identiques. Utiliser uniquement le dépôt Test. Node : tests historiques et cinq scénarios de dictée, vérifications ressources et syntaxe du rituel réussis. Tentative des deux tests navigateur dédiés sur Chromium et WebKit : binaires absents, 4 échecs au lancement (aucun parcours exécuté). CI et Safari physique à effectuer. Le contrôle visuel global, la cadence, l'audio, le micro, les costumes et le retour du lutin nécessitent validation ; pas de garantie d'absence de régression visuelle. Ne pas déclarer la candidate stable. Les ressources d'origine et prototypes restent archivés séparément dans les versions précédentes.

## Bêta 41 — à contrôler après installation
- [ ] Safari : facettes et reflet Chantiers continus, sans scintillement parasite, texte lisible ; braises réellement plus intenses, non tronquées.
- [ ] Fond identique en navigation, création, carte, statistiques et réglages, aucun saut.
- [ ] XP : fragments liés à la désintégration, front de jauge, tempo, clic pour passer, annulation et montant final.
- [ ] Rituel test disponible, aucune donnée modifiée ; vraie transition, volume musique C, synchronisation arrêt au lancer, départ gobelin sans inversion.
- [ ] Cues synchronisés, audio perceptif, compatibilité mode animations/musique/effets désactivés.
- [ ] CI Chromium/WebKit verte, validation physique avant stable. C1 rejeté.

## Bêta 42 — vérifications avant pause
- [ ] Safari : accueil sans titre ni vide, score en haut, menus accessibles en bas, autres titres conservés.
- [ ] Récurrentes : bonus ancien plafonné à 20 %, nouvelle progression ±5, XP historiques et réglages intacts.
- [ ] Choisir 1000 XP dans Réglages si l'ancien objectif est conservé. Observer l'équilibre réel à l'usage avant de modifier.
- [ ] CI et validation iPhone ; contrôler également les nouveautés 41 non validées. 
