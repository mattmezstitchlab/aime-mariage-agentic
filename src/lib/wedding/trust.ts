import { assess } from "./engine.ts";
import type { Vendor, Wedding } from "./types.ts";

type Auditable = { capability: string; autonomy: string };

export type Qual =
  | "verifie"
  | "declare"
  | "calcule"
  | "estime"
  | "simule"
  | "hypothese"
  | "en_developpement"
  | "non_connecte"
  | "principe_ethique"
  | "reference_juridique"
  | "vision";

export type Claim = {
  id: string;
  origin: string;
  producer: string;
  source: string | null;
  published: string | null;
  consulted: string;
  verified: string | null;
  scope: string;
  qual: Qual;
  limits: string;
  method: string | null;
  history: string[];
};

export function claim(input: Claim): Claim {
  if (input.qual === "verifie" && (!input.source || !input.verified)) {
    return { ...input, qual: "declare", limits: "Rétrogradé : aucune preuve identifiable. " + input.limits };
  }
  return input;
}

export const CLAIMS: Claim[] = [
  claim({
    id: "origine-1987",
    origin: "Publication",
    producer: "Cann, Stoneking, Wilson",
    source: "https://doi.org/10.1038/325031a0",
    published: "1987",
    consulted: "2026-12-27",
    verified: "2026-12-27",
    scope: "Résumé de l’article. Pas les pratiques sociales de la personne postulée.",
    qual: "verifie",
    limits: "La date a été révisée depuis. AIME ne retient pas un autre chiffre.",
    method: "Lecture du résumé publié, pas une nouvelle mesure.",
    history: ["Cité dans le manifeste, séparé du récit."],
  }),
  claim({
    id: "recit",
    origin: "Manifeste",
    producer: "LE MONDE AIME",
    source: null,
    published: null,
    consulted: "2026-12-27",
    verified: null,
    scope: "Récit fondateur.",
    qual: "vision",
    limits: "Ni preuve, ni morale, ni droit.",
    method: null,
    history: [],
  }),
  claim({
    id: "pacte",
    origin: "Charte",
    producer: "Pacte AIME",
    source: null,
    published: null,
    consulted: "2026-12-27",
    verified: null,
    scope: "Principes. Le mariage civil reste celui du droit français, lu à la source.",
    qual: "principe_ethique",
    limits: "Le pacte n’est pas une garantie juridique.",
    method: null,
    history: [],
  }),
];

export const UNION_KINDS = [
  ["mariage", "Mariage", "experience"],
  ["personnes", "Personnes", "en_developpement"],
  ["famille", "Famille", "en_developpement"],
  ["artistes", "Artistes", "en_developpement"],
  ["prestataires", "Prestataires", "en_developpement"],
  ["entrepreneurs", "Entrepreneurs", "en_developpement"],
  ["pme", "PME", "en_developpement"],
  ["entreprises", "Entreprises", "en_developpement"],
  ["associations", "Associations", "en_developpement"],
  ["collectivites", "Collectivités", "en_developpement"],
  ["generations", "Générations", "en_developpement"],
] as const;

export const COGNITION = [
  ["observer", "Observer", true],
  ["comprendre", "Comprendre", true],
  ["rechercher", "Rechercher", false],
  ["relier", "Relier", true],
  ["analyser", "Analyser", true],
  ["anticiper", "Anticiper", true],
  ["simuler", "Simuler", true],
  ["proposer", "Proposer", true],
  ["creer", "Créer", false],
  ["organiser", "Organiser", true],
  ["verifier", "Vérifier", true],
  ["memoriser", "Mémoriser", true],
] as const;

export function auditFleet(agents: Auditable[]) {
  const registered = agents.length;
  const deterministic = agents.filter((agent) => agent.capability === "executable").length;
  const partial = agents.filter((agent) => agent.capability === "partiel").length;
  const external = agents.filter((agent) => agent.capability === "externe").length;
  return {
    registered,
    deterministic,
    partial,
    external,
    generative: 0,
    human: agents.filter((agent) => agent.autonomy === "humain").length,
  };
}

export function vendorTruth(vendor: Vendor) {
  const founder = /mez|lecointre|fondateur/i.test(vendor.name + vendor.role);
  return {
    identity: "declaree" as const,
    verified: false,
    availability: "declaree" as const,
    participation: vendor.suggestion ? "suggeree" : "aucune",
    contract: "aucun" as const,
    conflict: founder ? "Offre du fondateur, identifiée, non priorisée." : null,
  };
}

export function explain(item: Claim): string[] {
  return [
    `D’où : ${item.origin}.`,
    `Qui : ${item.producer}.`,
    `Comment : ${item.method ?? "Pas de calcul."}`,
    `Vérifié : ${item.verified ?? "pas vérifié"}.`,
    `Limites : ${item.limits}`,
    `À confirmer : ${item.qual === "verifie" ? "la lecture de la source, pas une certification." : "tout ce qui dépasse cette qualification."}`,
  ];
}

export function checkMargin(wedding: Wedding): { ok: boolean; detail: string } {
  const report = assess(wedding);
  const expected = wedding.budgetEnvelope - report.planned;
  const ok = expected === report.margin;
  return { ok, detail: ok ? `Marge ${report.margin} € = enveloppe − postes saisis. Calculé, pas estimé.` : "Écart de marge. Le chiffre ne doit pas être affiché comme sûr." };
}

export function scienceSays(): string {
  return "L’article postule une femme, il y a environ 200 000 ans, probablement en Afrique. Il ne dit rien de ses relations, de son statut ni de ses pratiques.";
}
