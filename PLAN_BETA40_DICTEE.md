# Le Deck — chantier dictée bêta 40
Statut : demande utilisateur, à implémenter après retour bêta 39. Ne pas modifier le ZIP 39 déjà livré.

## Interaction
- Grand bouton de création accessible au pouce sur accueil : maintien pour parler, relâchement pour arrêter et interpréter. Clic bref : création manuelle existante.
- État visuel clair pendant écoute, signal de capture et traitement ; pas d'écoute en arrière-plan.
- Gestion du geste annulé, interruption, permission refusée, parole vide, arrêt automatique du navigateur et délai de démarrage. Ne jamais créer une mission fantôme.
- La phrase complète doit remplir titre, catégorie, pénibilité, ancienneté, urgence explicite, échéance, fréquence/quota récurrent et modalités d'un chantier (étapes/séances/contacts, selon les champs existants). Choix illustration automatique existant ; accepter un choix explicite si nommé. XP toujours calculés par règles de l'application, jamais par estimation du texte.
- Préremplir l'éditeur et permettre correction/validation explicites ; ne pas créer en silence. Si information ambiguë, signaler plutôt qu'inventer ; critères non précisés suivent règles actuelles. Préserver dictée clavier/édition existante.
- Exemples : « Acheter un cadeau pour demain, classique, tranquille, urgent » ; « Faire du renforcement trois fois par semaine, très facile » ; « Chantier ranger le garage, chiant, pour le 15 janvier, étapes trier, jeter et nettoyer » ; « Appeler le plombier, ça traîne depuis longtemps, pas urgent ».
- Date relative en français (aujourd'hui/demain/après-demain, dans N jours/semaines/mois, date explicite), localement ; ne pas confondre fréquence et échéance ; conserver les dates absolues et barème 39. 
- Web Speech API selon disponibilité et permissions Safari; maintenir appuyé ne garantit pas accès micro hors ligne. Repli saisie clavier (dictée système si disponible). Vérification réelle iPhone indispensable.
- Tests : maintien/relâchement, clic bref, annulation pointer, droits refusés, transcription multi-critères, négations, catégories et fréquences, dates, validation XP, absence de doublons, persistance, compatibilité anciens JSON. Pas de mise en production avant retour artistique et fonctionnel.

## Illustrations
Planche de dix propositions à valider avant extraction PNG individuelle : calendrier, valise, livres, guitare, pneu et clé, électricité, appareil photo, randonnée, vêtements, ballons. Conserver intégralement les précédents sprites validés ; style de référence beta39. 
