# Bêta 41 — retours et études (18 décembre 2026)

Base : bêta 40. L'utilisateur apprécie globalement la mise à jour ; cohérence fond/interface à approfondir, braises des listes et titres à reprendre. Aucun code de production modifié dans cette étape.

## Directives nouvelles
- Chantiers : abandonner le bandeau gris ; reprendre la forme des Classiques, appliquer l'effet polychrome animé à la matière entière, texte lisible. Conserver grandes cartes et shader validé ; or des Récurrentes et ivoire des Classiques.
- Revoir les braises des lignes urgentes sans dégrader les autres effets validés.
- Même fond sélectionné sur tous les écrans, sans redémarrage visuel à chaque navigation. Conserver les fonds et palettes disponibles ; lisibilité des panneaux sur chaque fond.
- Accomplissement : après absorption des XP, laisser l'écran visible plus longtemps ; nouveau toucher pour accélérer/continuer. Ne pas créditer deux fois, ne pas interrompre la conservation réelle des XP. Durée proposée 2 secondes après fin de l'absorption, à valider.
- Étudier la cohérence par l'éclairage, les matières et le langage graphique pixel, sans modifier la cinématique ou les grandes cartes déjà validées.

## Maquette
Le_Deck_Etudes_Beta41.html : T1/T2/T3, B1/B2/B3 (intensité réglable), C1/C2/C3/C4, démonstration isolée de temporisation. Ressources v40 intégrées : fond, atlas du foyer, titre et icônes ; shader materials35.js adapté uniquement dans son ciblage. Animation d'accomplissement illustrative et non moteur de production. Aucune validation artistique acquise. Contrôle syntaxique des trois scripts Node et décodage de cinq PNG exécutés, navigateur et Safari réel non exécutés. Ne pas considérer comme bêta 41.

## Retours supplémentaires et révision V2
- C1 éclairage retenu ; les autres traitements ne sont pas retenus pour intégration. Continuité du fond toujours impérative.
- Chantiers : utiliser le motif facetté triangulaire existant dans pixel-engine.js (grandes cartes), plutôt qu'une simple base rose. Dans l'étude V2 : formes et couleurs initiales reprises, recadrage horizontal, opacité accrue, variation chromatique continue sur la couche entière et reflet balayé ; conserver la lisibilité et éviter le clignotement. Aucune modification du moteur de production ni des grandes cartes.
- Braises des lignes : remplacer l'impression de filet tronqué par une chaleur diffusée dans le tiers inférieur avec transition progressive et particules mobiles. B1/B2/B3 à comparer.
- XP : chaque particule rejoint la limite mobile de la jauge ; le crédit visuel progresse uniquement à l'arrivée des particules, total exact et aucune double attribution. Attente proposée de 2 s après le dernier fragment, toucher pour passer. Étude V2 : 100 particules, exemple 1200 → 1550 XP, position de la jauge calculée depuis le DOM.
- Réglages : ajouter test de la cinématique avec missions fictives, données réelles non modifiées.
- Cinématique : dissolution réelle de l'interface avant sa disparition et reconstitution progressive à la fin ; réparer lecture et volume musique C, arrêt au premier lancer ; garder les effets sonores approuvés.
- Créer/accomplir/supprimer : déclencher les sons au démarrage effectif de l'animation, sur une chronologie commune.
- V2 : syntaxe JS et décodage PNG vérifiés ; rendu et synchronisation perceptive Safari non testés. Aucun code de production modifié.
