# Candidat bêta 36 — critères avant développement
- Base immuable bêta 35. Conservation complète de la clé, des missions, de l'historique, du barème XP, des ressources, du fond, des effets urgence/or et du graphisme grande carte. Aucun déploiement stable.
- Accueil : TO-DO Braise pixel art uniquement ici, particules discrètes désactivables. Pas de nouveau fond ni de sélecteur.
- Navigation à 390×844 et 320 : bas Stats et Réglages = Retour seul ; listes = Retour et Finir une tâche (ou Annuler/Finir la sélection en sélection). Même composant XP accueil/listes/Stats Aujourd'hui ; titre d'écran unique, pas de XP dans Réglages. Libellés non tronqués et cibles ≥44.
- Création : aperçu redondant/header supprimés, titre accessible en bas, catégorie active seule colorée, XP et unité générés par critères. Options utiles préservées, paramètres cachés non destructifs. Création et édition compatibles données historiques, révélation au toucher.
- Réglages : 4 palettes avec migration déterministe des anciennes, réglages compacts, interrupteurs et volumes persistants, 2 pistes originales supplémentaires (candidates artistiques), anciennes intactes.
- Test rapide : carte fictive, vrai moteur de combustion et de récompense, stockage inchangé avant/après, annulation et animations désactivables.
- Matière : shader historique identique, canvas persistants (surface, ligne, titre), repli raster identique, aucun renouvellement d'URL par frame, copie de canvas pour les effets. Vérifier WebKit et iPhone.
- Tests Node, syntaxe, inventaire et cache ; scénarios permanents Playwright HTTP Chromium/WebKit et captures, comparaison avec 35 si environnement permet. Noter tout test non exécuté. Validation iPhone par utilisateur requise, pas de publication sur main.
