# AIME — Mariage

AIME organise un mariage depuis une seule capsule : **AI + ME**.

Le socle reste local. Budget, tâches, décisions, invités et jour J fonctionnent sans compte et sans intelligence générative. Une rédaction facultative peut être demandée, une seule fois, après une case de consentement. Rien n’est réservé, payé, signé ou envoyé.

## Ce que l’on peut faire

- Lire le projet, le budget (prévu, engagé, payé, reste à payer, marge), l’organisation des 12 domaines, les décisions et la mémoire.
- Écrire une intention dans la capsule. Exemples : inviter 20 personnes de plus, réduire le budget de 3 000 €, imaginer un thème, décaler la cérémonie, noter une indisponibilité ou un plan B.
- Comparer une simulation sans toucher au mariage, puis la retenir, l’ajuster ou l’abandonner.
- Lire le cadran : Ensemble, Et si…, Jour J (horloge, lecture, trois couches prévu / simulé / réel, liste accessible).
- Créer un autre mariage depuis une phrase, avec trois scénarios. L’exemple Camille & Gabriel reste à part.
- Exporter et restaurer un JSON. La restauration remet le consentement IA à zéro.

## Lancer

```bash
npm install
npm run dev
```

Vérifier :

```bash
npm test
npm run typecheck
npm run build
```

Le serveur de développement écoute sur le port prévu par l’environnement. `startup.sh` le relance s’il est arrêté.

## Données

La mémoire du navigateur s’appelle `aime-mariage-v2`. Il n’y a pas de base mariage. Il n’y a pas de fichier `.env` : si une clé `XAI_API_KEY` est injectée par la plateforme, elle reste côté serveur.

Les photos de la galerie sont des visuels d’inspiration (Beaumier, French Wedding Style, French Wedding Venues). Elles ne montrent pas un domaine réel nommé dans le scénario. Les remplacer avant une publication publique.

## Agence

L’accessibilité se règle sans dossier médical, depuis Adapter. La page Accessibilité sépare une phrase choisie, un silence, et un acte. Le scénario du gîte ne calcule aucune part.

La vie civile est un dossier préparatoire sur `/vie-civile`. Les fiches Service-Public relues le 27 décembre 2026 sont F930 (28 octobre 2026), F835 (27 avril 2026) et F948 (27 janvier 2026). Une fiche de plus de dix-huit mois suspend la conclusion. Mairie, notaire et avocat ne sont pas connectés. Une note privée ne va pas au conjoint, au président, ni au journal partagé. Une contrainte refuse la médiation, sans l’écrire dans la flotte commune.

Prestataires et Finances montrent des profils fictifs, l’offre du fondateur identifiée comme telle, des échéanciers en centimes et un journal séparant les fonds des prestataires du chiffre d’affaires de la structure. Le sélecteur de rôle est une démonstration : il n’authentifie pas. Un encaissement réel est refusé. Un webhook peut être simulé, une seconde fois il est ignoré.

Aucun paiement, aucune déclaration, aucun e-mail. Les charges sociales ne sont pas calculées. Le module de dons ne délivre pas de reçu fiscal.

- [architecture.md](architecture.md) — moteur, graphe, flotte, dépendances
- [requirements.md](requirements.md) — périmètre et limites
- [AGENTS.project.md](AGENTS.project.md) — reprise pour un prochain agent
- [config.example.json](config.example.json) — ce qui est optionnel, sans secret
