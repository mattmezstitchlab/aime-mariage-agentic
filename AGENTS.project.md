# Reprise — AIME Mariage

Lire ce fichier avant de modifier le produit. Ne pas remplacer `/workspace/AGENTS.md` : il décrit l’environnement de construction, pas le mariage.

## Ordre de lecture

1. `src/lib/wedding/types.ts` — forme unique d’un mariage et de la bibliothèque v2.
2. `src/lib/wedding/engine.ts` — calculs, graphe, simulations, intentions, genèse, propositions locales.
3. `src/lib/wedding/engine.test.ts` — les scénarios qui ne doivent pas régresser.
4. `src/components/aime/Frame.tsx` — capsule, navigation, adoption d’une simulation.
5. `src/lib/wedding/compose.functions.ts` — seul appel génératif.

## Règles

- Le fond reste blanc. Pas de second système visuel. Les couleurs de la rosace n’habillent pas les pages.
- Ne pas imposer de compte. La démonstration reste ouverte. Les actions sensibles passent par `authorizeDemo` : un sélecteur de rôle n’authentifie pas, et le canal `live` est refusé.
- `simulate` et `applyHypothesis` ne doivent pas muter l’argument.
- Ne jamais lire `XAI_API_KEY` dans un composant. Ne pas appeler le modèle sans `consent: true` venu d’un clic.
- Les montants d’agence sont des entiers en centimes (`src/lib/wedding/money.ts`). 0 % ne crée aucune transaction. La dernière échéance absorbe l’arrondi.
- Ne jamais inventer un professionnel réel, un taux social, un reçu fiscal ou un paiement.
- Les tests se lancent avec `npm test`. Le fichier d’agence est `src/lib/wedding/agency.test.ts`.
- Un nouveau domaine se ajoute à `DOMAIN_IDS`, à `DEPS`, à l’icône, et à un spécialiste.
- Les tests moteur se lancent avec `node --experimental-strip-types --test src/lib/wedding/engine.test.ts`.
- Les photos de `public/images/` sont des inspirations. Ne pas prétendre qu’elles appartiennent au projet.

## Décisions déjà prises

- Les agents de `ops.ts` sont la flotte. Ne pas réintroduire un formulaire de titulaire. `wedding.roles` est une archive, pas un interrupteur.
- Stripe Connect en charge directe pour un prestataire qui facture lui-même. Charge de destination si la structure vend une prestation globale. Salaire à part. Revolut Business ne prend pas, à cette date, les associations sans but lucratif. Jamais le Revolut Pro personnel.
- L’import JSON efface le consentement.
- Le cadran n’est pas dans la barre principale.
- `AGENTS.md` (contrat du bac à sable) reste intact ; ce fichier est la consigne produit.
