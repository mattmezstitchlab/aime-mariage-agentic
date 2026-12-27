# Architecture & design — AIME

## Produit
AIME accompagne les organisateurs de mariage dans la transformation d’un brief en projet suivi. Une application React + TypeScript + Vite fournit les vues Projet, Budget, Organisation, Décisions, Mémoire et Équipe AIME. Le socle reste local-first : l’état édité se conserve dans localStorage. Le calcul du budget est déterministe.

## Direction fonctionnelle et modèle d’offre
Le socle AIME reste local-first : calculs budgétaires, suivi des échéances, cohérence des décisions et mémoire peuvent fonctionner sans appel génératif.

La flotte métier est implémentée :

- Quatre spécialistes déterministes (`server/weddingAgents.ts`) produisent des constats vérifiables à partir des données du projet (budget, tâches ouvertes, décisions à trancher, cohérence avec la mémoire / accessibilité).
- Une coordination générative optionnelle, déclenchée explicitement après connexion + rôle administrateur + autorisation de l’utilisateur, synthétise ces constats et propose jusqu’à trois actions. Un seul appel LLM sans réessai automatique. La réponse est validée (schéma Zod) avant affichage. Aucun changement n’est appliqué au projet.

Le modèle commercial envisagé est un abonnement d’assistance IA distinct du socle de planification. Ses bénéfices à expliquer concrètement sont : synthèse transversale budget/plan/décisions, détection de risques et de contradictions, suggestions de prochaines étapes adaptées à la mémoire du mariage, et préparation de décisions avec hypothèses visibles. Le montant, les quotas, le paiement et le checkout restent à définir et ne sont pas annoncés comme actifs.

La base de données est activée pour l’authentification (table `users`). Les données mariage de cette version demeurent dans le navigateur et ne sont pas synchronisées.

## Direction visuelle
La refonte suit la référence fournie : une page de détail claire, proche d’une fiche éditoriale immobilière, adaptée à un projet de mariage. Le site utilise une barre de navigation horizontale, une grande galerie à gauche, les repères du mariage à droite et des colonnes d’informations sous le hero.

**Principes :** priorité au projet visible, lecture rapide, typographie nette, données reliées au contexte, actions explicites. **Couleurs :** blanc, encre noire et gris clairs pour reprendre l’épure de la référence. Le sauge n’apparaît que comme repère discret d’avancement.

**Mise en page :** largeur généreuse et marges latérales, navigation ancrée en haut, composition galerie/détails asymétrique, section de repères sur quatre colonnes et blocs de suivi plus bas. Sur mobile, navigation horizontale défilante, galerie réduite à une grande photo et une seconde vignette, puis colonnes empilées.

**Éléments signature :** galerie en mosaïque, tags bordés, ligne de progression et statut de sauvegarde local visible. Les photos ouvrent une lightbox navigable au clavier et refermable avec Échap. Les confirmations de saisie sont courtes, le mouvement est limité et désactivé si l’utilisateur préfère le mouvement réduit.

**Typographie :** sans-serif pour données et navigation, serif utilisée ponctuellement dans les textes de mémoire. **Voix :** directe, chaleureuse et concrète. Le logotype combine une initiale manuscrite et AIME en petites capitales. **Couleur signature :** gris sauge en accent discret.

## Images
Les images du dossier `client/public/images/` viennent de résultats d’images trouvés chez Beaumier, French Wedding Style et French Wedding Venues. Elles sont des visuels d’inspiration ; elles ne montrent pas nécessairement le domaine fictif mentionné par les données d’exemple. Leur autorisation de réutilisation publique reste à clarifier avant publication.

## Stack et organisation
Le projet suit le starter React 19, TypeScript, Vite et Tailwind CSS. Sources UI sous `client/src`, navigation définie dans `client/src/App.tsx`. Les données d’exemple sont stockées dans le navigateur. La route tRPC `weddingAgents.run` (protégée par `adminProcedure`) sert la flotte agentique.
