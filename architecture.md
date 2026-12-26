# Architecture — AIME Mariage

## Produit

Application React (TanStack Start) en français. Direction visuelle héritée de l’atelier Manus : fond blanc, photographie, typographie éditoriale (DM Sans et Playfair), filets fins, boutons noirs arrondis. La capsule et la rosace apportent l’identité AIME (turquoise, bleu, lavande, rose) seulement pour les relations et les états.

Pas de compte. Pas de base pour les mariages. Une bibliothèque locale version 2 : plusieurs mariages isolés, un actif.

## Capsule

`AI` ouvre les quatre spécialistes. `+` ouvre l’orchestration et la simulation en cours, et mène au cadran. `ME` ouvre l’identité. Le champ d’intention appelle `parseIntent` : simulation, création, ou question. Aucun appel réseau à cette étape.

## Moteur

Cycle, journalisé dans `calcLog` : observer → comprendre → anticiper → simuler → coordonner → proposer → vérifier → mémoriser.

`src/lib/wedding/engine.ts`

- `assess` recalcule prévu, engagé, payé, reste à payer, marge, repas, places, alertes.
- `DEPS` relie les 12 domaines. `closeDeps` parcourt le graphe avec un ensemble visité : les cycles budget ↔ contrats s’arrêtent.
- `applyHypothesis` / `simulate` clonent le mariage. Le projet réel ne change qu’au clic « Retenir ».
- Hypothèses : invités (postes au couvert, tables proposées, tâche d’invitation), enveloppe, retard de cérémonie, prestataire indisponible, plan B météo.
- Les solutions comparent coût, temps, contrainte humaine et préférence. Les hypothèses et les manques sont affichés.
- `withMemory` écrit le journal et le dernier effet (avant → après).

## Flotte

Les spécialistes Budget, Planning, Décisions et Mémoire sont déterministes. Chacun déclare entrées, sorties, domaines, permissions et limites dans `SPECIALIST_META`. Ils coordonnent les 12 domaines ; ils ne les remplacent pas.

## Génératif

`src/lib/wedding/compose.functions.ts` est une fonction serveur. Elle ne part que si `consent === true` est envoyé par l’action explicite. Un seul appel, timeout 20 s, pas de retry. La réponse JSON est validée. Sans clé, sans réseau ou si la réponse est invalide, la proposition `deterministicCreation` est renvoyée. La clé n’est jamais lue dans le navigateur.

## Données

`Wedding` dans `src/lib/wedding/types.ts`. Démonstration : `seed.ts` (Camille & Gabriel, 19 septembre 2027, Domaine des Tilleuls). Nouveau mariage : `genesis` + `weddingFromScenario`, identifiant distinct.

Export / import JSON. L’import refuse une archive qui n’est pas en version 2 et force `consent: false`.

## Navigation

Projet, Budget, Organisation (les 12 domaines en second niveau), Décisions, Mémoire, Équipe AIME. Le cadran est une route `/cadran`, ouverte depuis le projet et la capsule, pour ne pas allonger la barre.

## Ce qui n’est pas branché

Pas de météo live, pas de paiement, pas de e-mail, pas de signature, pas de prestataire réel. Les montants « tente » ou « menu simplifié » sont des hypothèses affichées comme telles.
