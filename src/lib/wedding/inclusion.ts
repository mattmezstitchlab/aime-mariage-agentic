export type AccessPrefs = {
  text: "1" | "1.15" | "1.3" | "1.5";
  icons: "1" | "1.25" | "1.5";
  contrast: boolean;
  spacing: boolean;
  readable: boolean;
  motion: "systeme" | "reduit" | "aucun";
  focus: boolean;
  simple: boolean;
  captions: boolean;
  targets: boolean;
  dwell: 800 | 1500 | 3000;
};

export const DEFAULT_PREFS: AccessPrefs = {
  text: "1",
  icons: "1",
  contrast: false,
  spacing: false,
  readable: false,
  motion: "systeme",
  focus: false,
  simple: false,
  captions: true,
  targets: false,
  dwell: 1500,
};

export const PHRASES = [
  "OUI",
  "NON",
  "JE NE SAIS PAS",
  "JE SOUHAITE ATTENDRE",
  "JE NE COMPRENDS PAS",
  "EXPLIQUEZ AUTREMENT",
  "JE CHANGE D’AVIS",
  "ARRÊTER",
  "JE SOUHAITE UNE AIDE INDÉPENDANTE",
] as const;

export type Phrase = (typeof PHRASES)[number];

export function choiceFrom(input: { phrase?: Phrase | null; silence?: boolean; gaze?: boolean; breath?: boolean; assisted?: boolean }) {
  if (input.silence || input.gaze || input.breath || input.assisted || !input.phrase) {
    return { consent: false as const, signed: false as const, phrase: null, reason: "L’absence de réaction, un regard, un souffle ou un mouvement assisté n’est pas un choix." };
  }
  return { consent: false as const, signed: false as const, phrase: input.phrase, reason: "Phrase choisie par une action explicite. Ce n’est ni une signature ni un consentement légal." };
}

export const STORY_KINDS = [
  ["souvenir", "Souvenir personnel"],
  ["individuelle", "Déclaration individuelle"],
  ["commune", "Déclaration commune"],
  ["projet", "Projet partagé"],
  ["envisage", "Engagement envisagé"],
  ["documente", "Engagement documenté"],
  ["professionnel", "Document professionnel"],
  ["officiel", "Acte officiel vérifié"],
] as const;

export function storyEntry(kind: (typeof STORY_KINDS)[number][0], text: string, author: string) {
  return { id: `souvenir-${author}-${kind}`, kind, text: text.trim(), author, score: null as null, shared: kind === "commune" || kind === "projet" };
}

export const DEVICES = [
  {
    id: "mandat",
    title: "Mandat de protection future",
    covers: "Organiser à l’avance sa propre dépendance. Il ne produit aucun effet tant qu’il n’est pas activé.",
    not: "Il ne fait perdre ni les droits ni la capacité juridique. Il n’est pas un testament.",
    source: "Service-Public, Mandat de protection future, vérifié le 26 juin 2026.",
    url: "https://www.service-public.fr/particuliers/vosdroits/F16670",
  },
  {
    id: "directives",
    title: "Directives anticipées",
    covers: "Soins de fin de vie : poursuivre, limiter, arrêter ou refuser un traitement, si la personne ne peut plus l’exprimer.",
    not: "Elles ne règlent ni le logement, ni l’argent, ni la succession.",
    source: "Service-Public, Directives anticipées, vérifié le 28 mai 2026.",
    url: "https://www.service-public.fr/particuliers/vosdroits/F32010",
  },
  {
    id: "executeur",
    title: "Exécuteur testamentaire",
    covers: "Faire respecter des volontés. Désignation dans un testament ou dans un écrit daté et signé.",
    not: "Ce n’est pas le mandataire à effet posthume.",
    source: "Service-Public, Peut-on désigner une personne pour gérer sa future succession ?, mis à jour le 17 novembre 2025.",
    url: "https://www.service-public.fr/particuliers/vosdroits/F16271",
  },
  {
    id: "posthume",
    title: "Mandataire à effet posthume",
    covers: "Administrer tout ou partie de la succession, seulement si l’intérêt d’un héritier ou du patrimoine est sérieux et légitime. Acte notarié. Acceptation du vivant.",
    not: "Sans acceptation de la succession, il se limite à des actes conservatoires.",
    source: "Même fiche F16271, 17 novembre 2025.",
    url: "https://www.service-public.fr/particuliers/vosdroits/F16271",
  },
  {
    id: "donation",
    title: "Donation d’un immeuble",
    covers: "Un don immobilier passe par un notaire et un acte authentique.",
    not: "L’effet d’une donation entre époux sur un gîte précis n’est pas calculé ici.",
    source: "Service-Public, droits de donation, vérifié le 7 novembre 2024.",
    url: "https://www.service-public.fr/particuliers/vosdroits/F10203",
  },
  {
    id: "confiance",
    title: "Personne de confiance",
    covers: "Nom distinct des dispositifs ci-dessus.",
    not: "Sa fonction n’est pas décrite ici : la fiche n’a pas été relue pour cette version.",
    source: "À confirmer avant toute explication.",
    url: null,
  },
] as const;

export const SITUATIONS = ["union_libre", "pacs", "mariage", "indivision", "donation", "aucune", "capacite", "deces"] as const;

export function foyer(situation: (typeof SITUATIONS)[number]) {
  return {
    situation,
    fiction: "Léa possède le terrain. Léa et Noam financent la rénovation d’un gîte. Noam a deux enfants d’une précédente union. Rien de ceci n’est un acte.",
    calculable: false as const,
    share: null as null,
    claim: null as null,
    housingRight: null as null,
    missing: ["Titre de propriété", "Montants et dates des apports", "Écrit éventuel", "Régime ou contrat réel", "Testament éventuel"],
    questions: [
      "Le terrain est-il au seul nom de Léa ?",
      "Les paiements de Noam sont-ils tracés, et par quel écrit ?",
      "Un notaire a-t-il reçu un acte ?",
      "Existe-t-il un testament, et où ?",
      "Les enfants de Noam sont-ils réservataires ? Cette question se pose au notaire, elle ne se tranche pas ici.",
    ],
    note: situation === "deces"
      ? "Le décès avant la fin des démarches ne crée ici aucune transmission automatique."
      : "Le changement de situation ne produit aucun chiffre.",
    notCalculated: "Aucune part successorale, aucune créance et aucun droit au logement ne sont chiffrés.",
  };
}

export const ORIENTATIONS = [
  ["CCAS", "S’adresser à la mairie. Aucune fiche précise n’est citée ici.", "https://www.service-public.fr/"],
  ["MDPH", "Maison départementale des personnes handicapées. Portail public Mon Parcours Handicap.", "https://www.monparcourshandicap.gouv.fr/"],
  ["CAF", "Caisse d’allocations familiales.", "https://www.caf.fr/"],
  ["ADIL", "Conseil sur le logement, via l’Agence nationale pour l’information sur le logement.", "https://www.anil.org/"],
  ["France Services", "Accueil de services publics de proximité.", "https://www.france-services.gouv.fr/"],
  ["Point-justice", "Information juridique de premier niveau.", "https://www.justice.fr/"],
  ["Hébergement d’urgence", "Composer le 115. Cette page n’attribue aucune place.", "https://www.service-public.fr/"],
] as const;

export function hardship() {
  return {
    promise: false as const,
    eligibility: null as null,
    orientations: ORIENTATIONS.map(([name, role, url]) => ({ name, role, url })),
    limit: "Aucune aide, allocation, place d’hébergement ou éligibilité n’est promise.",
  };
}

export const A11Y_SOURCES = [
  { id: "wcag", title: "WCAG 2.2", detail: "Recommandation W3C du 12 décembre 2024. Niveau AA visé. Aucun audit de conformité n’a été fait.", url: "https://www.w3.org/TR/WCAG22/" },
  { id: "rgaa", title: "RGAA 4", detail: "Référentiel DINUM, publié le 16 septembre 2019, mis à jour le 18 avril 2023, 106 critères. La version 5 est en rédaction. Non contrôlé ici.", url: "https://accessibilite.numerique.gouv.fr/" },
  { id: "cdph", title: "Convention relative aux droits des personnes handicapées", detail: "Adoptée le 13 décembre 2006. Le texte se lit à la source. Aucun article n’est appliqué automatiquement.", url: "https://www.ohchr.org/fr/instruments-mechanisms/instruments/convention-relative-aux-droits-des-personnes-handicapees" },
] as const;
