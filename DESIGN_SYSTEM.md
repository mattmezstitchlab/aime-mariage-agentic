# AIME® — Agentic Design System

Fondations de l’interface. Le reste de l’application n’est pas encore basculé, hors la page Équipe et la page Vie civile.

## Direction

Fond blanc, encre noire, traits fins, cercles. Pas de cadran plein, pas de dégradé de bouton, pas d’emoji.

Outfit pour l’interface du système et les pictogrammes d’équipe. Georgia pour les titres éditoriaux de ces pages. Les autres pages gardent DM Sans et Playfair jusqu’à une validation visuelle.

Couleurs, seulement en filet : Architecture `#61E9C8`, Intelligente `#50BFFF`, Mémoire `#B5A2FF`, Ensemble `#F68BC9`.

## Registre

`src/lib/design/glyphs.ts` dessine chaque spécialité. `AgentIcon` ajoute la couronne d’état. L’identifiant d’un agent est celui de `OPS` dans `src/lib/wedding/ops.ts`. Deux dessins, `artisanat` et `beaute`, n’ont pas d’agent et n’en préparent pas : ils tiennent deux places du cadran Métiers de `/design-system`.

Un agent nouveau, civil ou autre, entre dans `OPS`, reçoit une fonction de lecture, et un pictogramme du même nom. Le test refuse un agent sans dessin.

Les états se distinguent par le trait : tirets, double cercle, arc, coche, barre, pointillés. La couleur ne porte pas seule l’information. Aucune animation ne simule une activité.

Tailles : 16, 24, 32, 48, 64, 96.

## Page

Le bouton Adapter et les phrases de communication font partie du système. Ils restent noirs sur blanc. Aucune conformité n’est affichée comme obtenue.

## Vie civile

Les douze agents civils sont dans le même registre. Leurs limites sont dans `src/lib/wedding/civil.ts`. Une demande privée n’entre pas dans le journal commun.
