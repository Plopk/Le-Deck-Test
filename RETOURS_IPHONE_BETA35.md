# Le Deck — Retour iPhone bêta 35 · préparation bêta 36
17 décembre 2026. Base déployable : Le_Deck_Test_beta35.zip. Ce document est une annexe au backlog existant, non une nouvelle bêta. Ne pas modifier rétroactivement l'archive bêta 35. Reporter ces décisions dans les sept références lors de la prochaine livraison.

## Éléments validés sur iPhone par Guillaume
- Braises d'urgence : très satisfaisantes. Conserver exactement leur aspect et leur animation.
- Scintillement des cartes dorées : visible et bon. Conserver.
- Compteur XP de l'accueil : satisfaisant. Réutiliser cette composition existante, pas en créer une troisième.
- Accueil : Statistiques mène aux statistiques et Options aux réglages ; fonctionnement correct.
- Grande carte : bouton Options ouvrant Modifier et Supprimer satisfaisant, conserver.
- Matière polychrome B : rendu de principe acceptable, mais clignotement anormal du texte « Chantiers » et des grandes cartes ; animation non validée. Conserver les couleurs, l'équation du shader et les paramètres historiques B, corriger la stabilité d'affichage.
- Aucune appréciation explicite cette fois sur la dissolution, combustion, audio, données ou hors ligne : ne pas les déclarer validés par ce retour.

## Corrections approuvées pour la prochaine bêta
1. Écrans Statistiques et Réglages : supprimer les deux raccourcis redondants Statistiques et Réglages de la barre inférieure. Un seul bouton Retour, gris cohérent avec le reste de l'application, pleine largeur utile, conduisant à l'accueil.
2. Listes Classiques, Récurrentes et Chantiers : barre inférieure Retour + « Finir une tâche » vert (prend la place des deux anciens raccourcis). Supprimer le bouton supérieur. Le parcours de sélection existant doit toujours permettre annulation et confirmation sans chevauchement ni action involontaire. Aucun raccourci Stats/Réglages sur ces listes.
3. Listes : remplacer le titre général « LE DECK » par le compteur XP de l'accueil, de même style et en haut ; conserver l'en-tête de catégorie identifiable sous le compteur. Actualiser le compteur après les récompenses sans divergence avec l'accueil.
4. Titres « Réglages » et « Statistiques » : agrandir et rendre plus présents, dans la charte ; ne pas créer de titre dupliqué.
5. Onglets de statistiques : corriger « Aujourd’hui » tronqué / retour à la ligne après le i, notamment à 390 CSS px ; adapter disposition et largeur sans réduire excessivement la police.
6. Statistiques / Aujourd’hui : remplacer la jauge de progression native par le même composant de score que l'accueil ; conserver nombres, calculs et historique.
7. Fond : proposer une évolution des couleurs du fond, sans changer l'ergonomie ni la DA validée, choix artistique à faire. Ne pas figer une palette sans validation.
8. Polychrome : supprimer le clignotement sur les grandes cartes ET sur le titre/lignes Chantiers. Cause à vérifier sur Safari : renouvellement des URL de texture à chaque image dans materials35.js et/ou compositing du texte. Favoriser un support graphique stable (canvas persistant partagé ou stratégie équivalente), avec texte lisible sans scintillement parasite, même quand les animations sont désactivées. Ne pas remplacer le polychrome B par un dégradé approximatif.

## Critères de contrôle supplémentaires
- Compter les commandes visibles : Stats/Réglages = Retour seul ; listes = Retour et Finir une tâche (hors sélection en cours).
- À 390×844 et largeur 320 : libellé Aujourd’hui entièrement visible ; buttons inférieurs ≥44 px, espacés ; aucun débordement sous la safe area iOS.
- Même valeur XP, objectif et progression sur accueil, listes et statistiques ; aucune modification des règles ou du stockage.
- Captures/vidéo du shader sur plusieurs secondes, vérifier plusieurs transitions de couleur dans Chromium, WebKit puis Safari réel ; pas de flash, d'image blanche ou de disparition du texte.
- Vérifier les braises et l'or avant/après sans altération volontaire. Conserver les sept références et le cycle QA.

## Complément — Réglages et musique (directive suivante)
9. Ajouter deux pistes musicales originales sélectionnables dans les réglages, en conservant les pistes existantes. Style et compositions à définir avec Guillaume avant validation.
10. Raccourcir la page Réglages : réduire l'encombrement vertical, regrouper les réglages associés sans retirer de fonction autre que les palettes explicitement écartées.
11. Ne conserver que quatre palettes de boutons : Balatro Casino, Balatro Arcade, Graphite, Braises. Retirer Arcade original, Casino, Océan et Royal du sélecteur. Prévoir une migration non destructive d'une palette écartée vers une palette conservée (choix par défaut à définir, sans écraser d'autres réglages).
12. Harmoniser le bloc Objectif quotidien / Musique / Effets sonores / Animations / Volume musique / Volume effets / Choix de la piste avec la DA. Remplacer les petites coches vertes par des interrupteurs ou commandes visuelles cohérentes, libellés lisibles et états activé/désactivé explicites ; ne pas changer les fonctions.
13. Redessiner les deux curseurs de volume pour qu'ils correspondent aux boutons et couleurs du Deck, sans modifier la plage ni les valeurs persistées. Éviter la répétition du libellé Musique : distinguer activation et choix du morceau.
14. Écran Réglages : grand titre « Réglages » en haut (pas de « LE DECK » redondant), aucun compteur XP sur cet écran ; un seul Retour en bas, comme déjà approuvé.

QA complémentaire : quatre palettes et migration d'une ancienne préférence, cinq pistes (trois existantes + deux nouvelles), sélection/persistance/lecture des pistes, états audios et animation, valeurs de volume conservées, commandes tactiles ≥44 px, page Réglages plus compacte à 390×844, libellés complets, absence de compteur XP.

## Complément — carte de test rapide dans Réglages
15. Ajouter dans Réglages un seul bouton « Créer une carte de test ». Au toucher, ouvrir immédiatement une grande carte fictive intitulée « Carte de test », de format et graphisme identiques à ceux de production, sans remplir de formulaire. Deux actions : « Tester l’accomplissement » et « Tester la combustion ». Utiliser exactement le même moteur de rendu, les mêmes animations et bruitages que pour les missions réelles (pas une simulation visuelle différente).
- Isolation indispensable : la carte de test ne doit jamais entrer dans les listes personnelles, l'historique, les statistiques, les XP réels ou la sauvegarde. Afficher une récompense XP fictive pendant le test d'accomplissement avec compteur visuel temporaire, puis revenir aux réglages. Le test de combustion ne crédite aucun XP. Permettre de relancer via le même bouton et de revenir sans effet. Prévoir un état « test » explicite pour éviter toute confusion.
- Cette fonctionnalité est une exception limitée à la suppression des laboratoires dans l'application : un test rapide, aucun éditeur de paramètres, aucune collection de prototypes.
- QA : parcours depuis Réglages, deux choix, déclenchement de l'effet de production, fermeture/recréation, navigation correcte, animations désactivées et audio respectés ; comparaison des données localStorage avant/après (strictement identiques sauf préférences explicitement modifiées ailleurs). 
- À plus long terme, étudier d'autres animations de carte ; aucune nouvelle animation demandée maintenant. Conserver les animations et effets déjà validés.

## Arbitrages à long terme — après discussion de l'utilité réelle du Deck
- Priorités fonctionnelles confirmées : création très rapide, utilisation intégrale au pouce, annulation d'un accomplissement accidentel (à concevoir avec restauration cohérente de la mission, XP, historique, étapes et bonus ; pas de doublon). Ne pas ajouter implicitement cette fonction à la bêta 36 sans décision sur son parcours.
- Écartés explicitement : sélection automatique/rapide des prochaines missions et recherche dans les missions. Ne pas ajouter ces fonctionnalités ; ceci ne remet pas en cause la sélection manuelle existante pour finir une tâche.
- À plus long terme, non prioritaires : célébration de l'objectif quotidien, enrichissement des matières, recherche et affinage des effets d'accomplissement. Ne pas entreprendre de refonte longue sans vérifier son utilité.
- Son : variété musicale (deux pistes prévues en bêta 36), éventuels bruitages supplémentaires à l'usage ; conserver le dispositif sonore déjà satisfaisant.
- Phase d'utilisation réelle de la bêta 35 : recueillir les retours spontanés de Guillaume plutôt que multiplier les fonctionnalités. Aucune nouvelle bêta demandée à ce stade. Le cahier des charges bêta 36 précédemment approuvé reste en attente.

## Titre de l'accueil — direction artistique du 18 décembre 2026
- Préférence exprimée pour « TO-DO », uniquement comme titre décoratif de l'écran d'accueil. Ne pas renommer le dépôt, l'application installée, les fichiers de sauvegarde ou les clés de stockage sans accord spécifique.
- Parmi les cinq maquettes du titre, Guillaume préfère « Braise » : lettres pixel art massives, dégradé crème/orange/cuivre, contour brun foncé, relief en pixels et quelques braises discrètes autour du titre. Palette du lettrage de l'étude : #fff0b8, #ffca74, #e98a45, #b64e33 ; contour #783627, ombre #2a1c19. Halo chaud léger sur fond graphite, filet lumineux horizontal. Direction appréciée, pas encore intégrée à la bêta.
- Conserver le compteur XP existant, les boutons, le fond de production et les autres écrans. Ne pas assimiler cet effet décoratif à l'indicateur fonctionnel d'urgence. Aucun changement de comportement ni de son associé au titre.
- Guillaume approuve une animation légère des braises du titre : particules pixelisées peu nombreuses, montée lente, variation douce de luminosité et extinction progressive. Lettrage fixe, lisible, aucun clignotement abrupt. Respect du réglage Animations et de la réduction des mouvements ; uniquement sur l’accueil. Paramètres de vitesse et de densité à valider sur iPhone.

## Backlog de recherche artistique et sonore — 18 décembre 2026
Arbitrage de fin de séance : enregistrer les pistes évoquées ci-dessous pour les prochaines itérations ; aucune nouvelle bêta ni refonte immédiate demandée. Ce sont des études à prototyper et valider, et non des effets définitivement approuvés. Conserver les grandes cartes et les effets déjà validés. Développer des créations originales inspirées des principes techniques des deux jeux, sans reprendre leurs ressources.

### Effets visuels — Golden Sun (GBA) et Balatro
- Concentration lumineuse avant désintégration, ondes concentriques lors d'un accomplissement important, vortex/trajectoires d'absorption, éclats prismatiques pour la fin d'un chantier, rémanence lumineuse discrète.
- Distorsion thermique au-dessus des braises sans remplacer l'effet d'urgence déjà validé ; cristallisation à l'apparition de la carte.
- Étudier le rebond élastique à la pression, l'inertie à l'ouverture, les reflets métalliques/polychromes, une impulsion du compteur à l'absorption et une intensité proportionnelle aux XP. Pas de tremblements généralisés ni de rallongement systématique des parcours.
- Prototyper ces idées indépendamment pour comparaison et validation artistique avant intégration ; priorité secondaire par rapport à la fluidité fonctionnelle. Les réglages Animations/réduction de mouvement doivent être respectés.

### Sound design
- Étudier des signatures originales par matière : carton sec classique, tintement doré récurrent, son cristallin chantier, crépitement discret à l'ouverture urgente.
- Bruitages d'interaction diversifiés : pression feutrée, retour descendant, froissement/souffle à l'ouverture, création lumineuse, combustion progressive. Plusieurs variantes discrètes, sans surcharge.
- Affiner la récompense sonore : notes courtes pour mission simple, arpège pour mission plus difficile, accord cristallin pour chantier terminé, éventuel thème bref pour objectif quotidien. Synchroniser les notes avec l'absorption des XP réels, sans modifier les règles.
- Étude ultérieure de musique adaptative : couches instrumentales selon l'écran, transitions douces, atténuation momentanée pendant l'accomplissement. Conserver la musique actuelle appréciée et les deux nouvelles pistes déjà prévues pour la bêta 36. Respect des volumes et réglages audio.

### Retour haptique — seul nouvel axe retenu dans la dernière série de propositions
- Étudier un retour haptique discret sur iPhone lors des actions pertinentes (pression, accomplissement, franchissement d'objectif). Vérifier d'abord les capacités réelles de la PWA installée et de Safari iOS sur l'appareil cible. Ne pas promettre de vibrations si aucune API effectivement prise en charge ; ne pas recourir à des contournements intrusifs. Prévoir une désactivation indépendante si la fonctionnalité est possible.
- Ne pas retenir les autres propositions de la dernière réponse : profondeur/parallaxe/ombres dynamiques, refonte supplémentaire du langage visuel, nouvelle hiérarchie générale de mises en scène, variations décoratives généralisées, refonte globale de l'ambiance. Cet arbitrage n'annule pas les corrections antérieurement validées ni les études ciblées d'effets/sons ci-dessus.

## Complément — simplification de la création de carte
- Retirer le bandeau supérieur de création « Nouvelle mission » avec son icône et son affichage XP, jugé inutile. Conserver un parcours de création accessible au pouce.
- Sélection des catégories : seule la catégorie actuellement sélectionnée (Classiques, Récurrentes, Chantiers) est mise en valeur avec sa couleur/matière. Les deux autres sont grisées visuellement mais restent parfaitement lisibles et immédiatement sélectionnables. L'état sélectionné doit aussi être identifiable autrement que par la couleur.
- Revoir le contenu et l'utilité de la section « Options de cartes » : supprimer les éléments superflus, mais inventorier les paramètres nécessaires au fonctionnement (récurrences, modalités/étapes, prérequis, etc.) avant toute suppression. Leur accessibilité et les comportements existants doivent être préservés ; pas de décision de suppression globale sans validation.
- Supprimer le réglage manuel du nombre d'XP dans le formulaire de création. Les XP des nouvelles missions sont calculés automatiquement selon les critères et les règles existantes ; ne pas changer le barème, ni recalculer arbitrairement les anciennes missions ou leurs récompenses historiques.
- QA : aucune zone redondante en haut ; état de sélection exclusif, trois catégories cliquables et lisibles à 390×844 ; création de chaque catégorie et de ses modalités ; absence de saisie XP manuelle ; vérification des XP calculés et de la conservation des données antérieures. À intégrer au chantier ergonomique de la prochaine bêta.

## Arbitrage fonds — report
- Le fond en production de la bêta 35 est conservé pour la prochaine bêta ; les premières pistes de couleurs, textures et motifs n'ont pas convaincu.
- Pistes retenues pour exploration future : ondulations psychédéliques rétro feutrées, fond graphite presque uni subtilement vivant, compromis « Ondes nocturnes ». Aucune proposition individuelle n'a été validée comme fond définitif.
- À terme, proposer plusieurs fonds sélectionnables dans Réglages, indépendamment des quatre palettes de boutons ; ne pas réintroduire les thèmes d'interface globaux écartés. Le choix du fond doit être persistant, les grandes cartes inchangées et les animations respectueuses des réglages.
- Guillaume reporte explicitement ce chantier : ne pas ajouter le sélecteur ni refondre le fond en bêta 36. La direction du titre TO-DO Braise reste retenue ; son intégration sur le fond doit être soignée.
