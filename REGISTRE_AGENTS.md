# Registre des agents

La liste exécutable est `OPS` dans `src/lib/wedding/ops.ts`. Le dessin est `GLYPHS` dans `src/lib/design/glyphs.ts`. Un agent sans pictogramme fait échouer le test.

Pôles : coordinateurs (quatre), direction (quatre), métier (vingt et un), administration (seize), vie civile (douze), protection (treize, un par principe du pacte), intégrité (six), inclusion (quatorze). Quatre-vingt-dix agents. `auditFleet` compte 63 lectures exécutables, 19 partielles, 8 externes, et zéro action générative automatique. Ce décompte n’est pas un taux d’autonomie.

Chaque entrée porte un identifiant, un objectif, des déclencheurs, une capacité (`executable`, `partiel` ou `externe`), une autonomie et une limite.

Les agents dont la capacité est `externe` sont relances, rapprochement, rh, spectacle, guso, paie, notariat et assistance. Ils préparent ou refusent. Ils n’envoient rien. L’administration de mairie est `partiel`, pas `externe`.

Les agents de protection mutualisent le privé avec `civil.ts` et la supervision avec `foundation.ts`. Ils ne recopient pas ces règles.

`artisanat` et `beaute` ne sont pas des agents et n’en préparent pas. Ce sont deux dessins de la planche Métiers du système de signes (clé, ciseaux), utilisés seulement par `/design-system`. Les retirer viderait deux places de ce cadran. Ils ne figurent pas dans `OPS`.