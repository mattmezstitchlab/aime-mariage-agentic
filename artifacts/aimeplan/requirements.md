# Exigences produit — AIME

## Objectif
Une première application web en français pour les organisateurs de mariage. Elle relie le contexte du projet aux décisions à prendre et aux actions concrètes, dans un même espace compréhensible.

## Parcours
- Un tableau de bord présente les informations du mariage, l’avancement, les points à traiter et les prochaines échéances.
- Une mémoire opérationnelle rassemble contexte, notes et informations de référence.
- Le budget suit les postes prévus et engagés. Les hypothèses et totaux sont visibles.
- Le plan d’action suit les tâches, responsables, échéances et états.
- Les décisions enregistrent date, statut, contexte et options.
- L’utilisateur peut modifier les données de démonstration et retrouver l’état dans le même navigateur.

## Principes et limites
- L’interface et les exemples sont en français, responsive, utilisables au clavier.
- Les données sont des exemples modifiables, stockés localement dans le navigateur. Ce prototype ne partage pas les données entre personnes ou appareils.
- Les calculs sont déterministes. Les recommandations éventuelles ne réservent, ne paient, ne signent et n’envoient rien.
- Le socle métier (budget, échéances, cohérence des décisions et mémoire) doit rester exploitable localement sans appel IA.
- L’assistant IA est une option d’offre payante, déclenchée volontairement et présentée sans ambiguïté. Les procédures serveur (spécialistes déterministes + coordinateur optionnel) et leurs contrôles (connexion, rôle administrateur, autorisation explicite, validation de réponse) sont opérationnels. Aucune modification n’est appliquée au projet.
- Toute recommandation IA est une proposition traçable, avec contexte, hypothèses et validation humaine. Elle ne réserve, ne paie, ne signe et n’envoie rien.
- Aucun prix, abonnement, paiement ou checkout n’est lancé sans validation explicite. Le tarif et les limites d’usage restent à définir.
- La base Webdev est destinée à l’authentification ; les données mariage de cette première version demeurent dans le navigateur et ne sont pas synchronisées entre personnes ou appareils.
