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

## Flotte opérationnelle

Les spécialités ne sont pas des postes à pourvoir. `src/lib/wedding/ops.ts` est le registre : chaque agent a une fonction de lecture du mariage. Les anciennes nominations restent dans `wedding.roles`, sans activer ni éteindre un agent.

Le signe de chaque agent est `AgentIcon`. Le dessin est dans `glyphs.ts`, l’état vient du calcul. `/design-system` est le laboratoire. Ne pas réintroduire de traits radiaux génériques.

## Vie civile

`civil.ts` prépare les pièces, indique un régime depuis les fiches datées, et tient deux mémoires. Une note privée ne passe pas par le journal. Le conjoint, le président et les agents ne la lisent pas, sauf partage explicite et révocable.

## Inclusion

`inclusion.ts` sépare le réglage d’affichage, la phrase explicite, l’intention et l’acte. `choiceFrom` refuse le silence. `foyer` ne renvoie aucune part. Les préférences restent hors de l’archive du mariage.

Le nom du produit est AIME Union. Les archives restent sous la clé locale déjà utilisée. `trust.ts` qualifie une information et refuse « vérifié » sans preuve. Six agents d’intégrité comptent, citent ou recalculent. Ils ne certifient pas leur propre texte.

`foundation.ts` décrit un lien (objet, participants, sortie, versions) sans ouvrir d’autre produit que le mariage. Le partenariat entre deux ateliers est une image, marquée comme telle.

`foresee` ne présente pas une hypothèse comme une certitude. `officialStatus` refuse signé, examiné et en vigueur.

Les états affichés viennent du calcul : disponible, en veille, mobilisé, en analyse, mission en cours, information manquante, proposition disponible, validation attendue, mission terminée, bloqué, désactivé, non implémenté. GUSO, paie officielle, relances et rapprochement bancaire restent externes ou non implémentés.

`rehearse` enchaîne douze événements. `rehearseMany` répète sur des copies isolées. Les comptes du test sont mesurés, pas estimés.

## Génératif

`src/lib/wedding/compose.functions.ts` est une fonction serveur. Elle ne part que si `consent === true` est envoyé par l’action explicite. Un seul appel, timeout 20 s, pas de retry. La réponse JSON est validée. Sans clé, sans réseau ou si la réponse est invalide, la proposition `deterministicCreation` est renvoyée. La clé n’est jamais lue dans le navigateur.

## Données

`Wedding` dans `src/lib/wedding/types.ts`. Démonstration : `seed.ts` (Camille & Gabriel, 19 septembre 2027, Domaine des Tilleuls). Nouveau mariage : `genesis` + `weddingFromScenario`, identifiant distinct.

Export / import JSON. L’import refuse une archive qui n’est pas en version 2 et force `consent: false`.

## Navigation

Projet, Budget, Organisation, Prestataires, Finances, Décisions, Mémoire, Équipe AIME, Vie civile. Le cadran est une route `/cadran`, hors de la barre. Manifeste, Pacte, Confiance, Accessibilité et le système de signes sont au pied de page.

La page Prestataires liste les participations suggérées par la flotte. Valider passe le statut à confirmé (et retient le nom proposé s’il n’y en avait pas). Refuser note le non : une option devient indisponible, un poste encore vide le reste. Aucun message n’est envoyé.

## Agence

`src/lib/wedding/fleet.ts` enregistre encore le catalogue associatif à trois pôles (gouvernance, mariage, administratif), affiché par l’agence. Ce n’est pas le registre exécutable : celui-ci est `ops.ts`. Chacun des agents de `fleet.ts` a une mission, des entrées, des sorties, un périmètre, une autorisation, un déclencheur, des dépendances et un niveau : automatique, délégué ou validation humaine. L’historique visible est celui de la mission.

`src/lib/wedding/money.ts` calcule les échéanciers en centimes. Un acompte de 0 % ne crée aucune ligne. La dernière échéance absorbe l’arrondi. Une date déplace les échéances ouvertes. Un prix déjà contractualisé ne change qu’avec un avenant, et jamais sous le montant déjà encaissé. `applyWebhook` ignore une clé déjà vue. Un fournisseur arrêté ou un arrêt d’urgence n’écrit rien.

`src/lib/wedding/access.ts` est la matrice. `access.functions.ts` la vérifie côté serveur. Le canal `live` est refusé. Le président ne peut pas approuver la paie de Matt Mez Sax. Les mariés ne voient pas un autre mariage. Le prestataire de démonstration est l’Atelier des saisons, pas les autres profils.

Trois modèles d’argent, non mélangés :

- A. Prestataire indépendant : Stripe Connect, charge directe sur son compte après onboarding hébergé. Les fonds encaissés pour lui sont au compte 467 dans l’export, pas en chiffre d’affaires.
- B. Structure qui vend sa prestation : charge de destination, la structure est marchande.
- C. Salaire : circuit séparé. Net et cotisations non calculés. GUSO non préparé tant que l’employeur n’est pas confirmé éligible.

Revolut Business, page d’aide officielle consultée, liste l’association sans but lucratif parmi les formes non prises en charge. Le Revolut Pro personnel est exclu. La trésorerie de l’association demande un compte professionnel réellement éligible. Pennylane : l’export reprend Date, Numéro de compte, Débit, Crédit, Libellé, pour un mapping. Ce n’est pas un FEC.

Le contrôle du jour prépare les relances J-30, J-15, J-7, J-3, jour J, J+3, J+7 et les interrompt si le dossier est arrêté, contesté, ou l’échéance déjà reçue. Rien n’est envoyé.

## Ce qui n’est pas branché

Pas de météo live, pas de paiement réel, pas de e-mail, pas de signature, pas de prestataire réel, pas de déclaration sociale, pas de reçu fiscal. Stripe, Revolut et Pennylane ne sont pas connectés : il manque les contrats, les identifiants et, pour l’association, un compte éligible. Les montants « tente » ou « menu simplifié » restent des hypothèses affichées comme telles.
