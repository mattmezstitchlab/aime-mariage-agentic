# AIME — Planifier son mariage

AIME est un espace de planification de mariage qui relie la mémoire du projet, le budget, le plan d’action et les décisions. Cette première version se concentre sur les organisateurs de mariage : elle propose un tableau de bord concret, des exemples modifiables et des calculs visibles, sans automatiser de réservation ni d’engagement.

## Fonctionnalités de cette version

- Tableau de bord avec échéance, budget, tâches et décisions ouvertes.
- Suivi du budget par poste, avec montants prévus et engagés modifiables.
- Plan d’action avec tâches, responsables, dates et états.
- Journal des décisions avec contexte, options, statut et validation manuelle.
- Mémoire de projet éditable : organisateurs, date, lieu, invités, enveloppe et vision.
- Sauvegarde automatique dans le stockage local du navigateur.
- Interface française responsive.
- **Équipe AIME (flotte agentique)** : page `/agents` proposant quatre spécialistes déterministes (Budget, Planning, Décisions, Mémoire) et une coordination optionnelle par IA.

## Flotte agentique

La page « Équipe AIME » (`/agents`) présente quatre regards déterministes qui analysent le projet local sans appel externe :

- **Budget** : compare le prévisionnel à l’enveloppe et les montants engagés.
- **Planning** : remonte les tâches encore ouvertes.
- **Décisions** : liste les arbitrages encore à trancher.
- **Mémoire** : vérifie que les suggestions restent cohérentes avec la vision (notamment les besoins d’accessibilité).

Une coordination IA peut ensuite être demandée explicitement. Elle reçoit uniquement un résumé des constats des spécialistes et produit un résumé + jusqu’à trois prochaines actions. **Aucun changement n’est appliqué au projet.**

### Contrôles et limites IA

- Connexion requise + rôle administrateur côté serveur (`adminProcedure`).
- Autorisation explicite de l’utilisateur avant chaque envoi (case à cocher).
- Un seul appel LLM, sans réessai automatique, avec timeout de 25 s.
- Validation stricte de la réponse (schéma Zod) avant affichage.
- Les données du mariage restent dans le navigateur (`localStorage`). Elles ne sont pas synchronisées ni stockées côté serveur.
- L’assistant ne réserve, ne paie, ne signe et ne contacte aucun prestataire.
- L’offre d’assistance payante (tarifs, quotas, abonnement) n’est pas activée.

## Démarrer en local

### Prérequis

- Node.js compatible avec les versions de Vite et TypeScript du projet.
- pnpm 10.18.0 (version déclarée dans `package.json`).

### Installation et lancement

```bash
pnpm install
pnpm dev:static
```

Vite ouvre le site à l’adresse locale indiquée dans le terminal, sur le port 3000 par défaut.

Pour le serveur complet (authentification + route tRPC des agents) :

```bash
pnpm dev
```

### Vérifications

```bash
pnpm check
pnpm test
pnpm build:static
```

`pnpm check` valide les types TypeScript. `pnpm test` exécute les tests du projet (dont les spécialistes déterministes). `pnpm build:static` génère le site dans `dist/public`.

## Données et confidentialité

Les données de cette version sont des exemples stockés dans `localStorage` sous la clé `aime-wedding-v1`. Elles restent propres à ce navigateur et à cette origine. La base de données est utilisée uniquement pour l’authentification des utilisateurs ; les données du mariage ne sont pas synchronisées.

Ne saisissez pas de données personnelles ou sensibles dans la démo. La fonction « Partager » indique que le partage n’est pas encore activé.

## Structure du dépôt

```text
client/
  index.html            # Document HTML et métadonnées en français
  src/
    App.tsx             # Routes et structure React
    index.css           # Styles responsive AIME
    pages/Home.tsx      # Tableau de bord et vues du parcours mariage
    pages/AgentFleet.tsx # Page Équipe AIME (flotte agentique)
client/public/
  manus-routes.json     # Routes déclarées de l’application
  images/               # Visuels d’inspiration de la galerie (droits à clarifier)
server/
  weddingAgents.ts      # Spécialistes déterministes + coordinateur IA
  weddingAgentsRouter.ts # Route tRPC protégée (admin)
  weddingAgents.test.ts # Tests unitaires des spécialistes
README.md               # Documentation du projet
architecture.md        # Architecture et direction visuelle
requirements.md        # Périmètre produit de la première version
drizzle/                # Schéma utilisateurs (authentification)
```

## Limites connues

Cette version ne comprend pas de partage réellement collaboratif, d’import de devis, de notifications ni de connexion à des prestataires. Les postes de budget ne modifient pas automatiquement les décisions ou les tâches. Le statut d’une décision passe à « validée » après confirmation explicite de l’organisateur.

L’assistance IA est optionnelle, limitée aux comptes administrateurs, et ne modifie jamais le projet.

## Évolutions à valider

Les pistes de suite sont la collaboration avec des droits simples, l’export et la suppression maîtrisés, les sources associées aux montants et aux recommandations, et un parcours pilote testé auprès d’organisateurs de mariage. Ces éléments restent à valider avec les utilisateurs avant d’être présentés comme disponibles.

## Licence

Aucune licence de réutilisation n’est définie par ce README. Ajouter une licence au dépôt après décision des responsables du projet.

## Images d’inspiration

La galerie de démonstration utilise des visuels trouvés chez [Beaumier](https://www.beaumier.com/), [French Wedding Style](https://www.frenchweddingstyle.com/) et [French Wedding Venues](https://www.frenchweddingvenues.com/). Ils illustrent un style de lieu et ne représentent pas le Domaine des Tilleuls du scénario. Les droits de réutilisation pour une mise en ligne publique restent à vérifier ; remplacer ces visuels par des photos autorisées du lieu avant publication.
