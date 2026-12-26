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
- Ne pas introduire de compte ni de table mariage : la mémoire est `localStorage` (`aime-mariage-v2`).
- Ne jamais lire `XAI_API_KEY` dans un composant. Ne pas appeler le modèle sans `consent: true` venu d’un clic.
- `simulate` et `applyHypothesis` ne doivent pas muter l’argument.
- Un nouveau domaine se ajoute à `DOMAIN_IDS`, à `DEPS`, à l’icône, et à un spécialiste.
- Les tests moteur se lancent avec `node --experimental-strip-types --test src/lib/wedding/engine.test.ts`.
- Les photos de `public/images/` sont des inspirations. Ne pas prétendre qu’elles appartiennent au projet.

## Décisions déjà prises

- Quatre spécialistes déterministes coordinent les douze domaines. Ils ne sont pas douze agents bavards.
- La simulation est un clone. « Retenir » seulement écrit dans le mariage actif.
- L’import JSON efface le consentement.
- Le cadran n’est pas dans la barre principale.
- `AGENTS.md` (contrat du bac à sable) reste intact ; ce fichier est la consigne produit.
