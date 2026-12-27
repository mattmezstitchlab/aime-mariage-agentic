import { applyHypothesis, assess } from "./engine.ts";
import { civilOf } from "./civil.ts";
import type { Wedding } from "./types.ts";

export const ORIGIN = {
  science: {
    title: "Ce que l’article dit",
    citation: "Cann, R., Stoneking, M. et Wilson, A. Mitochondrial DNA and human evolution. Nature 325, 31–36 (1987).",
    url: "https://doi.org/10.1038/325031a0",
    statement:
      "L’article analyse l’ADN mitochondrial de 147 personnes, issues de cinq populations. Il postule qu’elles descendent d’une femme ayant vécu il y a environ 200 000 ans, probablement en Afrique. Les autres populations étudiées ont plusieurs origines, ce qui indique des colonisations répétées.",
  },
  vocabulary: {
    title: "Précision de vocabulaire, pas un résultat supplémentaire de l’article",
    statement:
      "On appelle parfois cette femme l’ancêtre commune mitochondriale : le plus récent point de rencontre des lignées maternelles des humains vivant aujourd’hui. Cette définition ne fait pas d’elle la première femme, ni la seule femme de son temps. D’autres lignées maternelles se sont interrompues. Des travaux postérieurs ont révisé la date. AIME ne retient pas un autre chiffre que celui de l’article cité.",
  },
  story: {
    title: "Récit",
    statement: "Le manifeste parle d’une origine commune comme d’une image. Cette image n’est pas une preuve, ni une morale, ni un droit.",
  },
} as const;

export type PrincipleLevel = "ethique" | "contractuel" | "legal";

export type Principle = {
  id: string;
  n: string;
  title: string;
  agent: string;
  definition: string;
  aim: string;
  rights: string;
  duties: string;
  example: string;
  risks: string;
  protection: string;
  steps: string;
  level: PrincipleLevel;
  source: string;
  url: string | null;
};

export const PRINCIPLES: Principle[] = [
  p("liberte", "01", "Liberté d’engagement", "liberte", "ethique", "Chacun entre dans un lien parce qu’il le décide.", "Rendre le choix visible avant l’engagement.", "Aucun texte d’AIME n’oblige à s’unir.", "Ne pas présenter un modèle comme déjà accepté.", "Deux personnes ouvrent un espace commun, ou n’en ouvrent pas.", "Un bouton qui engage à la place de quelqu’un.", "Le lien se crée par une action explicite.", "Rester au brouillon tant que les deux parties n’ont pas relu.", "Principe de la charte. Pas une obligation légale créée par AIME.", null),
  p("consentement", "02", "Consentement libre et éclairé", "consentement", "legal", "Un engagement suppose un accord compréhensible.", "Empêcher un accord par défaut.", "Pour le mariage en France, la fiche Service-Public rappelle un consentement libre. Les articles cités sont ceux de la fiche, pas une nouvelle loi.", "Dire ce qui est encore manquant avant un oui.", "Une case déjà cochée n’est pas un consentement.", "Confondre le silence et l’accord.", "Le consentement génératif reste séparé, et révocable.", "Relire la fiche F930 avant d’en tirer une conséquence.", "Service-Public, Mariage en France, vérifiée le 28 octobre 2026.", "https://www.service-public.fr/particuliers/vosdroits/F930"),
  p("dignite", "03", "Respect de la dignité humaine", "dignite", "legal", "Aucune personne n’est un moyen.", "Interdire à un agent de juger la moralité de quelqu’un.", "La Déclaration universelle, article 1, énonce l’égale dignité. Le texte se lit à la source.", "Ne pas classer les personnes.", "Un agent décrit un document, pas une personne.", "Un score de moralité.", "Aucun score de ce genre n’existe.", "Orienter vers un humain si une personne est en danger.", "Nations unies, Déclaration universelle des droits de l’homme, article 1.", "https://www.un.org/fr/about-us/universal-declaration-of-human-rights"),
  p("transparence", "04", "Transparence des engagements", "transparence", "ethique", "Un engagement se résume avant d’être accepté.", "Montrer l’objet, la durée et la sortie.", "La transparence de la charte n’est pas une obligation de tout publier.", "Écrire le résumé dans un langage courant.", "Le comparateur dit ce qui a changé d’une version à l’autre.", "Cacher une clause de sortie.", "Le résumé précède le statut « accepté ».", "Compléter les champs vides, qui restent visibles.", "Principe de la charte.", null),
  p("equite", "05", "Équité des contributions", "equite", "ethique", "Une contribution se nomme. Elle ne se devine pas.", "Repérer un déséquilibre chiffré quand les montants existent.", "Pas de règle légale inventée sur le juste partage.", "Ne pas inventer la part de chacun.", "Si un seul montant est saisi, l’écart n’est pas calculé.", "Présenter une estimation comme un dû.", "Dire ce qui manque.", "Demander les deux contributions avant de comparer.", "Principe de la charte.", null),
  p("confidentialite", "06", "Protection des données personnelles", "confidentialite", "legal", "Le privé reste privé.", "Empêcher le conjoint, le président et les agents de lire une note non partagée.", "Règlement (UE) 2016/679. Cette démonstration ne prétend pas être un registre de traitements.", "Ne pas copier une note privée dans le journal commun.", "Une consultation préparée par A n’apparaît pas chez B.", "Un accès du président « pour supervision ».", "La supervision ne reçoit que des comptes.", "Partager, ou ne pas partager. Révoquer ensuite.", "EUR-Lex, règlement (UE) 2016/679.", "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679"),
  p("contributions", "07", "Reconnaissance du travail et des talents", "contributions", "ethique", "Un travail nommé reste attribué à la personne qui le fait.", "Éviter qu’une contribution disparaisse dans le lien.", "La Déclaration universelle, article 23, concerne le travail. AIME n’en fait pas un bulletin de paie.", "Noter la contribution comme un fait saisi, pas comme une valeur morale.", "« Studio Nord a apporté les visuels » reste une phrase, pas un prix.", "Attribuer le travail du fondateur par privilège.", "Aucune prime automatique.", "Laisser la ligne vide plutôt que l’inventer.", "Nations unies, Déclaration universelle, article 23.", "https://www.un.org/fr/about-us/universal-declaration-of-human-rights"),
  p("prevention", "08", "Prévention des conflits", "prevention", "ethique", "Un écart chiffré se montre avant la rupture.", "Calculer ce qui peut l’être, et taire le reste.", "La prévention n’est pas une médiation imposée.", "Ne jamais conseiller de rester dans un lien dangereux.", "Une baisse d’enveloppe se lit en euros, comme une hypothèse.", "Une prévision présentée comme certaine.", "Chaque scénario dit ses hypothèses et ses manques.", "Laisser la décision à un humain.", "Principe de la charte. La médiation n’est jamais imposée.", null),
  p("solidarite", "09", "Solidarité et protection des personnes vulnérables", "solidarite", "ethique", "La vulnérabilité se protège. Elle ne se mesure pas ici.", "Ne pas classer quelqu’un comme vulnérable sans qu’il l’ait dit, dans son espace.", "Aucun article n’est cité au-delà de ce qui est vérifié.", "Ne pas ouvrir le dossier privé pour « aider ».", "Si une contrainte est signalée, elle reste dans l’espace de la personne.", "Une alerte envoyée au conjoint.", "Aucune notification.", "Orienter seulement la personne concernée.", "Principe de la charte.", null),
  p("autonomie", "10", "Liberté de quitter une relation", "autonomie", "ethique", "Sortir d’un lien ne doit pas effacer les personnes.", "Garder les capsules quand le lien se termine.", "Quitter un lien dans l’outil n’est pas un divorce, ni une rupture de contrat.", "Écrire la condition de sortie avant l’entrée.", "Terminer un partenariat fictif laisse les deux noms en place.", "Supprimer l’identité de celui qui part.", "Le lien passe à « terminé ». Les capsules restent.", "Un professionnel reste nécessaire pour un acte.", "Principe de la charte.", null),
  p("transmission", "11", "Continuité et transmission intergénérationnelle", "transmission", "ethique", "Transmettre, c’est nommer ce qui continue. Pas rédiger un testament.", "Refuser un acte à cause de mort.", "La succession se prépare avec un notaire. AIME ne le contacte pas.", "Ne pas inventer d’héritier.", "Aucun enfant n’est supposé s’il n’est pas saisi.", "Une clause successorale générée.", "Le document reste un brouillon de rendez-vous.", "Écrire « non saisi » quand l’information manque.", "Renvoi vers le notaire. Aucun article nouveau.", null),
  p("gouvernance", "12", "Responsabilité collective et gouvernance humaine", "gouvernance", "ethique", "Un humain répond des accès. Les agents n’ont pas de mandat.", "Le président coordonne les accès, pas les secrets.", "Matthieu Lecointre est le fondateur nommé. Cela ne lui ouvre aucun dossier privé.", "Séparer la supervision et la confidence.", "Les indicateurs sont des nombres. Les notes n’y sont pas.", "Une délégation qui se recopie toute seule.", "Une délégation est explicite, et révocable. Le président ne s’auto-approuve pas.", "Vérifier l’acteur avant une action sensible.", "Règle déjà testée dans le contrôle interne.", null),
  p("volonte", "13", "Continuité de la volonté et dignité humaine", "volonte", "ethique", "Perdre la parole, l’écriture ou la mobilité ne retire pas la volonté.", "Permettre d’exprimer un choix autrement, sans le déduire.", "La Convention relative aux droits des personnes handicapées, adoptée le 13 décembre 2006, se lit à la source. Aucun article n’est appliqué ici.", "Ne pas transformer un silence en accord.", "Une phrase choisie reste une phrase. Elle n’est pas une signature.", "Prendre un regard ou un souffle pour un oui.", "L’action doit être explicite. Le dispositif expérimental est nommé comme simulation.", "Changer de mode à tout moment. Demander une aide indépendante, qui n’est pas contactée depuis ici.", "OHCHR, Convention relative aux droits des personnes handicapées.", "https://www.ohchr.org/fr/instruments-mechanisms/instruments/convention-relative-aux-droits-des-personnes-handicapees"),
];

function p(
  id: string,
  n: string,
  title: string,
  agent: string,
  level: PrincipleLevel,
  definition: string,
  aim: string,
  rights: string,
  duties: string,
  example: string,
  risks: string,
  protection: string,
  steps: string,
  source: string,
  url: string | null,
): Principle {
  return { id, n, title, agent, level, definition, aim, rights, duties, example, risks, protection, steps, source, url };
}

export type BondKind = "mariage" | "union" | "famille" | "parentalite" | "artistique" | "prestation" | "association" | "partenariat" | "pme" | "collectif" | "transmission";

export type Bond = {
  id: string;
  kind: BondKind;
  metaphor: boolean;
  object: string;
  participants: { id: string; name: string }[];
  duration: string;
  contributions: string[];
  responsibilities: string[];
  commitments: string[];
  permissions: { who: string; key: string; granted: boolean }[];
  milestones: { label: string; due: string }[];
  changeTerms: string;
  exitTerms: string;
  dispute: string;
  documents: string[];
  versions: { version: number; summary: string }[];
  ended: boolean;
};

export type DocStatus = "brouillon" | "a_completer" | "a_examiner" | "accepte" | "termine" | "conteste" | "archive";
export type BlockedStatus = "examine" | "signe" | "en_vigueur";

export type WorkDoc = {
  id: string;
  template: string;
  version: number;
  parties: string[];
  object: string;
  obligations: string;
  duration: string;
  money: string;
  exit: string;
  contest: string;
  status: DocStatus;
  history: { version: number; note: string }[];
};

export const TEMPLATES = [
  ["charte", "Charte des membres LE MONDE AIME"],
  ["adhesion", "Convention d’adhésion"],
  ["collaboration", "Convention de collaboration"],
  ["prestation", "Contrat de prestation"],
  ["partenariat", "Convention de partenariat"],
  ["contribution", "Convention de contribution"],
  ["confidentialite", "Engagement de confidentialité"],
  ["partage", "Accord de partage des données"],
  ["notaire", "Préparation d’un rendez-vous notarial"],
  ["avocat", "Préparation d’une consultation juridique"],
] as const;

export function blankBond(kind: BondKind, object: string, participants: Bond["participants"], metaphor = false): Bond {
  return {
    id: `lien-${kind}-${participants.map((item) => item.id).join("-")}`,
    kind,
    metaphor,
    object,
    participants,
    duration: "",
    contributions: [],
    responsibilities: [],
    commitments: [],
    permissions: [],
    milestones: [],
    changeTerms: "Toute modification exige une nouvelle version, relue par les participants.",
    exitTerms: "Chacun peut demander la fin du lien. Les capsules restent.",
    dispute: "Aucun différend n’est tranché par un agent. Pas de médiation imposée.",
    documents: [],
    versions: [{ version: 1, summary: "Ouverture du lien. Rien n’est signé." }],
    ended: false,
  };
}

export function endBond(bond: Bond): Bond {
  return { ...bond, ended: true, versions: [...bond.versions, { version: bond.versions.length + 1, summary: "Lien terminé dans l’outil. Les identités restent." }] };
}

export function draftOf(template: (typeof TEMPLATES)[number][0], parties: string[]): WorkDoc {
  const title = TEMPLATES.find((item) => item[0] === template)?.[1] ?? template;
  return {
    id: `doc-${template}`,
    template: title,
    version: 1,
    parties,
    object: "",
    obligations: "",
    duration: "",
    money: "Aucun montant.",
    exit: "La sortie se prévoit avant l’acceptation.",
    contest: "Une contestation se note. Elle ne saisit aucun tribunal.",
    status: "brouillon",
    history: [{ version: 1, note: "Brouillon créé. Aucun professionnel ne l’a vu." }],
  };
}

export function revise(doc: WorkDoc, note: string): WorkDoc {
  const version = doc.version + 1;
  return { ...doc, version, status: doc.status === "brouillon" ? "a_completer" : doc.status, history: [...doc.history, { version, note }] };
}

export function acceptDraft(doc: WorkDoc): { doc: WorkDoc; blocked: string | null } {
  if (!doc.object.trim()) return { doc, blocked: "L’objet est vide. Le résumé ne peut pas précéder un texte absent." };
  return { doc: { ...doc, status: "accepte", history: [...doc.history, { version: doc.version, note: "Accepté dans l’outil seulement." }] }, blocked: null };
}

export function officialStatus(status: BlockedStatus): { allowed: false; reason: string } {
  const label = status === "examine" ? "Examiné par un professionnel" : status === "signe" ? "Signé" : "En vigueur";
  return { allowed: false, reason: `${label} n’est pas disponible. Aucun notaire, avocat ou autorité n’est connecté. Une acceptation dans AIME ne les remplace pas.` };
}

export function explainChange(doc: WorkDoc): string {
  if (doc.history.length < 2) return "Première version. Il n’y a pas encore de modification à expliquer.";
  const last = doc.history[doc.history.length - 1];
  const before = doc.history[doc.history.length - 2];
  return `De la version ${before.version} à la version ${last.version} : ${last.note} Cela n’est ni une signature ni une entrée en vigueur.`;
}

export function completeness(doc: WorkDoc): { done: number; total: number; missing: string[] } {
  const fields = [
    ["objet", doc.object],
    ["parties", doc.parties.join(", ")],
    ["obligations", doc.obligations],
    ["durée", doc.duration],
    ["sortie", doc.exit],
  ] as const;
  const missing = fields.filter(([, value]) => !value.trim()).map(([label]) => label);
  return { done: fields.length - missing.length, total: fields.length, missing };
}

export type Forecast = {
  id: string;
  title: string;
  now: string;
  event: string;
  consequences: string;
  hypotheses: string[];
  missing: string[];
  concerned: string[];
  solutions: string[];
  professionals: string[];
  human: string[];
  certain: false;
};

export function foresee(wedding: Wedding, id: string, flags?: { violence?: boolean }): Forecast {
  const report = assess(wedding);
  const base = {
    id,
    certain: false as const,
    hypotheses: ["Les chiffres déjà saisis dans ce mariage. Rien n’est projeté au-delà."],
    missing: [] as string[],
    concerned: ["Les personnes nommées dans le lien."],
    professionals: ["Aucun professionnel n’est contacté."],
    human: ["La suite appartient aux personnes concernées."],
  };
  if (id === "budget") {
    const next = assess(applyHypothesis(wedding, { type: "budget", delta: -3000 }));
    return { ...base, title: "Dépassement ou baisse d’enveloppe", now: `Marge actuelle ${report.margin} €.`, event: "Hypothèse : l’enveloppe baisse de 3 000 €.", consequences: `La marge passerait à ${next.margin} €. Ce n’est pas une prévision certaine.`, solutions: [report.over ? "L’enveloppe est déjà dépassée." : "Aucun dépassement sur les chiffres actuels."] };
  }
  if (id === "prestataire") {
    return { ...base, title: "Défaillance d’un prestataire", now: `${wedding.vendors.length} postes suivis.`, event: "Un prestataire devient indisponible.", consequences: "Le poste redevient à pourvoir. Aucune réservation de remplacement n’est faite.", missing: ["Lequel, et si un acompte a réellement été versé."], solutions: ["Chercher une alternative. Ne pas écrire au prestataire depuis ici."] };
  }
  if (id === "separation" || id === "partenariat") {
    const danger = flags?.violence === true;
    return {
      ...base,
      title: id === "separation" ? "Séparation" : "Rupture d’un partenariat",
      now: "Les capsules restent distinctes.",
      event: danger ? "Une contrainte est indiquée." : "Le lien pourrait s’arrêter.",
      consequences: danger ? "Aucune conséquence n’est calculée sur la personne." : "Le lien peut être marqué terminé. Les identités restent.",
      solutions: danger ? ["Ne pas proposer de maintenir le lien.", "Ne pas proposer de médiation."] : ["Écrire la sortie. Ne pas l’imposer."],
      human: danger ? ["Seul un professionnel choisi par la personne peut être saisi. Il ne l’est pas ici."] : base.human,
    };
  }
  if (id === "enfants" || id === "logement" || id === "revenus" || id === "transmission" || id === "ressource") {
    return {
      ...base,
      title: id,
      now: "Donnée non saisie.",
      event: "Scénario demandé.",
      consequences: "Rien n’est chiffré, parce que la donnée n’existe pas.",
      missing: ["La donnée de départ. AIME ne la suppose pas."],
      solutions: ["Compléter, ou laisser le scénario sans chiffre."],
    };
  }
  return { ...base, title: id, now: "Situation lue dans ce mariage seulement.", event: "Changement envisagé.", consequences: "Hypothèse, pas certitude.", solutions: ["Montrer l’écart. Ne pas décider."] };
}

export function supervision(wedding: Wedding) {
  const civil = civilOf(wedding);
  return {
    founder: "Matthieu Lecointre",
    association: "LE MONDE AIME",
    domain: "lemondeaime.com",
    privateVisible: false,
    privateCountHidden: true,
    leaked: 0,
    piecesOpen: civil.pieces.filter((piece) => piece.status === "manquant").length,
    consultsVisible: 0,
  };
}

export function supervisionText(wedding: Wedding): string {
  const view = supervision(wedding);
  const civil = civilOf(wedding);
  const blob = JSON.stringify(view);
  const leaked = [...civil.a.notes, ...civil.b.notes].some((note) => blob.includes(note));
  return leaked ? "fuite" : `Supervision agrégée. Pièces manquantes : ${view.piecesOpen}. Aucune note privée.`;
}
